// 🌍 O sistema detecta sozinho onde está rodando e define a API correta (Local vs Railway)
const API_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" ? "http://localhost:8080" : window.location.origin;

// 🔑 Captura o token tratando variações de aspas e formatos do console F12
const dadosLoginString = localStorage.getItem("token");
let token = null;
if (dadosLoginString) {
    // Remove aspas sobressalentes que o navegador coloca em strings puras
    const limpo = dadosLoginString.trim().replace(/^"+|"+$/g, '');
    if (limpo.startsWith("{")) {
        try {
            // Se for um objeto JSON (Ex: {"token":"ey..."}), extrai a chave
            const objetoLogin = JSON.parse(limpo);
            token = objetoLogin.token || objetoLogin;
        } catch (e) {
            token = limpo;
        }
    } else {
        token = limpo;
    }
}

// 🛒 Montagem padronizada do cabeçalho de comunicação
const cabecalhoRequisicao = {
    'Content-Type': 'application/json',
    'Authorization': token ? (token.startsWith('Bearer ') ? token : `Bearer ${token}`) : ''
};

let produtoSelecionadoId = null;
let listaProdutosGeral = []; // Cache local para busca instantânea do leitor USB
let produtoArvoreSelecionado = null;

function obterOuCriarPainelArvoreProduto() {
    let painel = document.getElementById("painelProdutoArvore");
    if (!painel) {
        painel = document.createElement("div");
        painel.id = "painelProdutoArvore";
        painel.style.cssText = "display: none; background: #f1f5f9; border: 1px solid #94a3b8; border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.4); z-index: 3600;";
        const btnStyle = "background: #e2e8f0; color: #0f172a; border: 1px solid #94a3b8; border-radius: 4px; padding: 2px 6px; font-size: 11px; font-weight: bold; cursor: pointer; line-height: 1.2;";
        painel.innerHTML = `
            <button type="button" data-i18n="arv_btn_alterar" onclick="acaoArvoreAlterar()" style="${btnStyle}">Alterar</button>
            <button type="button" data-i18n="arv_btn_excluir" onclick="acaoArvoreExcluir()" style="${btnStyle} color: #b91c1c;">Excluir</button>
            <button type="button" data-i18n="arv_btn_foto" onclick="acaoArvoreFoto()" style="${btnStyle}">Foto</button>
            <button type="button" data-i18n="arv_btn_voltar" onclick="fecharPainelArvoreProduto()" style="${btnStyle} background: #cbd5e1;">Voltar</button>
        `;
        document.body.appendChild(painel);
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    }
    return painel;
}

function abrirPainelArvoreProduto(produto, el, ev) {
    ev.stopPropagation();

    produtoArvoreSelecionado = produto;
    produtoSelecionadoId = produto.id;

    const painel = obterOuCriarPainelArvoreProduto();
    const linhaProduto = el.parentElement || el;
    const containerLinha = linhaProduto.parentElement || linhaProduto;
    containerLinha.after(painel);

    painel.style.position = "static";
    painel.style.display = "inline-flex";
    painel.style.alignItems = "center";
    painel.style.gap = "3px";
    painel.style.padding = "2px 4px";
    painel.style.margin = "3px 0 4px 42px";
    painel.style.width = "fit-content";

    painel.querySelectorAll("button").forEach(btn => {
        btn.style.padding = "2px 6px";
        btn.style.fontSize = "11px";
        btn.style.lineHeight = "1.2";
    });
}

function fecharPainelArvoreProduto() {
    const painel = document.getElementById("painelProdutoArvore");
    if (painel) {
        painel.style.display = "none";
        document.body.appendChild(painel);
    }
}

// 🟡 BOTÃO ALTERAR DO MENU FLUTUANTE
function acionarAlterar() {
    if (!produtoSelecionadoId) {
        alert("Selecione um produto na lista antes de alterar!");
        return;
    }

    if (typeof fecharConsultaVitrine === "function") fecharConsultaVitrine();
    if (typeof mostrarFormularioProduto === "function") mostrarFormularioProduto();

    const produtoAtual = listaProdutosGeral.find(p => Number(p.id) === Number(produtoSelecionadoId));
    const selectOrigem = document.getElementById("origemCadastro");
    const blocoValores = document.getElementById("blocoValoresArtesanal");

    const temPrecoCadastrado = produtoAtual && (Number(produtoAtual.precoCusto) > 0 || Number(produtoAtual.precoVenda) > 0);
    if (selectOrigem && temPrecoCadastrado) {
        selectOrigem.value = "SEM_NF";
    }

    const titulo = document.getElementById("tituloFormulario");
    if (titulo) {
        titulo.setAttribute("data-i18n", "prod_titulo_cad");
        titulo.textContent = "Cadastrar Produto";
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    }
    bloquearFormulario(false);
	
	// Preenche e exibe os Dados Regulatórios (Anvisa) caso o produto seja de Farmácia
	   if (produtoAtual) {
	       const farm = produtoAtual.dadosFarmacia || produtoAtual;
	       const elPrincipio = document.getElementById("principioAtivo");
	       const elRegMs = document.getElementById("registroMs");
	       const elTarja = document.getElementById("tipoTarja");
	       const elLote = document.getElementById("lote");
	       const elPmc = document.getElementById("pmc");

	       if (elPrincipio) elPrincipio.value = farm.principioAtivo || "";
	       if (elRegMs) elRegMs.value = farm.registroMs || "";
	       if (elTarja && farm.tipoTarja) elTarja.value = farm.tipoTarja;
	       if (elLote) elLote.value = farm.lote || "";
	       if (elPmc) elPmc.value = farm.pmc != null ? farm.pmc : "";

	       if (typeof verificarPainelFarmacia === "function") {
	           verificarPainelFarmacia();
	       }
	   }

    if (blocoValores && selectOrigem && selectOrigem.value === "SEM_NF") {
        blocoValores.style.display = "block";
    }

    document.getElementById("nomeProduto").focus();
}

function acaoArvoreAlterar() {
    if (!produtoArvoreSelecionado) return;

    fecharPainelArvoreProduto();
    if (typeof fecharConsultaVitrine === "function") fecharConsultaVitrine();
    if (typeof mostrarFormularioProduto === "function") mostrarFormularioProduto();

    carregarProdutoNoFormulario(produtoArvoreSelecionado);
    acionarAlterar();
}

function acaoArvoreExcluir() {
    if (!produtoArvoreSelecionado) return;

    fecharPainelArvoreProduto();
    produtoSelecionadoId = produtoArvoreSelecionado.id;
    acionarExcluir();
}

async function acaoArvoreFoto() {
    if (!produtoArvoreSelecionado) return;

    fecharPainelArvoreProduto();
    if (typeof fecharConsultaVitrine === "function") fecharConsultaVitrine();
    if (typeof mostrarFormularioProduto === "function") mostrarFormularioProduto();

    carregarProdutoNoFormulario(produtoArvoreSelecionado);

    const vitrine = document.getElementById("painelVitrineProduto");
    if (vitrine) {
        vitrine.style.zIndex = "3200";
        vitrine.style.display = "block";
    }

    if (typeof carregarFotoProduto === "function") {
        await carregarFotoProduto(produtoArvoreSelecionado.id);
    }
}

if (!token) {
    window.location.href = "/login/login.html";
}


// 🌐 DISPARA O CARREGAMENTO QUANDO A TELA ABRE
document.addEventListener("DOMContentLoaded", () => {
    const btnAcoes = document.getElementById("btnAbrirPainelProduto");
    if (typeof habilitarArrastoHibrido === "function") {
        habilitarArrastoHibrido(btnAcoes, btnAcoes, true);
    }

    const painelProd = document.getElementById("painelProduto");
    const headerProd = document.getElementById("painelProdutoHeader");
    if (typeof habilitarArrastoHibrido === "function") {
        habilitarArrastoHibrido(painelProd, headerProd, false);
    }

    // Carrega os dados iniciais da tela
    if (typeof carregarFornecedores === "function") carregarFornecedores();
    if (typeof carregarCategoriasNoSelect === "function") carregarCategoriasNoSelect();
    if (typeof carregarProdutos === "function") carregarProdutos();

    const campoBarras = document.getElementById("codigoBarras");

    if (campoBarras) {
        campoBarras.addEventListener("keydown", (e) => {

            if (e.key === "Enter") {
                e.preventDefault();
                buscarPorCodigoBarras(e.target.value);
            }

        });
    }

    const formProduto = document.getElementById("formProduto");

    if (formProduto) {
        formProduto.addEventListener("submit", cadastrarProduto);
    }

    bloquearFormulario(true);

});


async function carregarCategoriasNoSelect(categoriaIdSelecionada = null) {
    try {
        const resposta = await fetch(`${API_URL}/api/categorias`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (resposta.ok) {
            const categorias = await resposta.json();
            const select = document.getElementById("selectCategoria");
            if (!select) return;

            select.innerHTML = '<option value="" data-i18n="opt_selecione">Selecione...</option>';
            categorias.forEach(cat => {
                const opcao = document.createElement("option");
                opcao.value = cat.id;
                opcao.textContent = cat.nome.toUpperCase();
                if (categoriaIdSelecionada && Number(cat.id) === Number(categoriaIdSelecionada)) {
                    opcao.selected = true;
                }
                select.appendChild(opcao);
            });
            if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
        }
    } catch (erro) {
        console.error("Erro ao popular select de categorias:", erro);
    }
}

window.abrirModalRapidoCategoria = function() {
    const modal = document.getElementById("modalRapidoCategoria");
    const select = document.getElementById("selectCategoria");
    const inputNome = document.getElementById("inputNovaCategoriaNome");
    const inputId = document.getElementById("categoriaEdicaoId");
    const btnExcluir = document.getElementById("btnExcluirCategoria");
    const titulo = document.getElementById("tituloModalCategoria");

    if (!modal || !inputNome) return;

    inputNome.disabled = false;

    if (select && select.value) {
        if (inputId) inputId.value = select.value;
        inputNome.value = select.options[select.selectedIndex].text;
        if (titulo) {
            titulo.setAttribute("data-i18n", "prod_cat_titulo_edit");
            titulo.textContent = "::: EDITAR CATEGORIA :::";
        }
        if (btnExcluir) btnExcluir.style.display = "block";
    } else {
        if (inputId) inputId.value = "";
        inputNome.value = "";
        if (titulo) {
            titulo.setAttribute("data-i18n", "prod_cat_titulo_nova");
            titulo.textContent = "::: NOVA CATEGORIA :::";
        }
        if (btnExcluir) btnExcluir.style.display = "none";
    }

    if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    modal.style.display = "flex";
    inputNome.focus();
};


window.prepararNovaCategoria = function() {
    const inputId = document.getElementById("categoriaEdicaoId");
    const inputNome = document.getElementById("inputNovaCategoriaNome");
    const btnExcluir = document.getElementById("btnExcluirCategoria");
    const titulo = document.getElementById("tituloModalCategoria");

    if (inputId) inputId.value = "";
    if (inputNome) {
        inputNome.value = "";
        inputNome.disabled = false;
        inputNome.focus();
    }
    if (btnExcluir) btnExcluir.style.display = "none";
    if (titulo) {
        titulo.setAttribute("data-i18n", "prod_cat_titulo_nova");
        titulo.textContent = "::: NOVA CATEGORIA :::";
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    }
};

window.fecharModalRapidoCategoria = function() {
    document.getElementById("modalRapidoCategoria").style.display = "none";
    document.getElementById("inputNovaCategoriaNome").value = "";
    document.getElementById("categoriaEdicaoId").value = "";
};

window.salvarCategoriaInstantanea = function() {
    const inputNome = document.getElementById("inputNovaCategoriaNome");
    const inputId = document.getElementById("categoriaEdicaoId");
    const nomeTexto = inputNome.value.trim().toUpperCase();
    const idEdicao = inputId && inputId.value ? Number(inputId.value) : null;

    if (!nomeTexto) {
        alert("Informe o nome da categoria, chefe!");
        inputNome.focus();
        return;
    }

    if (!Array.isArray(window.categoriasMemoria)) {
        window.categoriasMemoria = (typeof categoriasMemoria !== "undefined") ? categoriasMemoria : [];
    }
    if (typeof contadorIdTemp === "undefined") {
        window.contadorIdTemp = -1;
    }

    if (idEdicao) {
        const itemOriginal = window.categoriasMemoria.find(c => Number(c.id) === idEdicao);
        if (itemOriginal && window.ehCategoriaFixa && window.ehCategoriaFixa(itemOriginal.nome)) {
            alert(`🔒 A categoria "${itemOriginal.nome}" é fixa do sistema e não pode ser alterada.`);
            return;
        }
    }

    if (window.ehCategoriaFixa && window.ehCategoriaFixa(nomeTexto)) {
        alert(`🔒 "${nomeTexto}" é uma categoria fixa reservada do sistema e não pode ser criada ou alterada.`);
        inputNome.focus();
        return;
    }

    const existente = window.categoriasMemoria.find(c =>
        c.status !== "EXCLUIDA" &&
        c.nome.trim().toUpperCase() === nomeTexto &&
        Number(c.id) !== idEdicao
    );

    if (existente) {
        renderizarSelectCategorias(existente.id);
        if (typeof verificarPainelFarmacia === "function") verificarPainelFarmacia();
        fecharModalRapidoCategoria();
        return;
    }

    let idSelecionarDepois = idEdicao;

    if (idEdicao) {
        const item = window.categoriasMemoria.find(c => Number(c.id) === idEdicao);
        if (item) {
            item.nome = nomeTexto;
            if (item.status === "ORIGINAL") item.status = "ALTERADA";
        }
    } else {
        const novoIdTemp = contadorIdTemp--;
        window.categoriasMemoria.push({
            id: novoIdTemp,
            nome: nomeTexto,
            status: "NOVA"
        });
        idSelecionarDepois = novoIdTemp;
    }

    renderizarSelectCategorias(idSelecionarDepois);
    if (typeof verificarPainelFarmacia === "function") verificarPainelFarmacia();
    fecharModalRapidoCategoria();
};


window.excluirCategoriaSelecionada = async function() {
    const idEdicao = document.getElementById("categoriaEdicaoId")?.value;
    if (!idEdicao) return;

    // 🔒 TRAVA 3: Verifica na memória ou no select se o ID pertence a uma categoria fixa
    const itemNaMemoria = Array.isArray(window.categoriasMemoria)
        ? window.categoriasMemoria.find(c => Number(c.id) === Number(idEdicao))
        : null;

    const selectCat = document.getElementById("selectCategoria");
    const textoSelect = selectCat?.options[selectCat.selectedIndex]?.text || "";
    const nomeVerificar = itemNaMemoria ? itemNaMemoria.nome : textoSelect;

    if (window.ehCategoriaFixa && window.ehCategoriaFixa(nomeVerificar)) {
        alert(`🔒 A categoria "${nomeVerificar}" faz parte do sistema e não pode ser excluída.`);
        return;
    }

    if (!confirm("Tem certeza que deseja excluir esta categoria?")) return;

    try {
        const resposta = await fetch(`${API_URL}/api/categorias/${idEdicao}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (resposta.ok) {
            fecharModalRapidoCategoria();
            await carregarCategoriasNoSelect();
        } else {
            alert("Não foi possível excluir. Verifique se existem produtos vinculados a esta categoria.");
        }
    } catch (erro) {
        console.error("Erro ao excluir categoria:", erro);
    }
};


// ======================================================
// 🎨 RENDERIZADOR DO SELECT DE CATEGORIAS (MEMÓRIA -> TELA)
// ======================================================
window.renderizarSelectCategorias = function(idParaSelecionar = null) {
    const select = document.getElementById("selectCategoria");
    if (!select) return;

    const listaMem = Array.isArray(window.categoriasMemoria) ? window.categoriasMemoria : [];
    const valorAtual = idParaSelecionar !== null ? idParaSelecionar : select.value;

    select.innerHTML = '<option value="" data-i18n="opt_selecione">Selecione...</option>';

    listaMem
        .filter(cat => cat.status !== "EXCLUIDA")
        .forEach(cat => {
            const opcao = document.createElement("option");
            opcao.value = cat.id;
            opcao.textContent = cat.nome;
            if (valorAtual !== "" && Number(cat.id) === Number(valorAtual)) {
                opcao.selected = true;
            }
            select.appendChild(opcao);
        });

    if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
};

// Atualiza a função inicial para abastecer sempre window.categoriasMemoria
window.carregarCategoriasNoSelect = async function(categoriaIdSelecionada = null) {
    try {
        const resposta = await fetch(`${API_URL}/api/categorias`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (resposta.ok) {
            const listaBanco = await resposta.json();
            window.categoriasMemoria = listaBanco.map(cat => ({
                id: cat.id,
                nome: cat.nome.toUpperCase(),
                status: "ORIGINAL"
            }));
            renderizarSelectCategorias(categoriaIdSelecionada);
        }
    } catch (erro) {
        console.error("Erro ao popular select de categorias:", erro);
    }
};


// 🎨 PINTURA AUTOMÁTICA EM CORES ALTERNADAS PARA AS CATEGORIAS FIXAS
(function iniciarPinturaCategoriasFixas() {
    const CORES_CATEGORIAS = {
        "AGRICULTURA FAMILIAR": "#4af37a", // Verde
        "CERÂMICA": "#ff9800", // Laranja
        "FARMÁCIA": "#ff4d4d", // Vermelho
        "JURÍDICO": "#facc15", // Dourado
        "ODONTOLOGIA": "#38bdf8", // Azul Claro
        "PERFUME": "#e879f9", // Magenta
        "PSICÓLOGO": "#a78bfa", // Violeta
        "VETERINÁRIOS": "#2dd4bf"  // Verde-Água
    };

    function aplicarCoresNoSelect() {
        const select = document.getElementById("selectCategoria");
        if (!select) return;

        Array.from(select.options).forEach(opt => {
            const nome = opt.textContent.trim().toUpperCase();
            if (CORES_CATEGORIAS[nome]) {
                opt.style.color = CORES_CATEGORIAS[nome];
                opt.style.fontWeight = "bold";
            }
        });

        const ativa = select.options[select.selectedIndex]?.textContent.trim().toUpperCase();
        select.style.color = CORES_CATEGORIAS[ativa] || "#ffffff";
        select.style.fontWeight = CORES_CATEGORIAS[ativa] ? "bold" : "normal";
    }

    document.addEventListener("DOMContentLoaded", () => {
        const select = document.getElementById("selectCategoria");
        if (!select) return;

        select.addEventListener("change", aplicarCoresNoSelect);
        const obs = new MutationObserver(aplicarCoresNoSelect);
        obs.observe(select, { childList: true });
        aplicarCoresNoSelect();
    });
})();

// 🛡️ MOTOR DE INTELIGÊNCIA: Controla a Interação Humana bloqueando ou liberando os campos financeiros
function alternarBloqueioCampos() {
    const origem = document.getElementById("origemCadastro").value;
    const blocoValores = document.getElementById("blocoValoresArtesanal");

    const camposFinanceiros = [
        "precoCusto",
        "precoVenda",
        "qteEntrada",
        "estoqueAtual"
    ];

    if (origem === "COM_NF") {
        if (blocoValores) blocoValores.style.setProperty("display", "none", "important");

        camposFinanceiros.forEach(id => {
            const campo = document.getElementById(id);
            if (campo) {
                campo.disabled = true;
                campo.required = false;
                campo.value = "0";
            }
        });
    } else {
        if (blocoValores) blocoValores.style.setProperty("display", "block", "important");

        camposFinanceiros.forEach(id => {
            const campo = document.getElementById(id);
            if (campo) {
                campo.disabled = false;
                campo.required = (id !== "estoqueAtual");
                if (id === "estoqueAtual") {
                    campo.removeAttribute("required");
                }
                if (campo.value === "0.00" || campo.value === "0") campo.value = "";
            }
        });
    }
}




// 🎯 TRAVA DE SEGURANÇA ADICIONAL NO SUBMIT DO FORMULÁRIO
document.getElementById("formProduto")?.addEventListener("submit", function(e) {
    const origem = document.getElementById("origemCadastro").value;

    if (origem === "SEM_NF") {
        const custo = parseFloat(document.getElementById("precoCusto")?.value) || 0;
        const venda = parseFloat(document.getElementById("precoVenda")?.value) || 0;

        // Validação final de consistência de dados antes de disparar o POST/PUT para o Java
        if (custo <= 0 || venda <= 0) {
            e.preventDefault(); // Interrompe o envio para o banco MySQL
            alert("❌ Erro de Validação:\nPara produtos artesanais/sem NF, é obrigatório informar Preço de Custo e Preço de Venda maiores que zero!");
            document.getElementById("precoCusto").focus();
        }
    }
});
// ======================================================
// 🌳 ÁRVORE DE PRODUTOS - MODELO GENEALOGIA
// RAIZ = FORNECEDOR
// FILHO = PRODUTO
// ======================================================

async function carregarProdutos() {

    try {

        const response = await fetch(`${API_URL}/produtos`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) return;

        const produtos = await response.json();

        // Mantém o cache usado pelo restante do sistema
        listaProdutosGeral = produtos;

        const container =
            document.getElementById("containerFornecedoresProdutos");

        if (!container) return;

        container.innerHTML = "";

        // ===============================================
        // AGRUPA PRODUTOS POR FORNECEDOR
        // ===============================================

        const agrupadoPorFornecedor = {};

        produtos.forEach(prod => {

            const fornecedorNome =
                (
                    prod.fornecedor &&
                    prod.fornecedor.cadastroBase &&
                    prod.fornecedor.cadastroBase.nome
                )
                    ? prod.fornecedor.cadastroBase.nome.trim()
                    : "Sem Fornecedor";

            if (!agrupadoPorFornecedor[fornecedorNome]) {
                agrupadoPorFornecedor[fornecedorNome] = [];
            }

            agrupadoPorFornecedor[fornecedorNome].push(prod);
        });


        const fornecedoresOrdenados =
            Object.keys(agrupadoPorFornecedor)
                .sort((a, b) => a.localeCompare(b, "pt-BR"));



        // ===============================================
        // MONTA A ÁRVORE
        // ===============================================

        fornecedoresOrdenados.forEach(fornecedorNome => {

            const produtosFornecedor =
                agrupadoPorFornecedor[fornecedorNome];


            // -------------------------------------------
            // BLOCO DA RAIZ - FORNECEDOR
            // -------------------------------------------

            const blocoFornecedor = document.createElement("div");

            blocoFornecedor.style.marginBottom = "12px";


            const linhaFornecedor = document.createElement("div");

            linhaFornecedor.style.display = "flex";
            linhaFornecedor.style.alignItems = "center";
            linhaFornecedor.style.gap = "8px";
            linhaFornecedor.style.padding = "7px 8px";
            linhaFornecedor.style.cursor = "pointer";
            linhaFornecedor.style.fontWeight = "bold";
            linhaFornecedor.style.fontSize = "15px";
            linhaFornecedor.style.color = "#ffffff";


            const setaFornecedor =
                document.createElement("span");

            setaFornecedor.textContent = "▶";
            setaFornecedor.style.color = "#ff9800";
            setaFornecedor.style.fontSize = "11px";


            const nomeFornecedor =
                document.createElement("span");

            nomeFornecedor.innerHTML =
                `🏭 ${fornecedorNome} 
                 <span style="
                    color:#9eb3a4;
                    font-size:11px;
                    font-weight:normal;">
                    (${produtosFornecedor.length})
                 </span>`;


            linhaFornecedor.appendChild(setaFornecedor);
            linhaFornecedor.appendChild(nomeFornecedor);


            // -------------------------------------------
            // ÁREA DOS PRODUTOS
            // -------------------------------------------

            const areaProdutos =
                document.createElement("div");

            areaProdutos.style.display = "none";
            areaProdutos.style.marginLeft = "27px";
            areaProdutos.style.paddingLeft = "13px";
            areaProdutos.style.borderLeft =
                "1px dashed rgba(255,152,0,0.45)";


            linhaFornecedor.addEventListener("click", () => {

                const fechado =
                    areaProdutos.style.display === "none";

                areaProdutos.style.display =
                    fechado ? "block" : "none";

                setaFornecedor.textContent =
                    fechado ? "▼" : "▶";
            });


            // ===============================================
            // PRODUTOS - FILHOS DA RAIZ
            // ===============================================

            produtosFornecedor.forEach(p => {

                const blocoProduto =
                    document.createElement("div");

                blocoProduto.style.margin = "4px 0";


                // -------------------------------------------
                // LINHA PRINCIPAL DO PRODUTO
                // -------------------------------------------

                const linhaProduto =
                    document.createElement("div");

                linhaProduto.id = `prod-item-${p.id}`;
                linhaProduto.className = "produto-item";

                linhaProduto.style.display = "flex";
                linhaProduto.style.alignItems = "center";





                linhaProduto.style.justifyContent = "flex-start";
                linhaProduto.style.gap = "10px";
                linhaProduto.style.padding = "6px 8px";
                linhaProduto.style.borderRadius = "5px";
                linhaProduto.style.cursor = "pointer";


                const esquerda =
                    document.createElement("div");

                esquerda.style.display = "flex";
                esquerda.style.alignItems = "center";
                esquerda.style.gap = "7px";



                const localeAtivo = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
                const langAtiva = localeAtivo.startsWith("es") ? "es"
                    : localeAtivo.startsWith("en") ? "en"
                        : localeAtivo.startsWith("it") ? "it" : "pt";
                const dic = (typeof DICIONARIO !== "undefined" && DICIONARIO[langAtiva]) ? DICIONARIO[langAtiva] : {};

                const codigo =
                    p.codigoBarras
                        ? ` [${p.codigoBarras}]`
                        : ` [${dic.arv_sem_codigo || "Sem Código"}]`;

                const alertaVencimento =
                    p.proximoVencimento
                        ? `<span style="
				                           background:#c0392b;
				                           color:white;
				                           font-size:9px;
				                           padding:1px 4px;
				                           border-radius:3px;">
				                           ⚠️
				                          </span>`
                        : "";

                esquerda.innerHTML = `
				                   <span style="
				                       color:#ff9800;
				                       font-size:12px;">
				                       └─
				                   </span>

				                   <span>
				                       📦 <strong>${p.nome}</strong>

				                       <span style="
				                           color:#9eb3a4;
				                           font-size:11px;">
				                           ${codigo}
				                       </span>

				                       ${alertaVencimento}

				                       <span style="
				                           color:#b7d5bd;
				                           font-size:11px;
				                           margin-left:8px;">
				                           ${dic.arv_estoque || "Estoque:"} ${p.estoqueAtual ?? 0}
				                       </span>
				                   </span>
				               `;

                // -------------------------------------------
                // ENGRENAGEM DO PRODUTO
                // -------------------------------------------

                const btnAcoes =
                    document.createElement("button");

                btnAcoes.type = "button";
                btnAcoes.textContent = "⚙";

                btnAcoes.style.background = "transparent";
                btnAcoes.style.border = "none";
                btnAcoes.style.color = "#ffffff";
                btnAcoes.style.cursor = "pointer";
                btnAcoes.style.fontSize = "15px";
                btnAcoes.style.padding = "2px 6px";

                linhaProduto.appendChild(esquerda);
                linhaProduto.appendChild(btnAcoes);

                // -------------------------------------------
                // DETALHES DO PRODUTO
                // -------------------------------------------

                const detalhes =
                    document.createElement("div");

                detalhes.id = `prod-detalhe-${p.id}`;
                detalhes.style.display = "none";
                detalhes.style.marginLeft = "25px";
                detalhes.style.padding = "7px 10px";
                detalhes.style.marginTop = "3px";
                detalhes.style.marginBottom = "5px";
                detalhes.style.borderLeft =
                    "2px dashed #00bc8c";
                detalhes.style.background =
                    "rgba(0,0,0,0.25)";
                detalhes.style.borderRadius = "4px";
                detalhes.style.fontSize = "11px";

                const custoFmt = (typeof formatarMoedaSistema === "function")
                    ? formatarMoedaSistema(p.precoCusto || 0)
                    : `R$ ${Number(p.precoCusto || 0).toFixed(2)}`;

                const vendaFmt = (typeof formatarMoedaSistema === "function")
                    ? formatarMoedaSistema(p.precoVenda || 0)
                    : `R$ ${Number(p.precoVenda || 0).toFixed(2)}`;

                const margem = Number(p.margemLucro || 0).toFixed(1);

                detalhes.innerHTML = `
				                   <div style="
				                       display:flex;
				                       gap:18px;
				                       flex-wrap:wrap;
				                       color:white;">

				                       <span>
				                           📌 ID:
				                           <strong>${p.id}</strong>
				                       </span>

				                       <span>
				                           📅 ${dic.arv_validade || "Validade:"}
				                           <strong>
				                               ${p.dataValidade || (dic.arv_nao_informada || "Não Informada")}
				                           </strong>
				                       </span>

				                       <span>
				                           📥 ${dic.arv_entrada || "Entrada:"}
				                           <strong>
				                               ${p.qteEntrada ?? 0}
				                           </strong>
				                       </span>

				                       <span style="color:#ffaa66;">
				                           💰 ${dic.arv_custo || "Custo:"}
				                           ${custoFmt}
				                       </span>

				                       <span style="color:#5eff5e;">
				                           🏷️ ${dic.arv_venda || "Venda:"}
				                           ${vendaFmt}
				                       </span>

				                       <span style="color:#00ffff;">
				                           📈 ${dic.arv_margem || "Margem:"}
				                           ${margem}%
				                       </span>

				                   </div>
				               `;




                // -------------------------------------------
                // MENU CONTEXTUAL - ESTILO GENEALOGIA
                // -------------------------------------------







                // -------------------------------------------
                // CLIQUE NO PRODUTO
                // -------------------------------------------

                linhaProduto.addEventListener("click", e => {

                    e.stopPropagation();

                    produtoSelecionadoId = p.id;

                    carregarProdutoNoFormulario(p);


                    document
                        .querySelectorAll("[id^='prod-detalhe-']")
                        .forEach(d => {

                            if (
                                d.id !==
                                `prod-detalhe-${p.id}`
                            ) {
                                d.style.display = "none";
                            }

                        });


                    const fechado =
                        detalhes.style.display === "none";

                    detalhes.style.display =
                        fechado ? "block" : "none";
                });


                // -------------------------------------------
                // CLIQUE NA ENGRENAGEM
                // -------------------------------------------

                btnAcoes.addEventListener("click", e => {

                    abrirPainelArvoreProduto(
                        p,
                        btnAcoes,
                        e
                    );

                });


                blocoProduto.appendChild(linhaProduto);
                blocoProduto.appendChild(detalhes);
                areaProdutos.appendChild(blocoProduto);
            });


            blocoFornecedor.appendChild(linhaFornecedor);
            blocoFornecedor.appendChild(areaProdutos);

            container.appendChild(blocoFornecedor);
        });


    } catch (e) {

        console.error(
            "Falha ao montar árvore de produtos:",
            e
        );
    }
}

// 🛠️ AUXILIAR DE CONTROLE DOS CAMPOS (Afinado com o Código de Barras e novos estoques)
function bloquearFormulario(status) {
    if (document.getElementById("codigoBarras")) document.getElementById("codigoBarras").disabled = status;
    if (document.getElementById("nomeProduto")) document.getElementById("nomeProduto").disabled = status;
    if (document.getElementById("selecionaFornecedor")) document.getElementById("selecionaFornecedor").disabled = status;
    if (document.getElementById("tipoProduto")) document.getElementById("tipoProduto").disabled = status;
    if (document.getElementById("dataValidade")) document.getElementById("dataValidade").disabled = status;
    if (document.getElementById("precoCusto")) document.getElementById("precoCusto").disabled = status;
    if (document.getElementById("precoVenda")) document.getElementById("precoVenda").disabled = status;
    if (document.getElementById("qteEntrada")) document.getElementById("qteEntrada").disabled = status;
    if (document.getElementById("estoqueAtual")) document.getElementById("estoqueAtual").disabled = status;

    const btnSalvar = document.getElementById("btnSalvar");
    if (btnSalvar) {
        btnSalvar.disabled = status;
    }
    document.getElementById("formProduto").style.opacity = status ? "0.9" : "1";
    //document.getElementById("formProduto").style.opacity = status ? "0.85" : "1";
    //document.getElementById("formProduto").style.opacity = status ? "0.5" : "1";
}

// 🧮 CÁLCULO DINÂMICO DE MARGEM
function calcularMargem() {
    const custo = parseFloat(document.getElementById("precoCusto").value) || 0;
    const venda = parseFloat(document.getElementById("precoVenda").value) || 0;
    let margem = 0;
    if (custo > 0) {
        margem = ((venda - custo) / custo) * 100;
    }
    document.getElementById("valorMargem").textContent = margem.toFixed(2);
}

// 🟢 BOTÃO INCLUIR DO MENU (Afinado para limpar o formulário completo)

// 🟢 BOTÃO INCLUIR DO MENU (Limpa o formulário e preenche Validade com a data do sistema)
function acionarIncluir() {
    produtoSelecionadoId = null;
    document.getElementById("formProduto").reset();

    const titulo = document.getElementById("tituloFormulario");
    if (titulo) {
        titulo.setAttribute("data-i18n", "prod_titulo_cad");
        titulo.innerText = "Cadastrar Produto";
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    }

    document.getElementById("valorMargem").textContent = "0.00";
    document.querySelectorAll(".produto-item").forEach(r => r.classList.remove("selecionado"));

    // Preenche o campo Validade com a data atual do sistema (YYYY-MM-DD)
    const campoValidade = document.getElementById("validade");
    if (campoValidade) {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, "0");
        const dia = String(hoje.getDate()).padStart(2, "0");
        campoValidade.value = `${ano}-${mes}-${dia}`;
    }

    // Esconde o painel de Farmácia ao iniciar um cadastro limpo
    const boxFarmacia = document.getElementById("blocoDadosFarmacia");
    if (boxFarmacia) boxFarmacia.style.display = "none";

    bloquearFormulario(false);
    alternarBloqueioCampos();

    document.getElementById("codigoBarras").focus();
}




// 🔴 BOTÃO EXCLUIR DO MENU FLUTUANTE
async function acionarExcluir() {
    if (!produtoSelecionadoId) {
        alert("Selecione um produto na lista antes de excluir!");
        return;
    }
    if (confirm("Confirma a exclusão definitiva deste produto?")) {
        try {
            const response = await fetch(`${API_URL}/produtos/${produtoSelecionadoId}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (response.ok) {
                alert("Produto excluído com sucesso!");
                acionarIncluir();
                bloquearFormulario(true);
                carregarProdutos();
            } else {
                alert("Erro ao excluir o produto.");
            }
        } catch (e) {
            console.error("Erro na exclusão:", e);
            alert("Falha de comunicação ao excluir produto.");
        }
    }
}
// 💾 SALVAR / ALTERAR PRODUTO (Com Sincronização de Categorias em Memória + Foto)
async function cadastrarProduto(event) {
    event.preventDefault();

    const idFornecedor = document.getElementById("selecionaFornecedor").value;
    const idCategoriaSelecionada = document.getElementById("selectCategoria").value;

    // 🛡️ Travas de segurança: impede o envio se faltar a amarra de um dos dois lados
    if (!idFornecedor) {
        alert("❌ Atenção! Selecione um fornecedor obrigatório.");
        return;
    }
    if (!idCategoriaSelecionada) {
        alert("❌ Atenção! Selecione uma categoria/setor obrigatório.");
        return;
    }

    try {
        // 🧠 PASSO 1: Efetiva no MySQL tudo o que foi feito no mini-CRUD de Categorias em memória
        // Se a categoria selecionada era NOVA (ID negativo), devolve o ID oficial gerado pelo MySQL
        const idCategoriaReal = await sincronizarCategoriasComBanco();

        if (!idCategoriaReal) {
            alert("❌ Erro ao sincronizar a categoria selecionada com o servidor.");
            return;
        }

        // 📦 PASSO 2: Monta o objeto do Produto usando o idCategoriaReal
        const qtdInformada = parseInt(document.getElementById("qteEntrada")?.value) || 0;

        const produtoDados = {
            nome: document.getElementById("nomeProduto").value,
            codigoBarras: document.getElementById("codigoBarras").value.trim() || null,
            aGranel: document.getElementById("tipoProduto").value === "true",
            precoCusto: parseFloat(document.getElementById("precoCusto")?.value) || 0,
            precoVenda: parseFloat(document.getElementById("precoVenda")?.value) || 0,
            dataValidade: document.getElementById("validade")?.value || null,
            qteEntrada: qtdInformada,
            estoqueAtual: parseInt(document.getElementById("estoqueAtual")?.value) || qtdInformada,

            // 🔗 Vínculos estruturados exigidos pelo Hibernate no Spring Boot
            fornecedor: { id: parseInt(idFornecedor, 10) },
            categoria: { id: parseInt(idCategoriaReal, 10) },

            // 💊 Injeta dados Anvisa se a categoria for REMÉDIOS
            ...(typeof obterPayloadFarmacia === "function" ? obterPayloadFarmacia() : {})
        };

        const url = produtoSelecionadoId ? `${API_URL}/produtos/${produtoSelecionadoId}` : `${API_URL}/produtos`;
        const metodo = produtoSelecionadoId ? "PUT" : "POST";

        const response = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(produtoDados)
        });

        if (response.ok) {
            // 1. Tenta obter o ID do produto recém-salvo
            const produtoSalvo = await response.json().catch(() => null);
            let idFinalProduto = produtoSelecionadoId || (produtoSalvo && produtoSalvo.id);

            // 🛡️ Plano B: Se o back-end retornou corpo vazio no POST, busca o último ID gravado no banco
            if (!idFinalProduto && typeof arquivoFotoPendente !== "undefined" && arquivoFotoPendente) {
                try {
                    const respLista = await fetch(`${API_URL}/produtos`, {
                        headers: { "Authorization": `Bearer ${token}` }
                    });
                    if (respLista.ok) {
                        const todos = await respLista.json();
                        if (Array.isArray(todos) && todos.length > 0) {
                            idFinalProduto = Math.max(...todos.map(p => Number(p.id)));
                        }
                    }
                } catch (e) {
                    console.error("Erro ao localizar ID do produto recém-cadastrado:", e);
                }
            }

            // 2. Envia a foto pendente para o servidor e grava na tabela imagem_produto
            if (typeof arquivoFotoPendente !== "undefined" && arquivoFotoPendente && idFinalProduto) {
                await enviarArquivoFotoParaServidor(idFinalProduto, arquivoFotoPendente);
            }

            alert(produtoSelecionadoId ? "Produto alterado!" : "Produto cadastrado!");
            document.getElementById("formProduto").reset();
            document.getElementById("valorMargem").textContent = "0.00";

            // 3. Limpa a vitrine da foto após concluir
            if (typeof limparVitrineFoto === "function") {
                limparVitrineFoto();
            }

            // 🔄 Recarrega a memória de categorias limpa direto do banco e reseta a seleção
            await carregarCategoriasNoSelect("");

            produtoSelecionadoId = null;
            bloquearFormulario(true);
            carregarProdutos();
        } else {
            const erro = await response.text();
            console.error("Erro ao salvar produto:", response.status, erro);
            alert("Erro ao salvar produto: " + erro);
        }
    } catch (e) {
        console.error("Falha ao salvar produto:", e);
        alert("Falha de comunicação ao salvar produto.");
    }
}
async function carregarFornecedores() {
    try {
        const response = await fetch(`${API_URL}/api/fornecedores`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!response.ok) return;

        const fornecedores = await response.json();
        const selectFornecedor = document.getElementById("selecionaFornecedor")
            || document.getElementById("selectFornecedor")
            || document.getElementById("fornecedor")
            || document.getElementById("fornecedorId");

        if (!selectFornecedor) return;

        selectFornecedor.innerHTML = `<option value="" data-i18n="opt_selecione">Selecione...</option>`;
        fornecedores.forEach(f => {
            const nomeForn = (f.cadastroBase && f.cadastroBase.nome) ? f.cadastroBase.nome : "Sem Nome";
            const option = document.createElement("option");
            option.value = f.id;
            option.textContent = nomeForn;
            selectFornecedor.appendChild(option);
        });
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    } catch (erro) {
        console.error("Erro ao carregar fornecedores no select:", erro);
    }
}


function carregarProdutoNoFormulario(p) {
    document.querySelectorAll(".produto-item").forEach(r => r.classList.remove("selecionado"));
    const elemento = document.getElementById(`prod-item-${p.id}`);
    if (elemento) elemento.classList.add("selecionado");

    if (elemento && elemento.parentElement) {
        elemento.parentElement.style.display = "block";
    }

    if (typeof carregarFotoProduto === "function") {
        carregarFotoProduto(p.id);
    }

    produtoSelecionadoId = p.id;

    const setValor = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val ?? "";
    };

    setValor("produtoId", p.id);
    setValor("codigoBarras", p.codigoBarras || "");
    setValor("nomeProduto", p.nome);
    setValor("selecionaFornecedor", p.fornecedor ? p.fornecedor.id : "");

    const selectCat = document.getElementById("selectCategoria");
    if (selectCat) {
        selectCat.value = p.categoria ? p.categoria.id : "";
        if (typeof verificarPainelFarmacia === "function") {
            verificarPainelFarmacia();
        }
    }

    setValor("tipoProduto", String(p.aGranel));
    setValor("validade", p.dataValidade || "");
    setValor("dataValidade", p.dataValidade || "");
    setValor("precoCusto", p.precoCusto ?? "");
    setValor("precoVenda", p.precoVenda ?? "");
    setValor("qteEntrada", p.qteEntrada ?? "");
    setValor("estoqueAtual", p.estoqueAtual ?? "");

    const selectOrigem = document.getElementById("origemCadastro");
    const blocoValores = document.getElementById("blocoValoresArtesanal");
    const temPreco = Number(p.precoCusto) > 0 || Number(p.precoVenda) > 0;

    if (selectOrigem) {
        selectOrigem.value = temPreco ? "SEM_NF" : "COM_NF";
    }
    if (blocoValores) {
        blocoValores.style.display = temPreco ? "block" : "none";
    }

    const titulo = document.getElementById("tituloFormulario");
    if (titulo) {
        titulo.setAttribute("data-i18n", "prod_titulo_vis");
        titulo.innerText = "Visualizando Produto";
        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
    }
    calcularMargem();
    bloquearFormulario(true);
}


// 🔍 LOCALIZA O PRODUTO VIA CÓDIGO DE BARRAS DO LEITOR USB (MAGIA DO HARDWARE)
function buscarPorCodigoBarras(codigo) {
    if (!codigo) return;
    const codigoLimpo = codigo.trim();

    // Busca dentro do cache local atualizado
    const produtoEncontrado = listaProdutosGeral.find(p => p.codigoBarras === codigoLimpo);

    if (produtoEncontrado) {
        carregarProdutoNoFormulario(produtoEncontrado);
    } else {
        // Se o código não existir, oferece atalho rápido para inclusão
        if (confirm("Código de barras [" + codigoLimpo + "] não cadastrado. Deseja iniciar a inclusão deste produto?")) {
            acionarIncluir();
            document.getElementById("codigoBarras").value = codigoLimpo;
            document.getElementById("nomeProduto").focus();
        } else {
            document.getElementById("codigoBarras").value = "";
            document.getElementById("codigoBarras").focus();
        }
    }
}



// ======================================================
// ⚙️ CONTROLADOR DO NOVO MENU FLUTUANTE CRUD PRODUTO
// ======================================================

// 1. Abrir e fechar o painel pelo botão ⚙️ AÇÕES ou pelo X
window.togglePainelProdutoDirect = function() {
    const painel = document.getElementById("painelProduto");
    if (!painel) return;

    if (painel.style.display === "none" || painel.style.display === "") {
        painel.style.setProperty("display", "block", "important");
    } else {
        painel.style.setProperty("display", "none", "important");
    }
};

// 2. Função Cancelar (Limpa o formulário e trava os campos novamente)
window.acionarCancelar = function() {
    const form = document.getElementById("formProduto");
    if (form) form.reset();

    if (typeof produtoSelecionadoId !== "undefined") {
        produtoSelecionadoId = null;
    }
	
	if (typeof bloquearFormulario === "function") {
	        bloquearFormulario(true);
	    }

	    const standby = document.getElementById("painelStandby");
	    if (standby) standby.style.display = "block";


    const inputId = document.getElementById("produtoId");
    if (inputId) inputId.value = "";

    const titulo = document.getElementById("tituloFormulario");
    if (titulo) titulo.textContent = "Cadastrar Produto";

    const margem = document.getElementById("valorMargem");
    if (margem) margem.textContent = "0.00";

    if (typeof bloquearFormulario === "function") {
        bloquearFormulario(true);
    }
};

// 3. Tornar o painel arrastável pela barra laranja
(function iniciarArrastePainelProduto() {
    const painel = document.getElementById("painelProduto");
    const cabecalho = document.getElementById("painelProdutoHeader");
    if (!painel || !cabecalho) return;

    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    cabecalho.onmousedown = function(e) {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;

        document.onmouseup = function() {
            document.onmouseup = null;
            document.onmousemove = null;
        };

        document.onmousemove = function(e) {
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            painel.style.top = (painel.offsetTop - pos2) + "px";
            painel.style.left = (painel.offsetLeft - pos1) + "px";
            painel.style.right = "auto";
        };
    };
})();

// 4. Atalhos de Teclado do CRUD (F2, F3, F10, Esc, Delete)
document.addEventListener("keydown", function(e) {
    // F2 -> Incluir
    if (e.key === "F2") {
        e.preventDefault();
        if (typeof acionarIncluir === "function") acionarIncluir();
    }
    // F3 -> Alterar
    else if (e.key === "F3") {
        e.preventDefault();
        if (typeof acionarAlterar === "function") acionarAlterar();
    }
    // F10 -> Gravar Produto
    else if (e.key === "F10") {
        e.preventDefault();
        document.getElementById("btnSalvar")?.click();
    }
    // Escape -> Cancelar operação
    else if (e.key === "Escape") {
        e.preventDefault();
        acionarCancelar();
    }
    // Delete -> Excluir (só dispara se o cursor não estiver digitando dentro de um campo)
    else if (e.key === "Delete" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") {
        e.preventDefault();
        if (typeof acionarExcluir === "function") acionarExcluir();
    }
});

// ======================================================
// 🔄 SINCRONIZAÇÃO FINAL DAS CATEGORIAS EM MEMÓRIA COM O BANCO
// ======================================================
async function sincronizarCategoriasComBanco() {
    const select = document.getElementById("selectCategoria");
    let idCategoriaEscolhida = select ? Number(select.value) : null;

    // Pega a lista em memória (seja via variável local ou window)
    const listaMem = (typeof categoriasMemoria !== "undefined" && categoriasMemoria.length > 0)
        ? categoriasMemoria
        : (window.categoriasMemoria || []);

    // A) Processa as EXCLUIDAS
    for (const cat of listaMem.filter(c => c.status === "EXCLUIDA")) {
        await fetch(`${API_URL}/api/categorias/${cat.id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });
    }

    // B) Processa as ALTERADAS
    for (const cat of listaMem.filter(c => c.status === "ALTERADA")) {
        await fetch(`${API_URL}/api/categorias/${cat.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ nome: cat.nome })
        });
    }

    // C) Processa as NOVAS e troca o ID temporário negativo pelo ID real gerado no MySQL
    for (const cat of listaMem.filter(c => c.status === "NOVA")) {
        const resp = await fetch(`${API_URL}/api/categorias`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ nome: cat.nome })
        });

        if (resp.ok) {
            const criadaNoBanco = await resp.json();
            if (idCategoriaEscolhida === cat.id) {
                idCategoriaEscolhida = criadaNoBanco.id;
            }
        } else {
            const erroCat = await resp.text();
            console.error("Erro ao gravar nova categoria:", resp.status, erroCat);
            throw new Error("Falha ao criar categoria: " + erroCat);
        }
    }

    // Se por algum motivo ainda sobrou um ID negativo, barra antes de mandar pro Java
    if (idCategoriaEscolhida < 0) {
        throw new Error("A categoria nova não recebeu um ID válido do servidor.");
    }

    return idCategoriaEscolhida;
}
// ======================================================
// 📷 VITRINE / FOTO DO PRODUTO (PERFUME NO BALCÃO)
// ======================================================
let arquivoFotoPendente = null;

async function carregarFotoProduto(produtoId) {
    const img = document.getElementById("imgPreviewProduto");
    const textoSemFoto = document.getElementById("textoSemFoto");
    const status = document.getElementById("statusFotoProduto");

    if (!img || !textoSemFoto) return;

    if (!produtoId) {
        limparVitrineFoto();
        return;
    }

    try {
        const resp = await fetch(`${API_URL}/api/midia/produto/${produtoId}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (resp.ok) {
            const dados = await resp.json();
            if (dados.url) {
                img.src = `${API_URL}${dados.url}?t=${Date.now()}`;
                img.style.display = "block";
                textoSemFoto.style.display = "none";
                if (status) status.textContent = "Foto carregada do catálogo";
                return;
            }
        }
        limparVitrineFoto("Este produto ainda não possui foto.");
    } catch (e) {
        console.error("Erro ao buscar foto do produto:", e);
        limparVitrineFoto();
    }
}

window.preVisualizarEEnviarFoto = async function() {
    const input = document.getElementById("inputFotoProduto");
    const img = document.getElementById("imgPreviewProduto");
    const textoSemFoto = document.getElementById("textoSemFoto");
    const status = document.getElementById("statusFotoProduto");

    if (!input || !input.files || input.files.length === 0) return;

    const arquivo = input.files.item(0);
    if (!arquivo) return;

    const leitor = new FileReader();
    leitor.onload = (e) => {
        img.src = e.target.result;
        img.style.display = "block";
        textoSemFoto.style.display = "none";
    };
    leitor.readAsDataURL(arquivo);

    const idAtual = produtoSelecionadoId || document.getElementById("produtoId")?.value;

    if (!idAtual) {
        arquivoFotoPendente = arquivo;
        if (status) status.textContent = "📌 Foto pronta! Será salva ao gravar o produto.";
        input.value = "";
        return;
    }

    await enviarArquivoFotoParaServidor(idAtual, arquivo);
    input.value = "";
};

async function enviarArquivoFotoParaServidor(produtoId, arquivo) {
    const status = document.getElementById("statusFotoProduto");
    if (status) status.textContent = "⏳ Enviando foto para o servidor...";

    try {
        const formData = new FormData();
        formData.append("arquivo", arquivo);

        const resp = await fetch(`${API_URL}/api/midia/produto/${produtoId}`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}` },
            body: formData
        });

        const resultado = await resp.json();
        if (resp.ok) {
            arquivoFotoPendente = null;
            if (status) status.textContent = "✅ " + (resultado.mensagem || "Foto salva!");
        } else {
            if (status) status.textContent = "❌ " + (resultado.erro || "Erro ao salvar foto");
        }
    } catch (erro) {
        console.error("Erro no upload da foto:", erro);
        if (status) status.textContent = "❌ Falha de conexão ao enviar foto.";
    }
}



function limparVitrineFoto(mensagem = null) {
    arquivoFotoPendente = null;
    const img = document.getElementById("imgPreviewProduto");
    const textoSemFoto = document.getElementById("textoSemFoto");
    const status = document.getElementById("statusFotoProduto");

    if (img) {
        img.src = "";
        img.style.display = "none";
    }
    if (textoSemFoto) {
        if (mensagem) {
            textoSemFoto.removeAttribute("data-i18n");
            textoSemFoto.textContent = mensagem;
        } else {
            textoSemFoto.setAttribute("data-i18n", "prod_txt_sem_foto");
            textoSemFoto.textContent = "Selecione um produto no catálogo abaixo ou anexe uma foto";
            if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
        }
        textoSemFoto.style.display = "block";
    }
    if (status) status.textContent = "";
}

// ======================================================
// 🔍 CONSULTA RÁPIDA EM ÁRVORE POR CATEGORIA + FOTOS
// ======================================================
window.abrirConsultaVitrine = function() {
    const standby = document.getElementById("painelStandby");
    if (standby) standby.style.display = "none";

    const modal = document.getElementById("modalConsultaVitrine");
    const input = document.getElementById("inputFiltroVitrine");
    if (!modal) return;

    if (input) input.value = "";
    modal.style.display = "flex";
    renderizarArvoreVitrine("");
    if (input) input.focus();
};

window.fecharConsultaVitrine = function() {
    const modal = document.getElementById("modalConsultaVitrine");
    if (modal) modal.style.display = "none";

    const standby = document.getElementById("painelStandby");
    const colForm = document.getElementById("colunaFormularioProduto");
    if (standby && (!colForm || colForm.style.display === "none")) {
        standby.style.display = "block";
    }
};



function renderizarArvoreVitrine(filtroTexto) {

    const corpo = document.getElementById("corpoArvoreVitrine");

    if (!corpo) return;

    const termo = filtroTexto.trim().toLowerCase();

    const produtos =
        Array.isArray(listaProdutosGeral)
            ? listaProdutosGeral
            : [];


    // ======================================================
    // 🔍 FILTRO
    // Produto + Fornecedor + Categoria
    // ======================================================

    const filtrados = produtos.filter(p => {

        const nomeProduto =
            (p.nome || "").toLowerCase();

        const nomeFornecedor =
            (
                p.fornecedor &&
                p.fornecedor.cadastroBase &&
                p.fornecedor.cadastroBase.nome
            )
                ? p.fornecedor.cadastroBase.nome.toLowerCase()
                : "sem fornecedor";

        const nomeCategoria =
            (
                p.categoria &&
                p.categoria.nome
            )
                ? p.categoria.nome.toLowerCase()
                : "sem categoria";


        return (
            !termo ||
            nomeProduto.includes(termo) ||
            nomeFornecedor.includes(termo) ||
            nomeCategoria.includes(termo)
        );
    });


    if (filtrados.length === 0) {
        const localeAtivo = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
        const langAtiva = localeAtivo.startsWith("es") ? "es"
            : localeAtivo.startsWith("en") ? "en"
                : localeAtivo.startsWith("it") ? "it" : "pt";
        const dic = (typeof DICIONARIO !== "undefined" && DICIONARIO[langAtiva]) ? DICIONARIO[langAtiva] : {};

        corpo.innerHTML = `
	          <p style="
	              color:#9eb3a4;
	              text-align:center;
	              padding:30px;">
	              ${dic.prod_vit_vazio || "Nenhum produto encontrado para"}
	              "${filtroTexto}".
	          </p>
	      `;

        return;
    }


    // ======================================================
    // 🌳 RAIZ = FORNECEDOR
    // ======================================================

    const porFornecedor = {};


    filtrados.forEach(prod => {

        const fornecedorNome =
            (
                prod.fornecedor &&
                prod.fornecedor.cadastroBase &&
                prod.fornecedor.cadastroBase.nome
            )
                ? prod.fornecedor.cadastroBase.nome.trim()
                : "Sem Fornecedor";


        if (!porFornecedor[fornecedorNome]) {
            porFornecedor[fornecedorNome] = [];
        }


        porFornecedor[fornecedorNome].push(prod);
    });


    const fornecedoresOrdenados =
        Object.keys(porFornecedor)
            .sort((a, b) =>
                a.localeCompare(b, "pt-BR")
            );


    corpo.innerHTML = "";

    // ======================================================
    // 🏭 MONTA CADA FORNECEDOR
    // ======================================================

    fornecedoresOrdenados.forEach(fornecedorNome => {

        const itens =
            porFornecedor[fornecedorNome];


        const blocoFornecedor =
            document.createElement("div");

        blocoFornecedor.style.marginBottom = "10px";


        // --------------------------------------------------
        // RAIZ
        // --------------------------------------------------

        const linhaFornecedor =
            document.createElement("div");

        linhaFornecedor.style.display = "flex";
        linhaFornecedor.style.alignItems = "center";
        linhaFornecedor.style.gap = "8px";
        linhaFornecedor.style.cursor = "pointer";
        linhaFornecedor.style.padding = "8px 10px";
        linhaFornecedor.style.fontWeight = "bold";
        linhaFornecedor.style.fontSize = "15px";
        linhaFornecedor.style.color = "#facc15";


        const seta =
            document.createElement("span");

        seta.textContent = "▼";
        seta.style.fontSize = "11px";


        const tituloFornecedor =
            document.createElement("span");

        tituloFornecedor.innerHTML = `
            🏭 ${fornecedorNome}

            <span style="
                color:#9eb3a4;
                font-size:11px;
                font-weight:normal;">
                (${itens.length})
            </span>
        `;


        linhaFornecedor.appendChild(seta);
        linhaFornecedor.appendChild(tituloFornecedor);


        // --------------------------------------------------
        // FILHOS
        // --------------------------------------------------

        const areaProdutos =
            document.createElement("div");

        areaProdutos.style.display = "block";
        areaProdutos.style.marginLeft = "23px";
        areaProdutos.style.paddingLeft = "15px";

        areaProdutos.style.borderLeft =
            "1px dashed rgba(250,204,21,.45)";


        linhaFornecedor.addEventListener("click", () => {

            const aberto =
                areaProdutos.style.display !== "none";

            areaProdutos.style.display =
                aberto ? "none" : "block";

            seta.textContent =
                aberto ? "▶" : "▼";
        });


        // ==================================================
        // 📦 PRODUTOS DO FORNECEDOR
        // ==================================================

        itens.forEach(prod => {

            const linhaProduto =
                document.createElement("div");

            linhaProduto.style.display = "flex";
            linhaProduto.style.alignItems = "center";
            linhaProduto.style.justifyContent =
                "space-between";

            linhaProduto.style.padding = "7px 6px";
            linhaProduto.style.margin = "3px 0";
            linhaProduto.style.borderRadius = "4px";

            linhaProduto.style.color = "#ffffff";


            // ------------------------------------------------
            // LADO ESQUERDO
            // ------------------------------------------------

            const areaNome =
                document.createElement("div");

            areaNome.style.display = "flex";
            areaNome.style.alignItems = "center";
            areaNome.style.gap = "8px";


            // Miniatura da foto

            const miniatura =
                document.createElement("div");

            miniatura.style.width = "32px";
            miniatura.style.height = "32px";
            miniatura.style.borderRadius = "50%";
            miniatura.style.overflow = "hidden";
            miniatura.style.flexShrink = "0";

            miniatura.style.background =
                "rgba(0,0,0,.35)";

            miniatura.style.display = "flex";
            miniatura.style.alignItems = "center";
            miniatura.style.justifyContent = "center";

            miniatura.innerHTML = `
                <span style="
                    font-size:14px;
                    color:#6c8575;">
                    📦
                </span>
            `;


            const localeAtivo = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
            const langAtiva = localeAtivo.startsWith("es") ? "es"
                : localeAtivo.startsWith("en") ? "en"
                    : localeAtivo.startsWith("it") ? "it" : "pt";
            const dic = (typeof DICIONARIO !== "undefined" && DICIONARIO[langAtiva]) ? DICIONARIO[langAtiva] : {};

            const textoProduto =
                document.createElement("span");

            textoProduto.innerHTML = `
			                <span style="color:#ff9800;">└─</span>

			                <strong>${prod.nome}</strong>

			                <span style="
			                    color:#9eb3a4;
			                    font-size:11px;">
			                    ${prod.codigoBarras
                    ? `[${prod.codigoBarras}]`
                    : `[${dic.arv_sem_codigo || "Sem Código"}]`}
			                </span>

			                <span style="
			                    color:#4af37a;
			                    font-size:11px;
			                    margin-left:8px;">
			                    ${dic.arv_estoque || "Estoque:"}
			                    ${prod.estoqueAtual ?? 0}
			                </span>
			            `;


            // ------------------------------------------------
            // ⚙ ENGRENAGEM
            // ------------------------------------------------

            areaNome.appendChild(miniatura);

            areaNome.appendChild(textoProduto);

            // ------------------------------------------------
            // ⚙ ENGRENAGEM
            // ------------------------------------------------
            const btnAcoes = document.createElement("button");

            btnAcoes.type = "button";
            btnAcoes.textContent = "⚙";

            btnAcoes.style.background = "transparent";
            btnAcoes.style.border = "none";
            btnAcoes.style.color = "#ffffff";
            btnAcoes.style.cursor = "pointer";
            btnAcoes.style.fontSize = "15px";
            btnAcoes.style.padding = "2px 6px";
            btnAcoes.style.marginLeft = "4px";
            btnAcoes.style.transform = "translateY(2px)";

            areaNome.appendChild(btnAcoes);
            linhaProduto.appendChild(areaNome);

            btnAcoes.addEventListener("click", e => {

                e.stopPropagation();

                if (typeof abrirPainelArvoreProduto === "function") {
                    abrirPainelArvoreProduto(
                        prod,
                        btnAcoes,
                        e
                    );
                }

            });

            areaProdutos.appendChild(linhaProduto);

            // ==================================================
            // 📷 FOTO DO PRODUTO
            // Mantém exatamente a API já existente
            // ==================================================

            fetch(
                `${API_URL}/api/midia/produto/${prod.id}`,
                {
                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            )
                .then(r =>
                    r.ok ? r.json() : null
                )
                .then(dados => {

                    if (!dados || !dados.url) return;

                    miniatura.innerHTML = "";

                    const img =
                        document.createElement("img");

                    img.src =
                        `${API_URL}${dados.url}`;

                    img.alt = prod.nome;

                    img.style.width = "100%";
                    img.style.height = "100%";
                    img.style.objectFit = "cover";

                    miniatura.appendChild(img);
                })
                .catch(() => {});
        });


        blocoFornecedor.appendChild(
            linhaFornecedor
        );

        blocoFornecedor.appendChild(
            areaProdutos
        );

        corpo.appendChild(
            blocoFornecedor
        );
    });
}



// ======================================================
// 🏷️ APV - ALTERAÇÃO DE PREÇO DE VENDA (COM TRAVA DE CUSTO)
// ======================================================
let novosPrecosApv = {};

window.abrirModalApv = function() {
    const modal = document.getElementById("modalApvPreco");
    if (!modal) return;

    novosPrecosApv = {};
    const inputDoc = document.getElementById("inputDocApv");
    const inputFiltro = document.getElementById("inputFiltroApv");

    if (inputDoc) {
        inputDoc.disabled = false;
        inputDoc.readOnly = false;
        inputDoc.value = "";
    }
    if (inputFiltro) {
        inputFiltro.disabled = false;
        inputFiltro.readOnly = false;
        inputFiltro.value = "";
    }

    modal.style.display = "flex";
    renderizarListaApv();
    if (inputDoc) inputDoc.focus();
};

window.fecharModalApv = function() {
    const modal = document.getElementById("modalApvPreco");
    if (modal) modal.style.display = "none";
};

window.registrarDigitacaoApv = function(produtoId, valorStr) {
    const val = parseFloat(valorStr);
    if (!isNaN(val) && val > 0) {
        novosPrecosApv[produtoId] = val;
    } else {
        delete novosPrecosApv[produtoId];
    }
};



window.renderizarListaApv = function() {
    const tbody = document.getElementById("tbodyApvProdutos");
    if (!tbody) return;

    const termo = (document.getElementById("inputFiltroApv")?.value || "").trim().toLowerCase();
    const produtos = Array.isArray(listaProdutosGeral) ? listaProdutosGeral : [];

    const filtrados = produtos.filter(p => {
        const nome = (p.nome || "").toLowerCase();
        const barras = (p.codigoBarras || "").toLowerCase();
        return !termo || nome.includes(termo) || barras.includes(termo);
    });

    tbody.innerHTML = "";

    const localeAtivo = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    const langAtiva = localeAtivo.startsWith("es") ? "es"
        : localeAtivo.startsWith("en") ? "en"
            : localeAtivo.startsWith("it") ? "it" : "pt";
    const dic = (typeof DICIONARIO !== "undefined" && DICIONARIO[langAtiva]) ? DICIONARIO[langAtiva] : {};

    if (filtrados.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:20px; color:#9eb3a4;">${dic.apv_vazio || "Nenhum produto encontrado."}</td></tr>`;
        return;
    }

    filtrados.forEach(p => {
        const custo = Number(p.precoCusto || 0);
        const vendaAtual = Number(p.precoVenda || 0);
        const custoFmt = (typeof formatarMoedaSistema === "function") ? formatarMoedaSistema(custo) : `R$ ${custo.toFixed(2)}`;
        const vendaFmt = (typeof formatarMoedaSistema === "function") ? formatarMoedaSistema(vendaAtual) : `R$ ${vendaAtual.toFixed(2)}`;
        const valorDigitado = novosPrecosApv[p.id] !== undefined ? novosPrecosApv[p.id] : "";

		const tr = document.createElement("tr");
		        tr.style.borderBottom = "1px solid #22382a";
		        tr.innerHTML = `
		            <td style="padding: 10px 8px;">
		                <strong>${p.nome}</strong>
		                <div style="font-size: 12px; color: #9eb3a4; margin-top: 3px;">
		                    ${dic.apv_cod || "Cód:"} ${p.codigoBarras || "S/N"} &nbsp;|&nbsp;
		                    <span style="color: #38bdf8; font-size: 13.5px; font-weight: bold;">📦 ${dic.arv_estoque || "Estoque:"} ${p.estoqueAtual} Un.</span>
		                </div>
		            </td>
		            <td style="padding: 10px 8px; text-align: center; color: #ffaa66;">${custoFmt}</td>
		            <td style="padding: 10px 8px; text-align: center; color: #4af37a; font-weight: bold;">${vendaFmt}</td>
		            <td style="padding: 10px 8px; text-align: center;">
		                <input type="number" step="0.01" min="0.01"
		                    value="${valorDigitado}"
		                    placeholder="0,00"
		                    oninput="registrarDigitacaoApv(${p.id}, this.value)"
		                    style="width: 120px; padding: 6px 8px; border-radius: 5px; border: 1px solid #f59e0b; background: #0c140f; color: #facc15; font-weight: bold; text-align: right;">
		            </td>
		        `;
       tbody.appendChild(tr);
    });
};
	
  window.processarApvPrecos = async function() {
  
	      const inputDoc = document.getElementById("inputDocApv");
        const docDiretoria = (inputDoc?.value || "").trim().toUpperCase();

        // 1. Validação obrigatória do número da APV
        if (!docDiretoria) {
            alert("⚠️ Atenção: Informe o Número da APV / Autorização antes de processar.");
            if (inputDoc) inputDoc.focus();
            return;
        }

        // 2. Verifica se algum preço foi digitado
        const idsAlterados = Object.keys(novosPrecosApv).map(Number);
        if (idsAlterados.length === 0) {
            alert("Informe pelo menos um Novo Preço de Venda antes de processar o APV.");
            return;
        }

        // 3. Trava de segurança: Novo preço não pode ser menor que o custo
        for (const id of idsAlterados) {
            const prod = listaProdutosGeral.find(p => Number(p.id) === id);
            if (prod && novosPrecosApv[id] < Number(prod.precoCusto || 0)) {
                alert(`❌ Bloqueado: O novo preço de "${prod.nome}" (R$ ${novosPrecosApv[id].toFixed(2)}) não pode ser menor que o Custo (R$ ${Number(prod.precoCusto).toFixed(2)}).`);
                return;
            }
        }

        if (!confirm(`Confirma o processamento da APV [ ${docDiretoria} ] para ${idsAlterados.length} produto(s)?`)) {
            return;
        }

        const btn = document.getElementById("btnProcessarApv");
        if (btn) {
            btn.disabled = true;
            btn.textContent = "⏳ Processando APV...";
        }

        let sucessos = 0;

        try {
            for (const id of idsAlterados) {
                const prod = listaProdutosGeral.find(p => Number(p.id) === id);
                if (!prod) continue;

                const dtoAtualizado = {
                    nome: prod.nome,
                    codigoBarras: prod.codigoBarras || null,
                    aGranel: Boolean(prod.aGranel),
                    precoCusto: prod.precoCusto,
                    precoVenda: novosPrecosApv[id],
                    documentoApv: docDiretoria,
                    dataValidade: prod.dataValidade || null,
                    qteEntrada: prod.qteEntrada,
                    estoqueAtual: prod.estoqueAtual,
                    fornecedor: prod.fornecedor ? { id: prod.fornecedor.id } : null,
                    categoria: prod.categoria ? { id: prod.categoria.id } : null,
                    ...(prod.dadosFarmacia || {})
                };

                const resp = await fetch(`${API_URL}/produtos/${id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(dtoAtualizado)
                });

                if (resp.ok) {
                    sucessos++;
                }
            }

            alert(`✅ APV [ ${docDiretoria} ] processada com sucesso!\n${sucessos} produto(s) tiveram o Preço de Venda atualizado.`);
            fecharModalApv();
            await carregarProdutos();
        } catch (e) {
            console.error("Erro ao processar APV:", e);
            alert("Erro de comunicação ao processar o APV.");
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.textContent = "✅ Processar APV";
            }
        }
    };


	function posicionarVitrinePorOrigem() {
	    const origem = document.getElementById("origemCadastro").value;
	    const vitrine = document.getElementById("vitrineProduto");
	    const areaNormal = document.getElementById("areaVitrineNormal");
	    const areaArtesanal = document.getElementById("areaVitrineArtesanal");

	    if (origem === "ARTESANAL") {
	        areaArtesanal.appendChild(vitrine);
	    } else {
	        areaNormal.appendChild(vitrine);
	    }
	}
	
	function fecharVitrineProduto() {
	    document.getElementById("vitrineProduto").style.display = "none";
	}

	
	window.limparFotoVitrine = function() {
	    arquivoFotoPendente = null;
	    const img = document.getElementById("imgPreviewProduto");
	    const textoSemFoto = document.getElementById("textoSemFoto");
	    const status = document.getElementById("statusFotoProduto");

	    if (img) {
	        img.src = "";
	        img.style.display = "none";
	    }
	    if (textoSemFoto) {
	        textoSemFoto.setAttribute("data-i18n", "prod_txt_sem_foto");
	        textoSemFoto.textContent = "Selecione um produto no catálogo abaixo ou anexe uma foto";
	        if (typeof aplicarIdiomaSistema === "function") aplicarIdiomaSistema();
	        textoSemFoto.style.display = "block";
	    }
	    if (status) {
	        status.textContent = "";
	    }

	    const painelVitrine = document.getElementById("painelVitrineProduto");
	    if (painelVitrine) {
	        painelVitrine.style.display = "none";
	    }
	};

	
    

