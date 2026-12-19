// ================================================================= -->
// /static/vendas/Financeiro/financeiro.js — PARTE 1 DE 2 (CRAVADO F10)
// ================================================================= -->

let valorBaseOriginalPedido = 0;

// Objeto de memória global que guarda as taxas negociadas até o clique no F10
window.dadosNegociacaoAtual = {
    formaPagamento: "CREDITO",
    valorBase: 0,
    valorFinalCorrigido: 0,
    totalParcelas: 1,
    parcelas: [],
    inpcAplicado: 0,
    cartaoBandeira: null,
    cartaoAutorizacao: null,
    cartaoNsu: null
};

window.abrirFormaPagamento = function () {
    try {
        // 1. CAPTURA DO VISOR VERDE DO BALCÃO / TOTAL DA NOTA
        let elementoTotalBalcao = document.querySelector("div[style*='background: rgb(0, 128, 0)'] strong") || 
                                document.querySelector("strong[style*='color: rgb(94, 255, 94)']") ||
                                document.getElementById("totalGeralPedidoDisplay") ||
                                document.querySelector(".col-8 strong") ||
                                document.getElementById("totalNotaFiscal") ||
                                document.getElementById("valorTotalNota");
        
        let txtTotal = elementoTotalBalcao ? (elementoTotalBalcao.textContent || elementoTotalBalcao.value) : "0";
        
        // Remove símbolos, espaços e pontos de milhar de forma segura
        let textoLimpo = txtTotal.replace("R$", "").replace(/\s/g, "");
        if (textoLimpo.includes(".") && textoLimpo.includes(",")) {
            textoLimpo = textoLimpo.replace(/\./g, "").replace(",", ".");
        } else {
            textoLimpo = textoLimpo.replace(",", ".");
        }
        
        valorBaseOriginalPedido = parseFloat(textoLimpo) || 0;
    } catch (err) {
        console.warn("Aviso na busca de preço:", err);
        valorBaseOriginalPedido = 0;
    }

    // Alinha o calendário inicial master para a DATA ATUAL DO SISTEMA (YYYY-MM-DD)
    const inputMaster = document.getElementById("inputDataPrimeiroVencimento");
    if (inputMaster && !inputMaster.value) {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, '0');
        const dia = String(hoje.getDate()).padStart(2, '0');
        inputMaster.value = `${ano}-${mes}-${dia}`;
    }

    // FORÇA O GATILHO DE REBUILD ANTES DO DISPLAY DO MODAL
    const selectPagamento = document.getElementById("selectPagamentoModal");
    if (selectPagamento) {
        selectPagamento.value = "CREDITO";
    }

    const modalFinanceiro = document.getElementById("modalFecharPedido");
	if (modalFinanceiro) {
	        modalFinanceiro.classList.add("show");
	        modalFinanceiro.style.setProperty("display", "block", "important");
	        modalFinanceiro.style.background = "transparent";
      
        const tabelaBody = document.getElementById("tabelaParcelasDinamica");
        if (tabelaBody) tabelaBody.innerHTML = "";
        
        setTimeout(function() {
            window.processarFluxoNegociacaoBalcao();
        }, 50);
    }
};

window.processarFluxoNegociacaoBalcao = function () {
    const selectPagamento = document.getElementById("selectPagamentoModal");
    const zonaCartao = document.getElementById("blocoCartaoFaturamento");
    const inputValorFinal = document.getElementById("totalModalDisplay");
    const tabelaBody = document.getElementById("tabelaParcelasDinamica");
    const labelParcelamento = document.getElementById("txtParcelamentoDisplay");

    if (!selectPagamento || !zonaCartao || !inputValorFinal) return;

    const formaPagamento = selectPagamento.value;

    const containerParcelas = document.getElementById("containerSelectParcelas");
    const containerInpc = document.getElementById("containerInputInpc");
    const containerDataMaster = document.getElementById("containerDataVencimentoMaster");
    const containerTabela = document.getElementById("containerTabelaDinamica");

    // Limpa estados ocultando o bloco de forma prioritária contra o cache
    zonaCartao.style.setProperty('display', 'none', 'important');
    zonaCartao.classList.add("secao-oculta");
	
	// Se o valor base veio direto no visor pelo entradaProduto.js, captura ele aqui:
	    if (!valorBaseOriginalPedido || valorBaseOriginalPedido === 0) {
	        let txtVisor = inputValorFinal.textContent.replace("R$", "").replace(/\s/g, "");
	        if (txtVisor.includes(".") && txtVisor.includes(",")) {
	            txtVisor = txtVisor.replace(/\./g, "").replace(",", ".");
	        } else {
	            txtVisor = txtVisor.replace(",", ".");
	        }
	        valorBaseOriginalPedido = parseFloat(txtVisor) || 0;
	    }
	
	
    if (containerTabela) containerTabela.classList.add("secao-oculta");
    if (labelParcelamento) labelParcelamento.textContent = "";

    // 🧮 Deduz o desconto de balcão (chorinho) antes do cálculo das parcelas
    let valorComDesconto = valorBaseOriginalPedido - (window.descontoManualMesa || 0.00);
    if (valorComDesconto < 0) valorComDesconto = 0;

    if (formaPagamento === "CREDITO") {
        zonaCartao.style.setProperty('display', 'block', 'important');
        zonaCartao.classList.remove("secao-oculta");
        
        if (containerParcelas) containerParcelas.style.setProperty('display', 'block', 'important');
        if (containerInpc) containerInpc.style.setProperty('display', 'block', 'important');
        if (containerDataMaster) containerDataMaster.style.setProperty('display', 'block', 'important');
        if (containerTabela) {
            containerTabela.style.setProperty('display', 'block', 'important');
            containerTabela.classList.remove("secao-oculta");
        }

        // --- MOTOR DE CÁLCULO FINANCEIRO (INPC CONTRA DÍZIMAS) ---
        const inpcAnual = parseFloat(document.getElementById("inputInpcAnual")?.value);
        const inpcAnualLimpo = isNaN(inpcAnual) ? 0.00 : inpcAnual; // Aceita juros 0 do balcão
        
        const parcelas = parseInt(document.getElementById("selectParcelas")?.value) || 2;

        const taxaMensalPercentual = inpcAnualLimpo / 12;
        const fatorJuros = 1 + (taxaMensalPercentual / 100); 

		const valorParcelaBase = valorComDesconto / parcelas;
		        
		        // 1. Aplica o fator de juros sobre a parcela base
		        let valorParcelaCorrigida = valorParcelaBase * fatorJuros;
		        
		        // 2. Trava a parcela individual em duas casas decimais comerciais (Bloqueia dízimas)
		        valorParcelaCorrigida = Math.round(valorParcelaCorrigida * 100) / 100;

		        // 3. Calcula o montante total multiplicando as parcelas já arredondadas (Evita erro de soma)
		        const valorTotalFinalCorrigido = valorParcelaCorrigida * parcelas;

		        // 4. Injeta os resultados finais calibrados nos visores da interface do modal
				// --- DENTRO DO IF (formaPagamento === "CREDITO") ---
				       inputValorFinal.textContent = `R$ ${valorTotalFinalCorrigido.toFixed(2).replace(".", ",")}`;
				       if (labelParcelamento) {
				           const txtDe = tFin("fin_txt_parcela_de", "de");
				           let legenda = `${parcelas}x ${txtDe} R$ ${valorParcelaCorrigida.toFixed(2).replace(".", ",")}`;
				           if (window.descontoManualMesa > 0) {
				               const txtDesc = tFin("fin_txt_desconto_de", "Desconto de");
				               legenda += ` (${txtDesc} R$ ${window.descontoManualMesa.toFixed(2).replace(".", ",")})`;
				           }
				           labelParcelamento.textContent = legenda;
				       }
		// --- GERADOR DE CALENDÁRIOS INDIVIDUAIS LIVRES ---
		// --- 🌟 A ENGRENAGEM: DISPARA CONTAGEM +30 DIAS EM CASCATA ---

		tabelaBody.innerHTML = "";

		const inputDataInicial =
		    document.getElementById("inputDataPrimeiroVencimento").value;

		let partesData = inputDataInicial.split("-");
		let anoBase = parseInt(partesData[0]);
		let mesBase = parseInt(partesData[1]) - 1;
		let diaBase = parseInt(partesData[2]);

		for (let i = 1; i <= parcelas; i++) {

		    // Cria uma nova data para cada parcela
		    let dataBase =
		        new Date(anoBase, mesBase, diaBase, 12, 0, 0);

		
		    dataBase.setDate(
		        dataBase.getDate() + ((i - 1) * 30)
		    );

		    let ano = dataBase.getFullYear();

		    let mes = String(
		        dataBase.getMonth() + 1
		    ).padStart(2, "0");

		    let dia = String(
		        dataBase.getDate()
		    ).padStart(2, "0");

		    let dataFormatadaBanco =
		        `${ano}-${mes}-${dia}`;

		    let tr = document.createElement("tr");

		    tr.innerHTML = `
		        <td
		            style="
		                vertical-align: middle;
		                font-weight: bold;
		                color: #ff9800;
		            ">
		            ${i}ª
		        </td>

		        <td>
		            <input
		                type="date"
		                class="form-control ia-input-sm classe-data-parcela"
		                data-parcela="${i}"
		                value="${dataFormatadaBanco}"
		                style="
		                    height: 34px;
		                    padding: 2px 5px;
		                    font-size: 13px;
		                    width: 145px;
		                    background: #1e3a4e !important;
		                    color: #ff9800 !important;
		                    font-weight: 800;
		                    text-align: center;
		                    border: 1px solid #ff9800;
		                ">
		        </td>

		        <td
		            style="
		                vertical-align: middle;
		                font-family: monospace;
		                color: #5eff5e;
		                font-weight: bold;
		                text-align: right;
		                padding-right: 5px;
		                font-size: 13px;
		            ">
		            R$ ${valorParcelaCorrigida.toFixed(2).replace(".", ",")}
		        </td>
		    `;

		    tabelaBody.appendChild(tr);
		}
 
		 // --- NOS BLOCOS DEBITO, PIX E OUTROS ---
		    } else if (formaPagamento === "DEBITO") {
		        zonaCartao.style.setProperty('display', 'block', 'important');
		        zonaCartao.classList.remove("secao-oculta");
		        if (containerParcelas) containerParcelas.style.setProperty('display', 'none', 'important');
		        if (containerInpc) containerInpc.style.setProperty('display', 'none', 'important');
		        if (containerDataMaster) containerDataMaster.style.setProperty('display', 'none', 'important');

		        if (tabelaBody) tabelaBody.innerHTML = "";
		        inputValorFinal.textContent = `R$ ${valorComDesconto.toFixed(2).replace(".", ",")}`;
		        if (labelParcelamento) labelParcelamento.textContent = tFin("fin_legenda_debito", "Cartão de Débito à Vista");
		    } else if (formaPagamento === "PIX") {
		        if (tabelaBody) tabelaBody.innerHTML = "";
		        inputValorFinal.textContent = `R$ ${valorComDesconto.toFixed(2).replace(".", ",")}`;
		        if (labelParcelamento) labelParcelamento.textContent = tFin("fin_legenda_pix", "⚡ Transferência PIX à Vista");
		    } else {
		        if (tabelaBody) tabelaBody.innerHTML = "";
		        inputValorFinal.textContent = `R$ ${valorComDesconto.toFixed(2).replace(".", ",")}`;
		    }
		};

// 💡 ADICIONAL DE SEGURANÇA: Coloque essa variável no início do seu arquivo se já não estiver lá
window.descontoManualMesa = 0.00;

// 🧮 FUNÇÃO RELÂMPAGO DE DESCONTO (Chame no clique do visor se desejar)
// --- NA FUNÇÃO DE DESCONTO RÁPIDO ---
window.aplicarDescontoRapidoMesa = function() {
    const msgPrompt = tFin("fin_prompt_desconto", "Digite o valor do DESCONTO em R$:\n(Preço atual do pedido: R$");
    let valorDesconto = prompt(`${msgPrompt} ${valorBaseOriginalPedido.toFixed(2).replace(".", ",")})`, "1.79");
    if (valorDesconto !== null) {
        window.descontoManualMesa = parseFloat(valorDesconto.replace(",", ".")) || 0.00;
        window.processarFluxoNegociacaoBalcao();
    }
};

// Auxiliar seguro para buscar tradução dinâmica sem quebrar o fluxo
function tFin(chave, padrao) {
    const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    let lang = "pt";
    if (locale.startsWith("es")) lang = "es";
    else if (locale.startsWith("en")) lang = "en";
    else if (locale.startsWith("it")) lang = "it";

    if (typeof DICIONARIO !== "undefined" && DICIONARIO[lang] && DICIONARIO[lang][chave]) {
        return DICIONARIO[lang][chave];
    }
    return padrao;
}








// ================================================================= -->
// /static/vendas/Financeiro/financeiro.js — PARTE 2 DE 2 (APIS & DRAG)
// ================================================================= -->

window.confirmarPagamentoFinanceiro = function () {

    const forma =
        document.getElementById("selectPagamentoModal")?.value;

    const numeroNota =
        document.getElementById("numeroNota")?.value;

    const serie =
        document.getElementById("serie")?.value;

    const fornecedorId =
        document.getElementById("fornecedorId")?.value;

    const totalTexto =
        document.getElementById("totalModalDisplay")
            ?.textContent || "0";

    const valorFinalCorrigido =
        parseFloat(
            totalTexto
                .replace("R$", "")
                .replace(/\./g, "")
                .replace(",", ".")
        ) || 0;

    const parcelasNegociadas = [];

    if (forma === "CREDITO") {

        const inputsDatas =
            document.querySelectorAll(
                ".classe-data-parcela"
            );

        inputsDatas.forEach(input => {

            parcelasNegociadas.push({
                numeroParcela:
                    parseInt(
                        input.getAttribute(
                            "data-parcela"
                        )
                    ),

                dataVencimento:
                    input.value,

                valor: null
            });
        });

    } else {

        const hoje =
            new Date()
                .toISOString()
                .substring(0, 10);

        parcelasNegociadas.push({
            numeroParcela: 1,
            dataVencimento: hoje,
            valor: valorFinalCorrigido
        });
    }

    window.dadosNegociacaoEntrada = {

        numeroEntrada:
            numeroNota,

        fornecedorId:
            parseInt(fornecedorId),

        numeroNotaFiscal:
            parseInt(numeroNota),

        serie:
            serie,

        valorFinalCorrigido:
            valorFinalCorrigido,

        inpcAnualAplicado:
            forma === "CREDITO"
                ? parseFloat(
                    document
                        .getElementById(
                            "inputInpcAnual"
                        )?.value
                  ) || 0
                : 0,

        formaPagamento:
            forma,

        parcelas:
            parcelasNegociadas
    };

    console.log(
        "CONTAS A PAGAR - OBJETO PREPARADO:",
        window.dadosNegociacaoEntrada
    );

    const modal =
        document.getElementById(
            "modalFecharPedido"
        );

    if (modal) {
        modal.style.display = "none";
        modal.classList.remove("show");
    }
};

/**
 * GATILHO FINAL DO BALCÃO: Disparado pelo clique em "CONFIRMAR FATURAMENTO (F10)"
 * na barra laranja lateral do painel de retaguarda (Menu do seu Balcão)
 */
window.executarFaturamentoDefinitivoBalcao = function() {
    // Se o operador não abriu o modal de negociação, assume faturamento em Dinheiro/À Vista padrão
    if (window.dadosNegociacaoAtual.valorFinalCorrigido === 0) {
        window.dadosNegociacaoAtual.valorBase = valorBaseOriginalPedido;
        window.dadosNegociacaoAtual.valorFinalCorrigido = valorBaseOriginalPedido;
       // window.dadosNegociacaoAtual.parcelas = [{ numeroParcela: 1, dataVencimento: "2026-09-28" }];
        window.dadosNegociacaoAtual.parcelas = [{ numeroParcela: 1, dataVencimento: dataSistemaISO }];

	  }

    // Dispara a persistência real para as tabelas do MySQL no Railway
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

// ================================================================= -->
// ENGINE DE MOVIMENTAÇÃO DRAG & DROP DO CABEÇALHO FLUTUANTE
// ================================================================= -->
document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("modalFecharPedidoHeader");
    const modalDialog = document.querySelector("#modalFecharPedido .modal-dialog");
    const modal = document.getElementById("modalFecharPedido");
    const containerFechamento = document.getElementById("container-fechamento-pedido");

	
	
	
	
	
    // Vincula o clique do botão físico "CONFIRMAR FATURAMENTO" da barra laranja lateral
    const btnFaturarBalcao = document.getElementById("btnConfirmarFaturamentoBalcao") || document.querySelector("button[onclick*='Confirmar Faturamento']");
    if (btnFaturarBalcao) {
        btnFaturarBalcao.onclick = window.executarFaturamentoDefinitivoBalcao;
    }

    if (containerFechamento) {
        containerFechamento.addEventListener("change", function(e) {
            // Se o operador alterou o calendário master azul ou a quantidade de vezes, força resetar a grid para recalcular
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
        isDragging = true;
        modal.style.position = "fixed";
        modalDialog.style.margin = "0";

        const rect = modalDialog.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    
		 const alvo = document.getElementById("containerFinanceiro");
		    if (alvo) {
		        const obs = new MutationObserver(function () {
		            if (typeof aplicarIdioma === "function") aplicarIdioma();
		            else if (typeof mudarIdioma === "function") {
		                const lang = localStorage.getItem("idiomaSelecionado") || localStorage.getItem("idioma") || "pt";
		                mudarIdioma(lang);
		            }
		        });
		        obs.observe(alvo, { childList: true });
		    }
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

  window.processarFluxoNegociacaoBalcao()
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

