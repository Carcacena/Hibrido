// 🔍 FUNÇÃO: Filtra os cupons gerados batendo no nosso RelatorioController unificado
async function filtrarVendasPorPeriodo() {
// 🖨️ FUNÇÃO: Dispara o download da DANFE azul corporativa pelo passaporte universal
function imprimirDanfeSaida() {

    const idVenda = document.getElementById('selectVendaDinamica').value;

    if (!idVenda) {
        alert("⚠️ Por favor, selecione um Pedido de Venda na lista antes de imprimir!");
        return;
    }

    // Consome o endpoint centralizado do RelatorioController e a função baixarPdf do utils.js
    const endpoint = `/api/relatorios/danfe-saida/${idVenda}`;
    window.baixarPdf(endpoint, `DANFE_Saida_Pedido_${idVenda}`);
}



}


