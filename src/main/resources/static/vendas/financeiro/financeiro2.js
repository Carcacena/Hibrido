// ================================================================= -->
// /static/vendas/financeiro/financeiro.js — PARTE 2 DE 2 (APIS & DRAG)
// ================================================================= -->

window.confirmarPagamentoFinanceiro = function () {
    const forma = document.getElementById("selectPagamentoModal")?.value;
    let parcelasNegociadas = [];

    if (forma === "CREDITO") {
        const inputsDatas = document.querySelectorAll(".classe-data-parcela");
        inputsDatas.forEach(input => {
            parcelasNegociadas.push({
                numeroParcela: parseInt(input.getAttribute("data-parcela")),
                dataVencimento: input.value
            });
        });
    } else {
        const hoje = new Date();
        const dataHojeISO = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}`;

        parcelasNegociadas.push({
            numeroParcela: 1,
            dataVencimento: dataHojeISO
        });
    }

    window.dadosNegociacaoAtual = {
        carrinhoId: 1,
        codCliente: 1,
        notaFiscal: "14",
        serie: "B1",
        valorBase: valorBaseOriginalPedido,
        valorFinalCorrigido: parseFloat(document.getElementById("totalModalDisplay").textContent.replace("R$", "").replace(/\./g, "").replace(",", ".")),
        formaPagamento: forma,
        inpcAnualAplicado: forma === "CREDITO" ? parseFloat(document.getElementById("inputInpcAnual")?.value) : 0,
        totalParcelas: forma === "CREDITO" ? parseInt(document.getElementById("selectParcelas")?.value) : 1,
        cartaoBandeira: (forma === "CREDITO" || forma === "DEBITO") ? document.getElementById("selectBandeira")?.value : null,
        cartaoAutorizacao: (forma === "CREDITO" || forma === "DEBITO") ? document.getElementById("inputAutorizacao")?.value : null,
        cartaoNsu: (forma === "CREDITO" || forma === "DEBITO") ? document.getElementById("inputNsu")?.value : null,
        parcelas: parcelasNegociadas
    };

    const modal = document.getElementById("modalFecharPedido");
    if (modal) {
        modal.style.setProperty("display", "none", "important");
        modal.classList.remove("show");
    }

    console.log("Mesa de negociação temporária recolhida e salva na memória do balcão:", window.dadosNegociacaoAtual);
};

window.executarFaturamentoDefinitivoBalcao = function () {
    if (window.dadosNegociacaoAtual.valorFinalCorrigido === 0) {
        window.dadosNegociacaoAtual.valorBase = valorBaseOriginalPedido;
        window.dadosNegociacaoAtual.valorFinalCorrigido = valorBaseOriginalPedido;
        window.dadosNegociacaoAtual.parcelas = [{ numeroParcela: 1, dataVencimento: "2026-09-28" }];
    }

    fetch('/api/financeiro/faturar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(window.dadosNegociacaoAtual)
    })
    .then(response => {
        if (response.ok) {
            alert(tFin("fin_alert_sucesso", "✅ Faturamento Concluído com Sucesso!\nMesa de negociação salva no Contas a Receber."));
            location.reload();
        } else {
            alert(tFin("fin_alert_erro", "❌ Erro ao enviar os dados de faturamento para o servidor."));
        }
    })
    .catch(error => console.error("Erro na persistência:", error));
};

document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("modalFecharPedidoHeader");
    const modalDialog = document.querySelector("#modalFecharPedido .modal-dialog");
    const modal = document.getElementById("modalFecharPedido");
    const containerFechamento = document.getElementById("container-fechamento-pedido");

    const btnFaturarBalcao = document.getElementById("btnConfirmarFaturamentoBalcao") || document.querySelector("button[onclick*='Confirmar Faturamento']");
    if (btnFaturarBalcao) {
        btnFaturarBalcao.onclick = window.executarFaturamentoDefinitivoBalcao;
    }

    if (containerFechamento) {
        containerFechamento.addEventListener("change", function(e) {
            if (e.target && (e.target.id === "inputDataPrimeiroVencimento" || e.target.id === "selectParcelas")) {
                const tabelaBody = document.getElementById("tabelaParcelasDinamica");
                if (tabelaBody) tabelaBody.innerHTML = ""; 
            }
            window.processarFluxoNegociacaoBalcao();
        });
        containerFechamento.addEventListener("input", window.processarFluxoNegociacaoBalcao);
    }

    if (!header || !modalDialog || !modal) return;

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.addEventListener("mousedown", function (e) {
        if (e.target.closest("button")) return;

        isDragging = true;
        modal.style.position = "fixed";
        modalDialog.style.margin = "0";

        const rect = modalDialog.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    });

    function onMouseMove(e) {
        if (!isDragging) return;

        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;

        modalDialog.style.position = "absolute";
        modalDialog.style.left = x + "px";
        modalDialog.style.top = y + "px";
        modalDialog.style.transform = "none";
    }

    function onMouseUp() {
        isDragging = false;
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
    }
});

window.alternarFinanceiro = function() {
    const modal = document.getElementById('modalFecharPedido');
    const btn = document.getElementById('btnMinMaxFinanceiro');
    const corpo = modal ? modal.querySelector('.modal-body') : null;

    if (!corpo || !btn) return;

    const estaMinimizado = corpo.style.display === 'none';

    if (estaMinimizado) {
        corpo.style.display = 'block';
        btn.textContent = '➖';
        btn.title = tFin('fin_title_minimizar', 'Minimizar');
    } else {
        corpo.style.display = 'none';
        btn.textContent = '➕';
        btn.title = tFin('fin_title_maximizar', 'Maximizar');
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("modalFecharPedidoHeader");
    const modalDialog = document.querySelector("#modalFecharPedido .modal-dialog");
    const modal = document.getElementById("modalFecharPedido");
    const containerFechamento = document.getElementById("container-fechamento-pedido");

    const btnFaturarBalcao = document.getElementById("btnConfirmarFaturamentoBalcao") || document.querySelector("button[onclick*='Confirmar Faturamento']");
    if (btnFaturarBalcao) {
        btnFaturarBalcao.onclick = window.executarFaturamentoDefinitivoBalcao;
    }

    if (containerFechamento) {
        containerFechamento.addEventListener("change", function(e) {
            if (e.target && (e.target.id === "inputDataPrimeiroVencimento" || e.target.id === "selectParcelas")) {
                const tabelaBody = document.getElementById("tabelaParcelasDinamica");
                if (tabelaBody) tabelaBody.innerHTML = ""; 
            }
            window.processarFluxoNegociacaoBalcao();
        });
        containerFechamento.addEventListener("input", window.processarFluxoNegociacaoBalcao);
    }

    if (!header || !modalDialog || !modal) return;

    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.addEventListener("mousedown", function (e) {
        if (e.target.closest("button")) return;

        isDragging = true;
        modal.style.position = "fixed";
        modalDialog.style.margin = "0";

        const rect = modalDialog.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    });

    function onMouseMove(e) {
        if (!isDragging) return;

        let x = e.clientX - offsetX;
        let y = e.clientY - offsetY;

        modalDialog.style.position = "absolute";
        modalDialog.style.left = x + "px";
        modalDialog.style.top = y + "px";
        modalDialog.style.transform = "none";
    }

    function onMouseUp() {
        isDragging = false;
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
    }
});

window.alternarFinanceiro = function() {
    const modal = document.getElementById('modalFecharPedido');
    const btn = document.getElementById('btnMinMaxFinanceiro');
    const corpo = modal ? modal.querySelector('.modal-body') : null;

    if (!corpo || !btn) return;

    const estaMinimizado = corpo.style.display === 'none';

    if (estaMinimizado) {
        corpo.style.display = 'block';
        btn.textContent = '➖';
        btn.title = tFin('fin_title_minimizar', 'Minimizar');
    } else {
        corpo.style.display = 'none';
        btn.textContent = '➕';
        btn.title = tFin('fin_title_maximizar', 'Maximizar');
    }
};














