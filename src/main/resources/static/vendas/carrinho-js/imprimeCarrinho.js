

// carrinho-js/imprimeCarrinho.js
// 🖨️ Impressão da DANFE de saída do pedido selecionado

function imprimirPedidoPdfAtual() {
    const numPedido =
        document.getElementById("dropdownPedidosLocalizados").value;

    if (!numPedido) {
        const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
        let lang = "pt";
        if (locale.startsWith("es")) lang = "es";
        else if (locale.startsWith("en")) lang = "en";
        else if (locale.startsWith("it")) lang = "it";

        const msg = (window.DICIONARIO && window.DICIONARIO[lang] && window.DICIONARIO[lang].imp_alert_selecione_pedido)
            ? window.DICIONARIO[lang].imp_alert_selecione_pedido
            : "Por favor, selecione um pedido antes de imprimir!";

        alert(msg);
        return;
    }

    console.log(
        `🖨️ Gerando DANFE de saída do pedido: ${numPedido}`
    );

    baixarPdf(
        `/api/relatorios/danfe-saida/${encodeURIComponent(numPedido)}`,
        `DANFE_Saida_${numPedido}`
    );
}

window.imprimirPedidoPdfAtual = imprimirPedidoPdfAtual;