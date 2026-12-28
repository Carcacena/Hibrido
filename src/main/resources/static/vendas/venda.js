// =========================================================================
// CONTROLE DE AUTENTICAÇÃO JWT (Sem conflitar com outros módulos)
// =========================================================================
window.API_URL = window.API_URL || (
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : window.location.origin
);

// Auxiliar seguro de tradução dinâmica para o módulo de Vendas
function tVnd(chave, padrao) {
    const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    let lang = "pt";
    if (locale.startsWith("es")) lang = "es";
    else if (locale.startsWith("en")) lang = "en";
    else if (locale.startsWith("it")) lang = "it";

    if (typeof window.DICIONARIO !== "undefined" && window.DICIONARIO[lang] && window.DICIONARIO[lang][chave]) {
        return window.DICIONARIO[lang][chave];
    }
    return padrao;
}



const dadosLoginString = localStorage.getItem("token");
window.token = window.token || null;

if (!window.token && dadosLoginString) {
    try {
        const dadosLogin = JSON.parse(dadosLoginString);
        window.token = dadosLogin.token || dadosLoginString;
    } catch (e) {
        window.token = dadosLoginString;
    }
}

if (!window.token) {
    window.location.href = "/login/login.html";
}

window.ufOrigemSistemaInstalado = null;
window.proximaNotaFiscalPrevista = null;

// Captura o modo vindo da URL: '?modo=categoria', '?modo=produto', etc.
const urlParams = new URLSearchParams(window.location.search);
const modoUrl = urlParams.get('modo');
let modoVisualizacaoArvore = modoUrl || 'produto';

async function carregarProdutosPDV() {
    try {
        const response = await fetch(`${API_URL}/produtos`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });
		if (response.ok) {
		           const todosProdutos = await response.json();
		           listaProdutosGlobal = todosProdutos.filter(p => Number(p.estoqueAtual || 0) > 0);
            // 🎛️ DIRECIONAMENTO INTELIGENTE DE BOTÃO
            if (modoVisualizacaoArvore === "categoria") {
                // Se o operador clicou no botão por categoria, monta as pastas colapsáveis
                montarArvoreVendasPorCategoriaColapsavel();
            } else {
                // Se for o botão clássico, monta a lista direta corrida de A a Z
                montarArvoreVendasCentro();
            }
        }
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
    }
}
// =========================================================================
// MEMÓRIA COMPARTILHADA DO SISTEMA
// =========================================================================
let listaProdutosGlobal = [];
let produtoSelecionadoId = null;
let precoPraticadoVenda = 0;
let totalAcumuladoCupom = 0;

// Array para acumular os materiais na lateral esquerda da árvore flutuante
let loteTemporarioProdutos = [];

// =========================================================================
// MÓDULO DO MODAL FLUTUANTE DA ÁRVORE (Gatilhos de Janela)
// =========================================================================
function abrirModalProdutos() {
    const modalOverlay = document.getElementById('modal-arvore-produtos');
    if (modalOverlay) {
        modalOverlay.style.display = 'flex'; // Exibe a cortina e centraliza a árvore

        // Foca automaticamente no campo de busca interno se houver
        const buscaModal = document.getElementById('busca-interna-modal');
        if (buscaModal) buscaModal.focus();
    }
}

function fecharModalArvoreProdutos() {
    const modalOverlay = document.getElementById('modal-arvore-produtos');
    if (modalOverlay) {
        modalOverlay.style.display = 'none'; // Esconde a árvore e volta pro balcão
    }
}

// =========================================================================
// GESTÃO DO LOTE TEMPORÁRIO INTERNO DO MODAL
// =========================================================================

// 1. Adiciona o produto na conferência lateral da árvore
function adicionarAoLoteTemporario(id, nome, preco) {
    const itemExistente = loteTemporarioProdutos.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.qtd += 1;
    } else {
        loteTemporarioProdutos.push({ id: id, nome: nome, preco: preco, qtd: 1 });
    }

    renderizarLoteTemporarioInterface();
}

// 2. Atualiza a mini listagem direita de conferência do modal
function renderizarLoteTemporarioInterface() {
    const container = document.getElementById('lista-lote-temporario');
    if (!container) return;

  	
	
	if (loteTemporarioProdutos.length === 0) {
	        container.innerHTML = `<div class="mensagem-vazia" style="padding: 20px 0; font-size: 13px;">${tVnd("vnd_nenhum_item_lote", "Nenhum item selecionado.")}</div>`;
	        return;
	    }

    let html = `<ul style="list-style: none; padding: 0; margin: 0; color: white; font-size: 13px;">`;
    loteTemporarioProdutos.forEach(item => {
        html += `
            <li class="d-flex justify-content-between align-items-center mb-2" style="background: rgba(255,255,255,0.05); padding: 8px; border-radius: 4px;">
                <span>📦 <strong>${item.qtd}x</strong> ${item.nome}</span>
                <span style="color: #5eff5e; font-weight: bold;">R$ ${(item.preco * item.qtd).toFixed(2)}</span>
            </li>
        `;
    });
    html += `</ul>`;
    container.innerHTML = html;
}

// 3. O Botão CONFIRMA descarrega o lote no cupom definitivo lá atrás
document.addEventListener('click', function(e) {
   	
		if (e.target && e.target.id === 'btn-confirma-lote-modal') {
		        if (loteTemporarioProdutos.length === 0) {
		            alert(tVnd("vnd_alert_escolha_produto", "Escolha ao menos um produto antes de confirmar!"));
		            return;
		        }	
		

        // Envia os itens selecionados em lote para o seu 'modulo-cupom.js'
        loteTemporarioProdutos.forEach(item => {
            if (typeof adicionarProdutoAoCupomReal === "function") {
                adicionarProdutoAoCupomReal(item.id, item.nome, item.preco, item.qtd);
            }
        });

        // Reseta o lote para a próxima abertura
        loteTemporarioProdutos = [];
        renderizarLoteTemporarioInterface();

        // Recolhe o modal
        fecharModalArvoreProdutos();
    }
});

// =========================================================================
// CONFIGURAÇÃO DOS ATALHOS DE TECLADO
// =========================================================================
function configurarAtalhosTeclado() {
    document.removeEventListener("keydown", lidarComAtalhos);
    document.addEventListener("keydown", lidarComAtalhos);
}

function lidarComAtalhos(e) {
    if (e.key === "F2") {
        e.preventDefault();
        abrirModalProdutos(); // Abre a árvore por atalho físico do teclado
    }
    if (e.key === "F10") {
        e.preventDefault();
        if (typeof abrirPainelFechamento === "function") abrirPainelFechamento();
    }
}





// =========================================================================
// 🔄 FUNÇÃO FISCAL: Busca a Origem no Banco e projeta a Próxima NF-e no Painel
// =========================================================================
async function carregarProximaNotaNoPainel() {
    if (!token) return;

    try {
        console.log("🔍 [venda.js] Consultando sequência na Origem do Sistema...");

        const response = await fetch(`${API_URL}/api/origemsistema`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (response.ok) {
            const listaOrigens = await response.json();
            console.log("📊 [Auditoria] O Java devolveu estas Origens:", listaOrigens);

            // ⚡ XEQUE-MATE NA PIRRAÇA: Aceita qualquer variação que o Java ou o MySQL mandarem (true, "S", 1 ou "1")
            const matrizAtiva = listaOrigens.find(o =>
                o.origemSistema === true ||
                o.origem_sistema === true ||
                o.origemSistema === 1 ||
                o.origem_sistema === 1 ||
                o.origemSistema === "1" ||
                o.origem_sistema === "1" ||
                o.origemSistemaTela === "S"
            );

            if (matrizAtiva) {
                const valorNotaFiscal = matrizAtiva.notafiscal || matrizAtiva.nota_fiscal || "";
                const valorSerie = matrizAtiva.serie || matrizAtiva.serieNotaFiscal || matrizAtiva.serie_nota_fiscal || "B1";
                const valorUf = matrizAtiva.uf || "PR";

                // Sincroniza UF e Série globais para toda a Mesa de Negociação e Contas a Receber
                window.ufOrigemSistemaInstalado = valorUf;
                window.serieFiscalAtual = valorSerie;

                // Injeta a Série na caixa verde 'SÉRIE' do cabeçalho
                const displaySerie = document.getElementById("displaySerie");
                if (displaySerie) {
                    displaySerie.textContent = valorSerie;
                }

                if (valorNotaFiscal) {
                    const ultimaNotaGravada = parseInt(valorNotaFiscal.toString().replace(/\D/g, "")) || 0;
                    const proximaNotaFiscal = ultimaNotaGravada + 1;

                    console.log(`📄 [Sucesso] Última Nota: ${ultimaNotaGravada} | Próxima NF-e: ${proximaNotaFiscal} | Série: ${valorSerie}`);

                    const painelDisplay = document.getElementById("displayProximaNotaFiscal");
                    if (painelDisplay) {
                        painelDisplay.textContent = proximaNotaFiscal;
                    }

                    window.proximaNotaFiscalPrevista = proximaNotaFiscal;
                } else {
                    console.warn("⚠️ Matriz ativa localizada, mas o campo 'notafiscal' veio vazio.");
                }
            } else {
                console.warn("❌ Nenhuma matriz operacional ativa foi identificada no filtro do JavaScript.");
            }
        }
    } catch (error) {
        console.error("⚠️ Falha ao projetar numeração fiscal no cabeçalho:", error);
    }
}

// =========================================================================
// ORQUESTRADOR DE INICIALIZAÇÃO DA MESA DE NEGOCIAÇÃO
// =========================================================================
function inicializarLogicaVenda() {
    configurarAtalhosTeclado();

    if (typeof carregarProdutosPDV === "function") {
        carregarProdutosPDV();
    }

    // Alimenta a caixa verde 'PRÓX NF' em tempo de execução
    carregarProximaNotaNoPainel();
}

// ⚡ DISPARADOR AUTOMÁTICO DO SCRIPT: Executa ao carregar o DOM da página
document.addEventListener("DOMContentLoaded", () => {
    inicializarLogicaVenda();

    // Alimenta a caixa verde 'PRÓX NF' em tempo de execução
    carregarProximaNotaNoPainel();
});

// Resguarda compatibilidade caso alguma rotina antiga chame a função esvaziada
function adicionarItemNaLista() {
    console.log("Faturamento direto desativado. Utilizando fluxo em árvore.");
}

window.abrirFotoProdutoPDV = async function(prod) {
    if (!prod || !prod.id) return;

    let modal = document.getElementById("modalFotoProdutoPDV");
    if (!modal) {
        modal = document.createElement("div");
        modal.id = "modalFotoProdutoPDV";
        modal.style.cssText = "position: fixed; inset: 0; background: rgba(0,0,0,0.75); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 15px;";
        modal.innerHTML = `
		   <span id="msgSemFotoPDV" style="color: #bdc3c7; font-size: 14px; padding: 15px;">${tVnd("vnd_carregando_img", "Carregando imagem...")}</span>	
            <div style="background: #1e293b; border: 2px solid #3498db; border-radius: 10px; padding: 16px; max-width: 420px; width: 100%; text-align: center; box-shadow: 0 15px 40px rgba(0,0,0,0.8); color: white;">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.15); padding-bottom: 8px; margin-bottom: 12px;">
                    <strong id="tituloFotoPDV" style="color: #4af37a; font-size: 14px;"></strong>
                    <button type="button" onclick="document.getElementById('modalFotoProdutoPDV').style.display='none'"
                        style="background: #c0392b; color: white; border: none; border-radius: 4px; width: 28px; height: 26px; font-weight: bold; cursor: pointer;">✖</button>
                </div>
                <div style="height: 260px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.35); border-radius: 8px; overflow: hidden;">
                    <img id="imgFotoPDV" src="" alt="Foto do Produto" style="max-width: 100%; max-height: 100%; object-fit: contain; display: none;">
                    <span id="msgSemFotoPDV" style="color: #bdc3c7; font-size: 14px; padding: 15px;">Carregando imagem...</span>
                </div>
            </div>
        `;
        modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
        document.body.appendChild(modal);
    }

    const titulo = document.getElementById("tituloFotoPDV");
    const img = document.getElementById("imgFotoPDV");
    const msg = document.getElementById("msgSemFotoPDV");
    const codigoExibicao = prod.codigoBarras || prod.id;

	// E nos textos dinâmicos da busca da foto:
	    titulo.textContent = `📷 ${prod.nome.toUpperCase()} (${tVnd("apv_cod", "Cód:")} ${codigoExibicao})`;
	    img.style.display = "none";
	    img.src = "";
	    msg.style.display = "block";
	    msg.textContent = tVnd("vnd_buscando_foto", "Buscando foto no catálogo...");
	    modal.style.display = "flex";

	    try {
	        const token = localStorage.getItem("token");
	        const baseApi = window.API_URL || window.location.origin;
	        const resp = await fetch(`${baseApi}/api/midia/produto/${prod.id}`, {
	            headers: token ? { "Authorization": `Bearer ${token}` } : {}
	        });

	        if (!resp.ok) {
	            msg.textContent = tVnd("vnd_sem_foto", "Este produto ainda não possui foto cadastrada.");
	            return;
	        }

	        const dados = await resp.json();
	        if (dados && dados.url) {
	            img.src = `${baseApi}${dados.url}`;
	            img.style.display = "block";
	            msg.style.display = "none";
	        } else {
	            msg.textContent = tVnd("vnd_sem_foto", "Este produto ainda não possui foto cadastrada.");
	        }
	    } catch (e) {
	        msg.textContent = tVnd("vnd_erro_foto", "Não foi possível carregar a foto deste produto.");
	    }
};



