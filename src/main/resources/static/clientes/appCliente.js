const API_URL =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : window.location.origin;

let clienteSelecionadoId = null;

// ================= AUTENTICAÇÃO =================
function obterTokenPuro() {
    const dadosUsuarioBrutos = localStorage.getItem("token");
    if (!dadosUsuarioBrutos) {
        window.location.href = "/login/login.html";
        return null;
    }
    try {
        const dadosUsuario = JSON.parse(dadosUsuarioBrutos);
        return dadosUsuario.token || dadosUsuarioBrutos;
    } catch (e) {
        return dadosUsuarioBrutos;
    }
}

if (!localStorage.getItem("token")) {
    window.location.href = "/login/login.html";
}

// ================= CONTROLE DE FORMULÁRIO =================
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
    const formContainer = document.getElementById("formCliente") || document.getElementById("formFornecedor");
    if (btnSalvar) btnSalvar.disabled = status;
    if (formContainer) formContainer.style.opacity = status ? "0.5" : "1";
}

function acionarIncluir() {
    clienteSelecionadoId = null;
    const form = document.getElementById("formCliente");
    if (form) form.reset();

    document.getElementById("id").value = "";
    document.getElementById("tituloFormulario").textContent = "Cadastrar Cliente";
    document.getElementById("btnSalvar").textContent = "Salvar Cliente";
    document.querySelectorAll("#tabelaClientes tr").forEach(r => r.classList.remove("selecionado"));

    bloquearFormulario(false);
    ajustarTipoFormulario();

    const nomeInput = document.getElementById("nome");
    if (nomeInput) nomeInput.focus();
}

function acionarAlterar() {
    if (!clienteSelecionadoId) {
        alert("⚠️ Selecione um cliente na tabela primeiro!");
        return;
    }

    const linhaSelecionada = document.querySelector("#tabelaClientes tr.selecionado");

    if (linhaSelecionada) {
        bloquearFormulario(false);
        document.getElementById("tituloFormulario").textContent = "Alterar Cliente";
        document.getElementById("btnSalvar").textContent = "Atualizar Cliente";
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

        const docPuro = (linhaSelecionada.dataset.documento || linhaSelecionada.dataset.cnpj || "").replace(/\D/g, "");
        const inputDoc = document.getElementById("documento");

        const radioCpf = document.querySelector('input[name="tipoPessoa"][value="CPF"]');
        const radioCnpj = document.querySelector('input[name="tipoPessoa"][value="CNPJ"]');
        
        if (docPuro.length <= 11 && radioCpf) {
            radioCpf.checked = true;
        } else if (radioCnpj) {
            radioCnpj.checked = true;
        }

        ajustarTipoFormulario();
        inputDoc.value = docPuro;
        aplicarMascaraDocumento(inputDoc);
        inputDoc.disabled = true;

        const inputCep = document.getElementById("cep");
        if (inputCep && inputCep.value) aplicarMascaraCEP(inputCep);
    }
}


function ajustarTipoFormulario() {
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value || "CPF";
    const labelDoc = document.getElementById("label-documento");
    const inputDoc = document.getElementById("documento");

    if (!inputDoc) return;

    if (tipo === "CPF") {
        if (labelDoc) labelDoc.textContent = "CPF (Apenas números)";
        inputDoc.maxLength = 14;
        inputDoc.placeholder = "Ex: 000.000.000-00";
    } else {
        if (labelDoc) labelDoc.textContent = "CNPJ (Apenas números)";
        inputDoc.maxLength = 18;
        inputDoc.placeholder = "Ex: 00.000.000/0000-00";
    }
    aplicarMascaraDocumento(inputDoc);
}

// ================= VIACEP =================
async function buscarCepAutomatico() { 
    const cepInput = document.getElementById("cep"); 
    if (!cepInput) return; 

    const cepObtido = cepInput.value.replace(/\D/g, ""); 
    if (cepObtido.length !== 8) return; 

    try { 
        const response = await fetch(`https://viacep.com.br/ws/${cepObtido}/json/`); 
        if (!response.ok) throw new Error("Erro na requisição da API"); 

        const dadosEndereco = await response.json(); 

        if (dadosEndereco.erro) {
            alert("CEP não encontrado nas bases dos Correios!");
            cepInput.value = "";
            cepInput.focus();
            return;
        }

        const mapCampos = {
            logradouro: dadosEndereco.logradouro,
            bairro: dadosEndereco.bairro,
            cidade: dadosEndereco.localidade,
            uf: dadosEndereco.uf
        };

        Object.entries(mapCampos).forEach(([id, valor]) => {
            const el = document.getElementById(id);
            if (el) el.value = valor || "";
        });

        const campoFoco = !dadosEndereco.logradouro ? "logradouro" : "numero";
        document.getElementById(campoFoco)?.focus();

    } catch (error) { 
        console.error("Falha na API ViaCEP:", error); 
        alert("Erro ao buscar o CEP. Tente digitar manualmente.");
    } 
}

// ================= MÁSCARAS E VALIDAÇÕES =================
function aplicarMascaraDocumento(el) {
    if (!el) return;
    let v = el.value.replace(/\D/g, "");
    const tipo = document.querySelector('input[name="tipoPessoa"]:checked')?.value || "CPF";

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
    if (!el) return;
    let v = el.value.replace(/\D/g, "").substring(0, 8);
    v = v.replace(/^(\d{5})(\d)/, "$1-$2");
    el.value = v;
}

function validarDocumentoFornecedor(doc) {
    doc = doc.replace(/\D/g, "");
    if (doc.length === 11) {
        if (/^(\d)\1+$/.test(doc)) return false;
        let soma = 0, resto;
        for (let i = 1; i <= 9; i++) soma += parseInt(doc.substring(i - 1, i)) * (11 - i);
        resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(doc.substring(9, 10))) return false;
        soma = 0;
        for (let i = 1; i <= 10; i++) soma += parseInt(doc.substring(i - 1, i)) * (12 - i);
        resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        return resto === parseInt(doc.substring(10, 11));
    } else if (doc.length === 14) {
        if (/^(\d)\1+$/.test(doc)) return false;
        let tamanho = doc.length - 2;
        let numeros = doc.substring(0, tamanho);
        let digitos = doc.substring(tamanho);
        let soma = 0, pos = tamanho - 7;
        for (let i = tamanho; i >= 1; i--) {
            soma += numeros.charAt(tamanho - i) * pos--;
            if (pos < 2) pos = 9;
        }
        let resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
        if (resultado !== parseInt(digitos.charAt(0))) return false;
        tamanho += 1;
        numeros = doc.substring(0, tamanho);
        soma = 0; pos = tamanho - 7;
        for (let i = tamanho; i >= 1; i--) {
            soma += numeros.charAt(tamanho - i) * pos--;
            if (pos < 2) pos = 9;
        }
        resultado = soma % 11 < 2 ? 0 : 11 - (soma % 11);
        return resultado === parseInt(digitos.charAt(1));
    }
    return false;
}

// ================= CRUD API =================
async function carregarFornecedores() {
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    try {
        const response = await fetch(`${API_URL}/api/clientes`, {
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

        if (!response.ok) throw new Error("Erro ao buscar clientes");

        const fornecedores = await response.json();
        renderizarTabelaFornecedores(fornecedores);
    } catch (error) {
        console.error("Erro:", error);
    }
}

function renderizarTabelaFornecedores(fornecedores) {
    const tbody = document.getElementById("tabelaClientes");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (fornecedores.length === 0) {
        tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;">Nenhum cliente cadastrado.</td></tr>`;
        return;
    }

    fornecedores.forEach(cli => {
        const base = cli.cadastroBase || {};
        const doc = base.documento || base.cnpj || "";

        const tr = document.createElement("tr");
        tr.dataset.id = cli.id;
        tr.dataset.nome = base.nome || "";
        tr.dataset.documento = doc;
        tr.dataset.telefone = base.telefone || "";
        tr.dataset.email = base.email || "";
        tr.dataset.cep = base.cep || "";
        tr.dataset.uf = base.uf || "";
        tr.dataset.logradouro = base.logradouro || "";
        tr.dataset.numero = base.numero || "";
        tr.dataset.bairro = base.bairro || "";
        tr.dataset.cidade = base.cidade || "";
        tr.dataset.complemento = base.complemento || "";

        const colunas = [
            cli.id,
            base.nome || "",
            doc || "Não informado",
            base.telefone || "Não informado",
            base.email || "Não informado",
            base.cep || "",
            base.uf || "",
            base.logradouro || "",
            base.numero || "",
            base.bairro || "",
            base.cidade || ""
        ];

        colunas.forEach(texto => {
            const td = document.createElement("td");
            td.textContent = texto;
            tr.appendChild(td);
        });

        tr.addEventListener("click", () => {
            document.querySelectorAll("#tabelaClientes tr").forEach(r => r.classList.remove("selecionado"));
            tr.classList.add("selecionado");
            clienteSelecionadoId = cli.id;
        });

        tbody.appendChild(tr);
    });
}

async function cadastrarFornecedor(event) {
    if (event) event.preventDefault();
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    const docInput = document.getElementById("documento");
    const docLimpo = docInput.value.replace(/\D/g, "");
    
    if (!validarDocumentoFornecedor(docLimpo)) {
        alert("⚠️ CPF ou CNPJ inválido! Confira os dígitos.");
        docInput.focus();
        return;
    }

    const clienteDados = {
        id: clienteSelecionadoId || null,
        cadastroBase: {
            nome: document.getElementById("nome").value.trim(),
            documento: docLimpo,
            email: document.getElementById("email").value.trim(),
            telefone: document.getElementById("telefone").value.trim(),
            cep: document.getElementById("cep").value.replace(/\D/g, ""),
            logradouro: document.getElementById("logradouro").value.trim(),
            numero: document.getElementById("numero").value.trim(),
            complemento: document.getElementById("complemento").value.trim(),
            bairro: document.getElementById("bairro").value.trim(),
            cidade: document.getElementById("cidade").value.trim(),
            uf: document.getElementById("uf").value
        }
    };

    const url = clienteSelecionadoId
        ? `${API_URL}/api/clientes/${clienteSelecionadoId}`
        : `${API_URL}/api/clientes`;
    const metodo = clienteSelecionadoId ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${tokenPuro}`
            },
            body: JSON.stringify(clienteDados)
        });

        if (response.ok) {
            alert(clienteSelecionadoId ? "✅ Cliente alterado!" : "✅ Cliente cadastrado!");
            acionarIncluir();
            bloquearFormulario(true);
            carregarFornecedores();
        } else {
            const textoErro = await response.text();
            alert("❌ Erro ao salvar cliente:\n" + textoErro);
        }
    } catch (e) {
        console.error("Erro na requisição:", e);
        alert("❌ Erro de rede ao tentar se conectar ao servidor.");
    }
}

async function acionarExcluir() {
    if (!clienteSelecionadoId) {
        alert("⚠️ Selecione um cliente na tabela para excluir!");
        return;
    }
    if (!confirm("Tem certeza que deseja remover este cliente?")) return;

    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    try {
        const response = await fetch(`${API_URL}/api/clientes/${clienteSelecionadoId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${tokenPuro}` }
        });

        if (response.ok) {
            alert("🗑️ Cliente removido com sucesso!");
            acionarIncluir();
            bloquearFormulario(true);
            carregarFornecedores();
        } else {
            alert("❌ Falha ao excluir.");
        }
    } catch (e) {
        console.error(e);
        alert("❌ Erro de rede ao excluir.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formCliente") || document.getElementById("formFornecedor");
    if (form) {
        form.addEventListener("submit", cadastrarFornecedor);
    }

    const cepInput = document.getElementById("cep");
    if (cepInput) {
        cepInput.addEventListener("blur", buscarCepAutomatico);
        cepInput.addEventListener("input", () => {
            if (cepInput.value.replace(/\D/g, "").length === 8) {
                buscarCepAutomatico();
            }
        });
    }

    carregarFornecedores();
    bloquearFormulario(true);
});

