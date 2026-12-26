// 🌍 O sistema detecta sozinho onde está rodando e define a API correta (Local vs Railway)
const API_URL = window.location.hostname 
      === "localhost" || window.location.hostname
	  === "127.0.0.1" ? "http://localhost:8080" : window.location.origin;


const token = localStorage.getItem("token");

document.addEventListener("DOMContentLoaded", carregarLixeira);

function voltarMenu() {
    window.location.href = "/menu/menu.html";
}

function limparFiltro() {
    document.getElementById("filtroInicio").value = "";
    document.getElementById("filtroFim").value = "";
    carregarLixeira();
}

async function carregarLixeira() {
    const arvore = document.getElementById("arvoreLixeira");
    const inicio = document.getElementById("filtroInicio")?.value;
    const fim = document.getElementById("filtroFim")?.value;

    try {
        let url = `${API_URL}/api/lixeira-geral`;
        if (inicio && fim) {
            url += `?inicio=${inicio}&fim=${fim}`;
        }

        const response = await fetch(url, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const lista = await response.json();
        arvore.innerHTML = "";

		const modulosConfig = [
		           { codigo: "CONTAS_RECEBER", titulo: window.t("lix_pasta_cr", "📁 CONTAS A RECEBER") },
		           { codigo: "CONTAS_PAGAR",   titulo: window.t("lix_pasta_cp", "📁 CONTAS A PAGAR") },
		           { codigo: "ENTRADA",        titulo: window.t("lix_pasta_ent", "📁 ENTRADAS DE MERCADORIA / DEVOLUÇÃO") },
		           { codigo: "SAIDA",          titulo: window.t("lix_pasta_sai", "📁 SAÍDAS / CARRINHO / DEVOLUÇÃO") }
		       ];
        modulosConfig.forEach(mod => {
            const itensDoModulo = lista.filter(item => item.modulo === mod.codigo);

            const details = document.createElement("details");
            details.className = "raiz-pasta";
            // Se filtrou por data e achou itens, já abre a pasta automaticamente
            details.open = Boolean(inicio && fim && itensDoModulo.length > 0);

			details.innerHTML = `
			              <summary class="raiz-cabecalho">
			                  <span>${mod.titulo}</span>
			                  <span class="contador-itens">(${itensDoModulo.length} ${window.t("lix_txt_itens", "Itens")})</span>
			              </summary>
			              <div class="sub-raiz-lista"></div>
			          `;

			          const subRaiz = details.querySelector(".sub-raiz-lista");

			          if (itensDoModulo.length === 0) {
			              subRaiz.innerHTML = `<div class="vazio-categoria">${window.t("lix_pasta_vazia", "Pasta vazia.")}</div>`;
			          } else {
			              itensDoModulo.forEach(item => {
			                  const divItem = document.createElement("div");
			                  divItem.className = "item-lixeira";

			                  const valorFormatado = item.valorTotal != null ? formatarMoeda(item.valorTotal) : "-";
			                  const dataFormatada = formatarDataHora(item.dataExclusao);
			                  divItem.innerHTML = `
			                      <div>
			                          <div class="item-titulo">${item.tituloResumo}</div>
			                          <div class="item-detalhes">
			                              🏢 ${item.subtituloResumo || '-'} | 
			                              <span class="item-valor">${valorFormatado}</span> | 
			                              <span class="item-data">${window.t("lix_txt_excluido_em", "Excluído em:")} ${dataFormatada}</span>
			                          </div>
			                      </div>
			                      <div class="item-acoes">
			                          <button class="btn-restaurar" onclick="restaurarItem(${item.id})">${window.t("lix_btn_restaurar", "↩ Restaurar")}</button>
			                          <button class="btn-excluir" onclick="excluirDefinitivamente(${item.id})">${window.t("lix_btn_excluir_def", "🗑 Exclui Definitivo")}</button>
			                      </div>
			                  `;
			                  subRaiz.appendChild(divItem);
			              });
			          }

            arvore.appendChild(details);
        });

    } catch (erro) {
        console.error("Erro ao carregar lixeira:", erro);
        alert("Não foi possível carregar a lixeira.");
    }
}

async function restaurarItem(id) {
    if (!confirm("Deseja restaurar este registro para o sistema?")) return;

    try {
        const response = await fetch(`${API_URL}/api/lixeira-geral/${id}/restaurar`, {
            method: "PUT",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) {
            const msg = await response.text();
            throw new Error(msg || `HTTP ${response.status}`);
        }

        alert("✅ Registro restaurado com sucesso!");
        await carregarLixeira();
    } catch (erro) {
        console.error("Erro ao restaurar:", erro);
        alert("Não foi possível restaurar: " + erro.message);
    }
}

async function excluirDefinitivamente(id) {
    if (!confirm("ATENÇÃO: Excluir permanentemente da lixeira?")) return;

    try {
        const response = await fetch(`${API_URL}/api/lixeira-geral/${id}`, {
            method: "DELETE",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) {
            const msg = await response.text();
            throw new Error(msg || `HTTP ${response.status}`);
        }

        alert("🗑 Registro excluído definitivamente.");
        await carregarLixeira();
    } catch (erro) {
        console.error("Erro ao excluir definitivamente:", erro);
        alert("Não foi possível excluir: " + erro.message);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    preencherDatasHoje();
    carregarLixeira();
})


function formatarMoeda(valor) {
    if (valor == null) return "-";
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function formatarDataHora(dataIso) {
    if (!dataIso) return "-";
    const data = new Date(dataIso);
    return data.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}



function preencherDatasHoje() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");
    const dataFormatada = `${ano}-${mes}-${dia}`;

    const campoInicio = document.getElementById("filtroInicio");
    const campoFim = document.getElementById("filtroFim");

    if (campoInicio) campoInicio.value = dataFormatada;
    if (campoFim) campoFim.value = dataFormatada;
}

function limparFiltro() {
    preencherDatasHoje();
    carregarLixeira();
}

function tCP(chave, padrao) {
    const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    let lang = "pt";
    if (locale.startsWith("es")) lang = "es";
    else if (locale.startsWith("en")) lang = "en";
    else if (locale.startsWith("it")) lang = "it";
    else if (locale.startsWith("fr")) lang = "fr";

    if (typeof window.DICIONARIO !== "undefined" && window.DICIONARIO[lang] && window.DICIONARIO[lang][chave]) {
        return window.DICIONARIO[lang][chave];
    }
    return padrao;
}



