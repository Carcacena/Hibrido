const API_URL =
    window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : window.location.origin;

let fornecedorSelecionadoId = null;

// Helper para pegar o token limpo do LocalStorage
function obterTokenPuro() {
    const tokenBruto = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!tokenBruto) return null;

    if (tokenBruto.trim().startsWith("ey")) {
        return tokenBruto.trim();
    }

    try {
        const obj = JSON.parse(tokenBruto);
        return obj.token || null;
    } catch (e) {
        return tokenBruto.trim();
    }
}

// Verificação e permissões no escopo global
if (!obterTokenPuro()) {
    window.location.href = "/login/login.html";
}

const tipoUsuario = parseInt(sessionStorage.getItem("tipo") || "9");
function podeIncluir() { return tipoUsuario === 0 || tipoUsuario === 1; }
function podeEditar() { return tipoUsuario === 0 || tipoUsuario === 1; }
function podeExcluir() { return tipoUsuario === 0; }

document.addEventListener("DOMContentLoaded", () => {
    carregarFornecedores();

    if (!podeIncluir()) {
        const btnInc = document.getElementById("btnIncluir");
        if (btnInc) btnInc.style.display = "none";
    }
    if (!podeEditar()) {
        const btnAlt = document.getElementById("btnAlterar");
        if (btnAlt) btnAlt.style.display = "none";
    }
    if (!podeExcluir()) {
        const btnExc = document.getElementById("btnExcluir");
        if (btnExc) btnExc.style.display = "none";
    }

    const form = document.getElementById("formFornecedor");
    if (form) {
        form.addEventListener("submit", cadastrarFornecedor);
    }
    // Injeta a UF direto no select
    // Injeta a opção EX (Exterior) no select de UF ao carregar a página
    const ufSelect = document.getElementById("uf");
    if (ufSelect && !ufSelect.querySelector('option[value="EX"]')) {
        const optEx = document.createElement("option");
        optEx.value = "EX";
        optEx.textContent = "EX (Exterior)";
        ufSelect.insertBefore(optEx, ufSelect.children[1] || null);
    }

    // Busca automática quando o CEP completar 8 números (apenas Brasil)
    const cepInput = document.getElementById("cep");
    if (cepInput) {
        cepInput.addEventListener("keyup", (e) => {
            if (document.getElementById("uf")?.value === "EX") return;
            const cepLimpo = e.target.value.replace(/\D/g, "");
            if (cepLimpo.length === 8) {
                buscarCepAutomatico();
            }
        });
    }



    bloquearFormulario(true);
});

function bloquearFormulario(status) {
    const campos = [
        "nome", "documento", "email", "telefone",
        "cep", "uf", "logradouro", "numero", "complemento", "bairro", "cidade"
    ];
    campos.forEach(id => {
        const input = document.getElementById(id);
        if (input) input.disabled = status;
    });

    const btnSalvar = document.getElementById("btnSalvar");
    const formContainer = document.getElementById("formFornecedor");
    if (btnSalvar) btnSalvar.disabled = status;
    if (formContainer) formContainer.style.opacity = status ? "0.5" : "1";
}

function acionarIncluir() {
    if (!podeIncluir()) {
        alert("Usuário sem permissão para incluir fornecedores.");
        return;
    }

    fornecedorSelecionadoId = null;
    const form = document.getElementById("formFornecedor");
    if (form) form.reset();

    document.getElementById("id").value = "";
    document.getElementById("tituloFormulario").textContent = "Cadastrar Fornecedor";
    document.getElementById("btnSalvar").textContent = "Salvar Fornecedor";
    document.querySelectorAll("#tabelaFornecedores tr").forEach(r => r.classList.remove("selecionado"));

    if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();

    bloquearFormulario(false);
    ajustarTipoFormulario();

    const nomeInput = document.getElementById("nome");
    if (nomeInput) nomeInput.focus();
}

async function buscarCepAutomatico() {
    const cepInput = document.getElementById("cep");
    if (!cepInput) return;

    const cepObtido = cepInput.value.replace(/\D/g, "");
    if (cepObtido.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepObtido}/json/`);

        if (!response.ok) {
            throw new Error("Erro na requisição da API");
        }

        const dadosEndereco = await response.json();

        if (dadosEndereco.erro) {
            alert("CEP não encontrado nas bases dos Correios!");
            cepInput.value = "";
            cepInput.focus();
            return;
        }

        if (document.getElementById("logradouro")) document.getElementById("logradouro").value = dadosEndereco.logradouro || "";
        if (document.getElementById("bairro")) document.getElementById("bairro").value = dadosEndereco.bairro || "";
        if (document.getElementById("cidade")) document.getElementById("cidade").value = dadosEndereco.localidade || "";

        // Seleciona a UF retornada pelo ViaCEP (criando a opção se ainda não existir)
        const ufSelect = document.getElementById("uf");
        if (ufSelect && dadosEndereco.uf) {
            const ufSigla = dadosEndereco.uf.toUpperCase().trim();
            if (!ufSelect.querySelector(`option[value="${ufSigla}"]`)) {
                const opt = document.createElement("option");
                opt.value = ufSigla;
                opt.textContent = ufSigla;
                ufSelect.appendChild(opt);
            }
            ufSelect.value = ufSigla;
        }

        const numeroInput = document.getElementById("numero");
        if (numeroInput) numeroInput.focus();

    } catch (error) {
        console.error("Falha na API ViaCEP:", error);
        alert("Erro ao buscar o CEP. Tente digitar manualmente.");
    }
}

async function carregarFornecedores() {
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    try {
        const response = await fetch(`${API_URL}/api/fornecedores`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${tokenPuro}`,
                "Content-Type": "application/json"
            }
        });

        if (response.status === 401 || response.status === 403) {
            alert("Sessão expirada. Faça login novamente!");
            window.location.href = "/login/login.html";
            return;
        }

        if (!response.ok) throw new Error("Erro ao buscar fornecedores");

        const fornecedores = await response.json();
        renderizarTabelaFornecedores(fornecedores);
    } catch (error) {
        console.error("Erro:", error);
    }
}


function renderizarTabelaFornecedores(fornecedores) {
    const tbody = document.getElementById("tabelaFornecedores");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (fornecedores.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;">Nenhum fornecedor cadastrado.</td></tr>`;
        return;
    }

    fornecedores.forEach(cli => {
        const base = cli.cadastroBase || {};
        const tr = document.createElement("tr");
        tr.dataset.id = cli.id;
        tr.dataset.nome = base.nome || "";
        tr.dataset.cnpj = base.documento || "";
        tr.dataset.telefone = base.telefone || "";
        tr.dataset.email = base.email || "";
        tr.dataset.cep = base.cep || "";
        tr.dataset.uf = base.uf || "";
        tr.dataset.logradouro = base.logradouro || "";
        tr.dataset.numero = base.numero || "";
        tr.dataset.bairro = base.bairro || "";
        tr.dataset.cidade = base.cidade || "";
        tr.dataset.complemento = base.complemento || "";

        // 🌟 Tabela limpa com 11 colunas exatas
        tr.innerHTML = `
	            <td>${cli.id}</td>
	            <td>${base.nome || ""}</td>
	            <td>${base.documento || "Não informado"}</td>
	            <td>${base.telefone || "Não informado"}</td>
	            <td>${base.email || "Não informado"}</td>
	            <td>${base.cep || ""}</td>
	            <td>${base.uf || ""}</td>
	            <td>${base.logradouro || ""}</td>
	            <td>${base.numero || ""}</td>
	            <td>${base.bairro || ""}</td>
	            <td>${base.cidade || ""}</td>
	        `;

        tr.addEventListener("click", () => {
            document.querySelectorAll("#tabelaFornecedores tr").forEach(r => r.classList.remove("selecionado"));
            tr.classList.add("selecionado");
            fornecedorSelecionadoId = cli.id;
        });

        tbody.appendChild(tr);
    });
}
async function cadastrarFornecedor(event) {
    if (event) event.preventDefault();

    const inputDoc = document.getElementById("documento");
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value || "CPF";
    const ufSelecionada = document.getElementById("uf").value;
    const isExterior = tipo === "EXTERIOR" || ufSelecionada === "EX";

    // 🔒 1. Validação do Dígito Verificador (Apenas Brasil)
    if (!isExterior && !validarDocumentoFornecedor(inputDoc.value)) {
        alert(`❌ ${tipo} inválido! Verifique os números digitados.`);
        inputDoc.focus();
        inputDoc.select();
        return;
    }

    // 🔑 2. Autenticação
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    const docFinal = isExterior
        ? inputDoc.value.trim().toUpperCase()
        : inputDoc.value.replace(/\D/g, "");

    const cepFinal = isExterior
        ? document.getElementById("cep").value.trim().toUpperCase()
        : document.getElementById("cep").value.replace(/\D/g, "");

    // 📦 3. Montagem dos dados alinhada com CadastroBase
    const fornecedorDados = {
        cadastroBase: {
            nome: document.getElementById("nome").value.trim(),
            documento: docFinal === "" ? null : docFinal,
            email: document.getElementById("email").value.trim(),
            telefone: document.getElementById("telefone").value.replace(/\D/g, ""),
            cep: cepFinal === "" ? null : cepFinal,
            logradouro: document.getElementById("logradouro").value.trim(),
            numero: document.getElementById("numero").value.trim(),
            complemento: document.getElementById("complemento").value.trim(),
            bairro: document.getElementById("bairro").value.trim(),
            cidade: document.getElementById("cidade").value.trim(),
            uf: ufSelecionada
        }
    };

    const url = fornecedorSelecionadoId
        ? `${API_URL}/api/fornecedores/${fornecedorSelecionadoId}`
        : `${API_URL}/api/fornecedores`;
    const metodo = fornecedorSelecionadoId ? "PUT" : "POST";

	try {
	       const response = await fetch(url, {
	           method: metodo,
	           headers: {
	               "Content-Type": "application/json",
	               "Authorization": `Bearer ${tokenPuro}`
	           },
	           body: JSON.stringify(fornecedorDados)
	       });

	       if (response.ok) {
	           const fornSalvo = await response.json().catch(() => null);
	           alert(fornecedorSelecionadoId ? "✅ Fornecedor alterado!" : "✅ Fornecedor cadastrado!");

	           // 🔗 Se foi aberto pelo botão [ + ] do cadastro de Produtos, avisa o ID e fecha a aba voltando ao Produto!
	           if (window.opener && !fornecedorSelecionadoId) {
	               if (fornSalvo && fornSalvo.id) {
	                   localStorage.setItem("novoFornecedorCriadoId", String(fornSalvo.id));
	               }
	               window.close();
	               return;
	           }

	           acionarIncluir();
	           carregarFornecedores();
	       } else {
	           const textoErro = await response.text();
	           if (textoErro.includes("Duplicate entry") || textoErro.includes("cadastro_base.documento")) {
	               const msgDuplicado = (typeof window.t === "function")
	                   ? window.t("cli_erro_doc_duplicado", "CNPJ/CPF já existe!")
	                   : "CNPJ/CPF já existe!";
	               alert("⚠️ " + msgDuplicado);
	               if (inputDoc) {
	                   inputDoc.focus();
	                   inputDoc.select();
	               }
	               return;
	           }
	           alert("❌ Erro ao salvar fornecedor:\n" + textoErro);
	       }
	   } catch (e) {
	       console.error("Erro na requisição:", e);
	       alert("❌ Erro de rede ao tentar se conectar ao servidor.");
	   }
}

function acionarAlterar() {
    if (!fornecedorSelecionadoId) {
        alert("⚠️ Selecione um fornecedor na tabela primeiro!");
        return;
    }

    const linhaSelecionada = document.querySelector("#tabelaFornecedores tr.selecionado");

    if (linhaSelecionada) {
        bloquearFormulario(false);
        document.getElementById("id").value = linhaSelecionada.dataset.id || "";
        document.getElementById("nome").value = linhaSelecionada.dataset.nome || "";
        document.getElementById("email").value = linhaSelecionada.dataset.email || "";
        document.getElementById("telefone").value = linhaSelecionada.dataset.telefone || "";
        document.getElementById("cep").value = linhaSelecionada.dataset.cep || "";
        document.getElementById("uf").value = linhaSelecionada.dataset.uf || "";
        document.getElementById("logradouro").value = linhaSelecionada.dataset.logradouro || "";
        document.getElementById("numero").value = linhaSelecionada.dataset.numero || "";
        document.getElementById("complemento").value = linhaSelecionada.dataset.complemento || "";
        document.getElementById("bairro").value = linhaSelecionada.dataset.bairro || "";
        document.getElementById("cidade").value = linhaSelecionada.dataset.cidade || "";

        const ufSalva = linhaSelecionada.dataset.uf || "";
        const docPuro = linhaSelecionada.dataset.cnpj || "";
        const inputDoc = document.getElementById("documento");

        if (ufSalva === "EX") {
            document.querySelector('input[name="tipoPessoa"][value="EXTERIOR"]').checked = true;
        } else if (docPuro.replace(/\D/g, "").length <= 11) {
            document.querySelector('input[name="tipoPessoa"][value="CPF"]').checked = true;
        } else {
            document.querySelector('input[name="tipoPessoa"][value="CNPJ"]').checked = true;
        }

        ajustarTipoFormulario();
        inputDoc.value = docPuro;
        if (ufSalva !== "EX") aplicarMascaraDocumento(inputDoc);
        inputDoc.disabled = true; // Segurança: Não deixa alterar o CPF/CNPJ após cadastrado
    }
}

async function acionarExcluir() {
    if (!podeExcluir()) {
        alert("Somente administradores podem excluir fornecedores.");
        return;
    }
    if (!fornecedorSelecionadoId) {
        alert("⚠️ Selecione um fornecedor na tabela para excluir!");
        return;
    }
    if (!confirm("Tem certeza que deseja remover este fornecedor?")) return;

    const tokenPuro = obterTokenPuro();
    try {
        const response = await fetch(`${API_URL}/api/fornecedores/${fornecedorSelecionadoId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${tokenPuro}` }
        });

        if (response.ok) {
            alert("🗑️ Fornecedor removido com sucesso!");
            acionarIncluir();
            carregarFornecedores();
        } else {
            const textoErro = await response.text();
            alert("❌ Falha ao excluir:\n" + textoErro);
        }
    } catch (e) {
        console.error(e);
    }
}
function verificarUfExterior() {
    const uf = document.getElementById("uf")?.value;
    if (uf === "EX") {
        const radioExt = document.querySelector('input[name="tipoPessoa"][value="EXTERIOR"]');
        if (radioExt && !radioExt.checked) {
            radioExt.checked = true;
            ajustarTipoFormulario();
        }
    }
}

function ajustarTipoFormulario() {
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value || "CPF";
    const label = document.getElementById("label-documento");
    const docInput = document.getElementById("documento");
    const ufSelect = document.getElementById("uf");
    const cepInput = document.getElementById("cep");

    if (tipo === "EXTERIOR") {
        if (label) label.innerText = "Doc. Fiscal (RUT / RIF / Tax ID)";
        if (docInput) {
            docInput.placeholder = "Ex: 60910000-1 (Opcional)";
            docInput.maxLength = 20;
            docInput.required = false;
        }
        if (ufSelect) {
            if (!ufSelect.querySelector('option[value="EX"]')) {
                const optEx = document.createElement("option");
                optEx.value = "EX";
                optEx.textContent = "EX (Exterior)";
                ufSelect.insertBefore(optEx, ufSelect.children[1] || null);
            }
            ufSelect.value = "EX";
        }
        if (cepInput) {
            cepInput.required = false;
            cepInput.placeholder = "Ex: 5622978 (Cód. Postal)";
        }
    } else if (tipo === "CPF") {
        if (label) label.innerText = "CPF (Apenas números)";
        if (docInput) {
            docInput.placeholder = "Ex: 000.000.000-00";
            docInput.maxLength = 14;
            docInput.required = true;
        }
        if (cepInput) cepInput.required = true;
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();

    } else {
        if (label) label.innerText = "CNPJ (Apenas números)";
        if (docInput) {
            docInput.placeholder = "Ex: 00.000.000/0001-00";
            docInput.maxLength = 18;
            docInput.required = true;
        }
        if (cepInput) cepInput.required = true;
    }
    if (docInput) docInput.value = "";
}


function aplicarMascaraDocumento(el) {
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value;
    if (tipo === "EXTERIOR") {
        el.value = el.value.toUpperCase();
        return;
    }

    let v = el.value.replace(/\D/g, "");
    if (tipo === "CPF") {
        v = v.substring(0, 11);
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    } else {
        v = v.substring(0, 14);
        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
        v = v.replace(/(\d{4})(\d)/, "$1-$2");
    }
    el.value = v;
}
function aplicarMascaraCEP(el) {
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value;
    if (tipo === "EXTERIOR" || document.getElementById("uf")?.value === "EX") return;

    let v = el.value.replace(/\D/g, "");
    v = v.substring(0, 8);

    if (v.length > 5) {
        v = v.replace(/^(\d{2})(\d{3})(\d)/, "$1.$2-$3");
    } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
    }

    el.value = v;
}


function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, ''); // Remove máscara

    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false; // Bloqueia tamanho errado ou números todos iguais
    }

    let soma = 0;
    let resto;

    // 1º Dígito Verificador
    for (let i = 1;i <= 9;i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    // 2º Dígito Verificador
    soma = 0;
    for (let i = 1;i <= 10;i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}

function validarCNPJ(cnpj) {
    cnpj = cnpj.replace(/\D/g, ''); // Remove máscara

    if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) {
        return false; // Bloqueia tamanho errado ou números todos iguais
    }

    let tamanho = cnpj.length - 2;
    let numeros = cnpj.substring(0, tamanho);
    let digitos = cnpj.substring(tamanho);
    let soma = 0;
    let pos = tamanho - 7;

    // 1º Dígito Verificador
    for (let i = tamanho;i >= 1;i--) {
        soma += numeros.charAt(tamanho - i) * pos--;
        if (pos < 2) pos = 9;
    }
    let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
    if (resultado !== parseInt(digitos.charAt(0))) return false;

    // 2º Dígito Verificador
    tamanho = tamanho + 1;
    numeros = cnpj.substring(0, tamanho);
    soma = 0;
    pos = tamanho - 7;
    for (let i = tamanho;i >= 1;i--) {
        soma += numeros.charAt(tamanho - i) * pos--;
        if (pos < 2) pos = 9;
    }
    resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
    if (resultado !== parseInt(digitos.charAt(1))) return false;

    return true;
}
function validarDocumentoFornecedor(valorDocumento) {
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value;
    const uf = document.getElementById("uf")?.value;

    if (tipo === "EXTERIOR" || uf === "EX") {
        return true; // Libera RUT, RIF, Tax ID ou campo vazio no exterior
    }

    if (tipo === "CPF") {
        return validarCPF(valorDocumento);
    } else {
        return validarCNPJ(valorDocumento);
    }
}

function voltarMenu() {
    if (window.opener) {
        window.close();
        return;
    }
    window.location.href = "/menu/menu.html";
}



