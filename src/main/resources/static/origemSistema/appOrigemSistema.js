const API_URL =
    window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : window.location.origin;

let origemSelecionadaId = null;
let fornecedorSelecionadoId = null;

function obterTokenPuro() {
    const tokenBruto = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!tokenBruto) return null;
    return tokenBruto.trim().startsWith("ey") ? tokenBruto.trim() : null;
}



document.addEventListener("DOMContentLoaded", () => {

    carregarFornecedores();

    const form = document.getElementById("formFornecedor");

    if (form) {
        form.addEventListener("submit", cadastrarFornecedor);
    }

    // Busca automática quando o CEP completar 8 números

    // Busca automática apenas se o país selecionado for BRASIL
    const cepInput = document.getElementById("cep");
    if (cepInput) {
        cepInput.addEventListener("keyup", (e) => {
            const pais = document.getElementById("paisMoeda")?.value || "";
            if (!pais.startsWith("BRASIL")) return; // Ignora ViaCEP para exterior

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
        "nome", "paisMoeda", "documento", "inscricaoEstadual", "email", "telefone",
        "cep", "uf", "logradouro", "numero", "complemento", "bairro", "cidade",
        "notafiscal", "serie", "origemSistema"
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
    fornecedorSelecionadoId = null; // ou origemSelecionadaId = null
    const form = document.getElementById("formFornecedor") || document.getElementById("formOrigemSistema");
    if (form) form.reset();

    const inputId = document.getElementById("id");
    if (inputId) inputId.value = "";

    const titulo = document.getElementById("tituloFormulario");
    if (titulo) titulo.textContent = "Cadastrar Origem";

    const btnSalvar = document.getElementById("btnSalvar");
    if (btnSalvar) btnSalvar.textContent = "Salvar Origem";

    document.querySelectorAll("#tabelaFornecedores tr, #tabelaOrigens tr")
        .forEach(r => r.classList.remove("selecionado"));

		bloquearFormulario(false);

		    const radioCpf = document.querySelector('input[name="tipoPessoa"][value="CPF"]');
		    if (radioCpf) radioCpf.checked = true;

		    const selectPais = document.getElementById("paisMoeda");
		    if (selectPais) selectPais.value = "BRASIL|pt-BR|BRL";

		    if (typeof ajustarTipoFormulario === "function") ajustarTipoFormulario();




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

        // Preenche os campos verificando se eles existem na tela para evitar erros
        if (document.getElementById("logradouro")) document.getElementById("logradouro").value = dadosEndereco.logradouro || "";
        if (document.getElementById("bairro")) document.getElementById("bairro").value = dadosEndereco.bairro || "";
        if (document.getElementById("cidade")) document.getElementById("cidade").value = dadosEndereco.localidade || "";

        // Injeta a UF direto no select

        const ufSelect = document.getElementById("uf");
        if (ufSelect) {
            ufSelect.value = dadosEndereco.uf || "";
            ufSelect.dataset.ufCep = dadosEndereco.uf || "";
        }

        // Atualiza a caixa verde na tela imediatamente ao confirmar o CEP (antes de salvar)
        atualizarPreviewOrigemAtiva();

        // Move o foco para o campo número
        const numeroInput = document.getElementById("numero");
        if (numeroInput) numeroInput.focus();

    } catch (error) {
        console.error("Falha na API ViaCEP:", error);
        alert("Erro ao buscar o CEP. Tente digitar manualmente.");
    }
}

function atualizarPreviewOrigemAtiva() {
    const resumoEl = document.getElementById("resumoOrigemAtiva");
    const badgeUfEl = document.getElementById("badgeUfAtiva");
    if (!resumoEl || !badgeUfEl) return;

    const nome = document.getElementById("nome")?.value || "Unidade em edição";
    const doc = document.getElementById("documento")?.value || "";
    const logradouro = document.getElementById("logradouro")?.value || "";
    const numero = document.getElementById("numero")?.value || "S/N";
    const bairro = document.getElementById("bairro")?.value || "";
    const cidade = document.getElementById("cidade")?.value || "";
    const uf = document.getElementById("uf")?.value || "--";
    const cep = document.getElementById("cep")?.value || "";

    if (uf && uf !== "--") {
        resumoEl.innerHTML = `
		            <strong>${nome}</strong> ${doc ? `(CNPJ/CPF: ${doc})` : ""} <span style="color:#facc15; font-size:12px;">[Prévia pelo CEP — aguardando salvar]</span><br>
		            <span style="color: #cbd5e1; font-size: 13px;">
		                Endereço: ${logradouro}, ${numero} - ${bairro} - <strong>${cidade}/${uf}</strong> (CEP: ${cep})
		            </span>
		        `;
        badgeUfEl.textContent = `UF: ${uf}`;
        badgeUfEl.style.background = "#e67e22";
    }
}





async function carregarFornecedores() {
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    try {
        const response = await fetch(`${API_URL}/api/origemsistema`, {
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

        if (!response.ok) throw new Error("Erro ao buscar origem");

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
        // ⚡ Ajustado para 12 colunas para não quebrar a tabela visualmente
        tbody.innerHTML = `<tr><td colspan="12" style="text-align:center;">Nenhum origem cadastrado.</td></tr>`;
        return;
    }

    fornecedores.forEach(cli => {
        const tr = document.createElement("tr");
        tr.dataset.id = cli.id;
        tr.dataset.nome = cli.nome;
        tr.dataset.cnpj = cli.cnpj || "";
        tr.dataset.telefone = cli.telefone || "";
        tr.dataset.email = cli.email || "";
        tr.dataset.cep = cli.cep || "";
        tr.dataset.uf = cli.uf || "";
        tr.dataset.logradouro = cli.logradouro || "";
        tr.dataset.numero = cli.numero || "";
        tr.dataset.bairro = cli.bairro || "";
        tr.dataset.cidade = cli.cidade || "";
        tr.dataset.complemento = cli.complemento || "";
        tr.dataset.notafiscal = cli.notafiscal || "";
		tr.dataset.serie = cli.serie || "";
	       tr.dataset.origemsistema = cli.origemSistema ? "true" : "false";
        tr.dataset.pais = cli.pais || "BRASIL";
        tr.dataset.codigomoeda = cli.codigoMoeda || "BRL";
        tr.dataset.localemoeda = cli.localeMoeda || "pt-BR";
		// ⚡ CONVERSÃO: Descobre se o Java mandou true/false ou S/N e padroniza
		      const textoOrigem = (cli.origemSistema === true || cli.origemSistema === "S") ? "S" : "N";
		      tr.dataset.origemsistema = textoOrigem;

        // Se esta for a origem principal do sistema, atualiza a moeda global no navegador
        if (textoOrigem === "S") {
            localStorage.setItem("origemPais", tr.dataset.pais);
            localStorage.setItem("origemMoeda", tr.dataset.codigomoeda);
            localStorage.setItem("origemLocale", tr.dataset.localemoeda);
        }

      
        // 🌟 Tabela corrigida com as 12 colunas completas batendo com a tela
        tr.innerHTML = `
            <td>${cli.id}</td>
            <td>${cli.nome || ""}</td>
            <td>${cli.cnpj || "Não informado"}</td>
            <td>${cli.telefone || "Não informado"}</td>
            <td>${cli.email || "Não informado"}</td>
            <td>${cli.cep || ""}</td>
            <td>${cli.uf || ""}</td>
            <td>${cli.logradouro || ""}</td>
            <td>${cli.numero || ""}</td>
            <td>${cli.bairro || ""}</td>
            <td>${cli.cidade || ""}</td>
			<td>${cli.notafiscal || ""}</td>
			
            <!-- ⚡ 12ª COLUNA ADICIONADA: Agora o S ou N aparece no campo 'Origem' -->
            <td style="font-weight: bold; text-align: center;">${textoOrigem}</td>
        `;

        tr.addEventListener("click", () => {
            document.querySelectorAll("#tabelaFornecedores tr").forEach(r => r.classList.remove("selecionado"));
            tr.classList.add("selecionado");
            fornecedorSelecionadoId = cli.id;

            // ⚡ Ao clicar na linha, já joga o "S" ou "N" de volta para o input do formulário
            const inputOrigem = document.getElementById("unidadeAtiva");
            if (inputOrigem) {
                inputOrigem.value = tr.dataset.origemsistema;
            }
        });

        // Acende a caixa verde de destaque da Origem Ativa
        const origemAtiva = fornecedores.find(item => item.origemSistema === true || item.origemSistema === "S");
        const resumoEl = document.getElementById("resumoOrigemAtiva");
        const badgeUfEl = document.getElementById("badgeUfAtiva");

        if (resumoEl && badgeUfEl) {
            if (origemAtiva) {
                resumoEl.innerHTML = `
		               <strong>${origemAtiva.nome}</strong> (CNPJ/CPF: ${origemAtiva.cnpj || origemAtiva.cpf || ""})<br>
		               <span style="color: #cbd5e1; font-size: 13px;">
		                   Endereço: ${origemAtiva.logradouro}, ${origemAtiva.numero} - ${origemAtiva.bairro} - <strong>${origemAtiva.cidade}/${origemAtiva.uf}</strong> (CEP: ${origemAtiva.cep})
		               </span>
		           `;
                badgeUfEl.textContent = `UF: ${origemAtiva.uf}`;
                badgeUfEl.style.background = "#27ae60";
            } else {
                resumoEl.innerHTML = `<span style="color: #ff6b6b;">⚠️ Nenhuma unidade marcada como Origem Ativa!</span>`;
                badgeUfEl.textContent = "UF: --";
                badgeUfEl.style.background = "#c0392b";
            }
        }

        tbody.appendChild(tr);
    });
}


async function cadastrarFornecedor(event) {
    if (event) event.preventDefault();
    const tokenPuro = obterTokenPuro();
    if (!tokenPuro) return;

    // 1. Captura o valor do campo de origem (pode vir "S", "N", "1" ou "0")
    const inputOrigem = document.getElementById("origemSistema");
    let valorOrigem = inputOrigem ? inputOrigem.value.toUpperCase().trim() : "N";

    // Normaliza: se vier "1", transforma em "S" (Sim)
    if (valorOrigem === "1") valorOrigem = "S";
    if (valorOrigem === "0") valorOrigem = "N";

    // 2. Captura o valor do ID (se houver, para caso de atualização)


    const url = fornecedorSelecionadoId ? `${API_URL}/api/origemsistema/${fornecedorSelecionadoId}`
        : `${API_URL}/api/origemsistema`;
    const metodo = fornecedorSelecionadoId ? "PUT" : "POST";
    // 2. Captura o valor do ID (se houver, para caso de atualização)
    const inputId = document.getElementById("id");
    const idReg = inputId && inputId.value ? parseInt(inputId.value) : null;

    // 3. Captura País e Moeda selecionados
    const [paisSel, localeSel, moedaSel] = (document.getElementById("paisMoeda")?.value || "BRASIL|pt-BR|BRL").split("|");

    const fornecedorDados = {
        id: idReg,
        nome: document.getElementById("nome").value,
        pais: paisSel,
        codigoMoeda: moedaSel,
        localeMoeda: localeSel,
        cnpj: document.getElementById("documento").value.replace(/\D/g, ""),
        inscricaoEstadual: document.getElementById("inscricaoEstadual").value,
        email: document.getElementById("email").value,
        telefone: document.getElementById("telefone").value,
        cep: document.getElementById("cep").value.replace(/\D/g, ""),
        logradouro: document.getElementById("logradouro").value,
        numero: document.getElementById("numero").value,
        complemento: document.getElementById("complemento").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        uf: document.getElementById("uf").value,
        notafiscal: document.getElementById("notafiscal").value,
        serie: document.getElementById("serie").value,
        unidadeAtiva: true,
        origemSistema: valorOrigem
    };


    try {

        console.log("DADOS ENVIADOS:", fornecedorDados);
        const response = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${tokenPuro}`
            },
            body: JSON.stringify(fornecedorDados)
        });

        if (response.ok) {
            if (valorOrigem === "S") {
                localStorage.setItem("origemPais", paisSel);
                localStorage.setItem("origemMoeda", moedaSel);
                localStorage.setItem("origemLocale", localeSel);
            }
            alert(fornecedorSelecionadoId ? "✅ Registro alterado com sucesso!" : "✅ Registro cadastrado com sucesso!");
            acionarIncluir();
            carregarFornecedores();
        } else {
            const erroServidor = await response.text();
            alert("⚠️ Não foi possível salvar:\n" + (erroServidor || `Erro HTTP ${response.status}`));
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
        document.getElementById("notafiscal").value = linhaSelecionada.dataset.notafiscal || "";
        document.getElementById("serie").value = linhaSelecionada.dataset.serie || "";

        // ⚡ INCLUSÃO: Carrega o "S" ou "N" salvo de volta para o input da tela
        const inputOrigem = document.getElementById("unidadeAtiva");
        if (inputOrigem) {
            inputOrigem.value = linhaSelecionada.dataset.origemsistema || "N";
        }

		const ufSalva = linhaSelecionada.dataset.uf || "";
		       const docPuro = linhaSelecionada.dataset.cnpj || "";
		       const inputDoc = document.getElementById("documento");

		       if (ufSalva === "EX") {
		           const radioExt = document.querySelector('input[name="tipoPessoa"][value="EXTERIOR"]');
		           if (radioExt) radioExt.checked = true;
		       } else if (docPuro.replace(/\D/g, "").length <= 11) {
		           document.querySelector('input[name="tipoPessoa"][value="CPF"]').checked = true;
		       } else {
		           document.querySelector('input[name="tipoPessoa"][value="CNPJ"]').checked = true;
		       }

		       const paisSalvo = linhaSelecionada.dataset.pais || "BRASIL";
		       const localeSalvo = linhaSelecionada.dataset.localemoeda || "pt-BR";
		       const moedaSalvo = linhaSelecionada.dataset.codigomoeda || "BRL";
		       const selectPais = document.getElementById("paisMoeda");
		       if (selectPais) {
		           selectPais.value = `${paisSalvo}|${localeSalvo}|${moedaSalvo}`;
		       }

		       ajustarTipoFormulario();
		       inputDoc.value = docPuro;
		       if (ufSalva !== "EX") {
		           aplicarMascaraDocumento(inputDoc);
		       }
		       inputDoc.disabled = true; // Segurança: Não deixa alterar o CPF/CNPJ após cadastrado
	
    }
}

async function acionarExcluir() {
    if (!fornecedorSelecionadoId) {
        alert("⚠️ Selecione um fornecedor na tabela para excluir!");
        return;
    }
    if (!confirm("Tem certeza que deseja remover este fornecedor?")) return;

    const tokenPuro = obterTokenPuro();
    try {
        const response = await fetch(`${API_URL}/api/origemsistema/${fornecedorSelecionadoId}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${tokenPuro}` }
        });

        if (response.ok) {
            alert("🗑️ Origemo removido com sucesso!");
            acionarIncluir();
            carregarFornecedores();
        } else {
            const mensagemErro = await response.text();
            alert(`🚨 ${mensagemErro || "Não pode excluir uma origem principal. Defina outra origem como principal."}`);
            return;

        }
    } catch (e) {
        console.error(e);
    }
}

function ajustarTipoFormulario() {
    const tipoSelecionado = document.querySelector('input[name="tipoPessoa"]:checked');
    const label = document.getElementById("label-documento");
    const docInput = document.getElementById("documento");
    if (!tipoSelecionado || !label || !docInput) return;

    const tipo = tipoSelecionado.value;
    if (tipo === "CPF") {
        label.innerText = "CPF";
        docInput.placeholder = "Ex: 000.000.000-00";
        docInput.maxLength = 14;
    } else if (tipo === "CNPJ") {
        label.innerText = "CNPJ";
        docInput.placeholder = "Ex: 00.000.000/0001-00";
        docInput.maxLength = 18;
    } else {
        label.innerText = "Doc. Fiscal (RUT / Tax ID)";
        docInput.placeholder = "Ex: 76.123.456-K";
        docInput.maxLength = 25;
    }
}
function aplicarMascaraDocumento(el) {
    if (!el) return;
    const tipoSelecionado = document.querySelector('input[name="tipoPessoa"]:checked');
    if (!tipoSelecionado) return;

    // Se for EXTERIOR, deixa digitar livremente (números, pontos, traço, letras)
    if (tipoSelecionado.value === "EXTERIOR") {
        el.value = el.value.toUpperCase().substring(0, 25);
        return;
    }

    let v = el.value.replace(/\D/g, "");
    if (tipoSelecionado.value === "CPF") {
        v = v.substring(0, 11).replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1-$2");
    } else {
        v = v.substring(0, 14).replace(/^(\d{2})(\d)/, "$1.$2").replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d)/, ".$1/$2").replace(/(\d{4})(\d)/, "$1-$2");
    }
    el.value = v;
}




function aplicarMascaraCEP(el) {
    if (!el) return;

    const paisAtual = (document.getElementById("paisMoeda")?.value || "BRASIL").split("|")[0];

    // Se NÃO for Brasil, permite código postal internacional livre (letras e números até 12 caracteres)
    if (paisAtual !== "BRASIL") {
        el.value = el.value.toUpperCase().substring(0, 12);
        return;
    }

    // Máscara padrão Brasil (00.000-000)
    let v = el.value.replace(/\D/g, "").substring(0, 8);
    if (v.length > 5) {
        v = v.replace(/^(\d{2})(\d{3})(\d)/, "$1.$2-$3");
    } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
    }
    el.value = v;
}


function ajustarPaisFormulario() {
    const partes = (document.getElementById("paisMoeda")?.value || "BRASIL|pt-BR|BRL").split("|");
    const paisAtual = partes[0];
    const idioma = partes[1] || "pt-BR";
    const moeda = partes[2] || "BRL";
    const isBrasil = (paisAtual === "BRASIL");

    const grupoIE = document.getElementById("grupoInscricaoEstadual");
    const inputIE = document.getElementById("inscricaoEstadual");
    const labelCep = document.getElementById("label-cep");
    const inputCep = document.getElementById("cep");
    const selectUf = document.getElementById("uf");

    localStorage.setItem("origemLocale", idioma);
    localStorage.setItem("origemMoeda", moeda);

    if (isBrasil) {
        if (grupoIE) grupoIE.classList.remove("campo-oculto");
        if (labelCep) labelCep.innerText = "CEP";
        if (inputCep) { inputCep.placeholder = "Ex: 80.000-000"; inputCep.maxLength = 10; }
        if (selectUf && selectUf.value === "EX") selectUf.value = "";
        document.querySelector('input[name="tipoPessoa"][value="CPF"]').checked = true;
    } else {
        if (grupoIE) grupoIE.classList.add("campo-oculto");
        if (inputIE) inputIE.value = "";
        if (labelCep) labelCep.innerText = typeof window.t === "function" ? window.t("lbl_cep", "Código Postal") : "Código Postal";
        if (inputCep) { inputCep.placeholder = "Ex: 75001"; inputCep.maxLength = 12; }
        if (selectUf) selectUf.value = "EX";
        document.querySelector('input[name="tipoPessoa"][value="EXTERIOR"]').checked = true;
    }

    ajustarTipoFormulario();

    if (typeof aplicarIdiomaSistema === "function") {
        aplicarIdiomaSistema();
    }
}





