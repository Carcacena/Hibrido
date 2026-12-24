let listaContasPagar = [];
let token = "";

try {
    const tokenStorage =
        localStorage.getItem("token");

    if (tokenStorage) {
        if (
            tokenStorage.trim().startsWith("ey") ||
            !tokenStorage.includes("{")
        ) {
            token = tokenStorage.trim();
        } else {
            const dados =
                JSON.parse(tokenStorage);

            token =
                dados.token || "";
        }
    }

} catch (erro) {
    console.error(
        "Erro ao ler token:",
        erro
    );

    token = "";
}
const API_URL =
    window.API_URL || "";

	document.addEventListener(
	    "DOMContentLoaded",
	    () => {
	        const hoje = new Date();
	        const dataFormatada = hoje.getFullYear() + '-' + String(hoje.getMonth() + 1).padStart(2, '0') + '-' + String(hoje.getDate()).padStart(2, '0');

	        document.getElementById("filtroDataInicial").value = dataFormatada;
	        document.getElementById("filtroDataFinal").value = dataFormatada;

	        carregarContasPagar();
        document
            .querySelectorAll(
                 "#filtroSituacao," +
                "#filtroDataInicial," +
                "#filtroDataFinal"
            )
            .forEach(elemento => {

                elemento.addEventListener(
                    "input",
                    aplicarFiltros
                );

                elemento.addEventListener(
                    "change",
                    aplicarFiltros
                );
            });
    }
);

function tCP(chave, padrao) {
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

function traduzirSituacaoCP(situacao) {
    const sit = (situacao || "").toUpperCase().trim();
    if (sit === "A VENCER") return tCP("cp_opt_a_vencer", "A Vencer");
    if (sit === "VINCENDO") return tCP("cp_opt_vincendo", "Vincendo");
    if (sit === "VENCIDO") return tCP("cp_opt_vencido", "Vencido");
    if (sit === "PAGO") return tCP("cp_opt_pago", "Pago");
    if (sit === "DEVOLVIDO" || sit === "CANCELADO") return tCP("cp_opt_cancelado", "Cancelado");
    return situacao;
}

async function carregarContasPagar() {
    try {
        const response = await fetch(`${API_URL}/contas-pagar`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        listaContasPagar = await response.json();
        aplicarFiltros();
        atualizarResumo(listaContasPagar);
        montarArvore(listaContasPagar);

    } catch (erro) {
        console.error("Erro ao carregar contas:", erro);
        alert(tCP("cp_alert_erro_carregar", "Não foi possível carregar o Contas a Pagar."));
    }
}




function aplicarFiltros() {

    const situacao =
        document
        .getElementById("filtroSituacao")
        .value;

    const dataInicial =
        document
        .getElementById("filtroDataInicial")
        .value;

    const dataFinal =
        document
        .getElementById("filtroDataFinal")
        .value;

    const filtrados =
        listaContasPagar.filter(conta => {

            const okSituacao =
                !situacao ||
                conta.situacao === situacao;

            const dataLancamento =
                conta.dataLancamento
                    ? conta.dataLancamento.substring(0, 10)
                    : "";

            const okInicial =
                !dataInicial ||
                dataLancamento >= dataInicial;

            const okFinal =
                !dataFinal ||
                dataLancamento <= dataFinal;

            return (
                okSituacao &&
                okInicial &&
                okFinal
            );
        });

    montarArvore(filtrados);
}
function montarArvore(lista) {
    const container = document.getElementById("arvoreContas");
    container.innerHTML = "";

    if (!lista.length) {
        container.innerHTML = `<div style="text-align:center; color:#bdc3c7; padding:40px;">${tCP("cp_nenhum_titulo", "Nenhum título encontrado.")}</div>`;
        return;
    }

    const fornecedores = {};

    lista.forEach(conta => {
        const chaveFornecedor = `${conta.fornecedorId}|${conta.fornecedorNome}`;
        if (!fornecedores[chaveFornecedor]) {
            fornecedores[chaveFornecedor] = {};
        }

        const chaveNota = `${conta.numeroNotaFiscal}|${conta.serie}`;
        if (!fornecedores[chaveFornecedor][chaveNota]) {
            fornecedores[chaveFornecedor][chaveNota] = [];
        }

        fornecedores[chaveFornecedor][chaveNota].push(conta);
    });

    Object.keys(fornecedores).sort().forEach(chaveFornecedor => {
        const [, fornecedorNome] = chaveFornecedor.split("|");

        const blocoFornecedor = document.createElement("div");
        blocoFornecedor.className = "fornecedor";

        const cabecalhoFornecedor = document.createElement("div");
        cabecalhoFornecedor.className = "fornecedor-cabecalho";
        cabecalhoFornecedor.innerHTML = `▶ 👤 ${fornecedorNome}`;

        const corpoFornecedor = document.createElement("div");
        corpoFornecedor.style.display = "none";

        cabecalhoFornecedor.onclick = () => {
            const aberto = corpoFornecedor.style.display !== "none";
            corpoFornecedor.style.display = aberto ? "none" : "block";
            cabecalhoFornecedor.innerHTML = `${aberto ? "▶" : "▼"} 👤 ${fornecedorNome}`;
        };

        Object.keys(fornecedores[chaveFornecedor]).sort().forEach(chaveNota => {
            const [nota, serie] = chaveNota.split("|");

            const blocoNota = document.createElement("div");
            blocoNota.className = "nota";

            const cabecalhoNota = document.createElement("div");
            cabecalhoNota.className = "nota-cabecalho";
            cabecalhoNota.innerHTML = `▶ ${tCP("cp_abrev_nf", "NF")} ${nota} / ${serie}`;

            const corpoParcelas = document.createElement("div");
            corpoParcelas.className = "parcelas";
            corpoParcelas.style.display = "none";

            cabecalhoNota.onclick = () => {
                const aberto = corpoParcelas.style.display !== "none";
                corpoParcelas.style.display = aberto ? "none" : "block";
                cabecalhoNota.innerHTML = `${aberto ? "▶" : "▼"} ${tCP("cp_abrev_nf", "NF")} ${nota} / ${serie}`;
            };

            fornecedores[chaveFornecedor][chaveNota]
                .sort((a, b) => a.numeroParcela - b.numeroParcela)
                .forEach(conta => {
                    corpoParcelas.appendChild(criarLinhaParcela(conta));
                });

            blocoNota.appendChild(cabecalhoNota);
            blocoNota.appendChild(corpoParcelas);
            corpoFornecedor.appendChild(blocoNota);
        });

        blocoFornecedor.appendChild(cabecalhoFornecedor);
        blocoFornecedor.appendChild(corpoFornecedor);
        container.appendChild(blocoFornecedor);
    });
}

function criarLinhaParcela(conta) {
    const situacaoExibicao = traduzirSituacaoCP(conta.situacao);
    const linha = document.createElement("div");
    linha.className = "parcela";

    const classeStatus = conta.situacao.replaceAll(" ", "-");

    linha.innerHTML = `
        <div>
            ${conta.numeroParcela}/${conta.totalParcelas}
        </div>

        <div>
            ${formatarData(conta.dataVencimento)}
        </div>

        <div class="valor">
            ${formatarMoeda(conta.valorParcela)}
        </div>

        <div>
		
		<div>
		          ${tCP("cp_lbl_saldo", "Saldo:")} ${formatarMoeda(conta.saldo)}
		      </div>
		
		
        </div>

        <div>
		<span class="status ${classeStatus}">
		                ${situacaoExibicao}
		            </span>
        </div>

        <div>
            ${conta.situacao === "PAGO"
            ? `<button class="btn-excluir" onclick="excluirTituloPago(${conta.id})">${tCP("dev_btn_lixeira", "🗑 Enviar para Lixeira")}</button>`
            : conta.situacao !== "Cancelado"
                ? `<button class="btn-baixar" onclick="baixarTitulo(${conta.id}, ${conta.saldo})">${tCP("cp_btn_confirmar_pag", "Confirmar pagamento")}</button>`
                : ""
        }
        </div>
    `;

    return linha;
}

async function baixarTitulo(id, saldo) {
    const valor = Number(saldo || 0);

    if (!Number.isFinite(valor) || valor <= 0) {
        alert(tCP("cp_alert_sem_saldo", "Este título não possui saldo para pagamento."));
        return;
    }

    const confirmar = confirm(
        `${tCP("cp_confirma_pag", "Confirma o pagamento deste título?")}\n\n` +
        `${tCP("cp_lbl_valor", "Valor:")} ${formatarMoeda(valor)}`
    );

    if (!confirmar) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/contas-pagar/${id}/baixar`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ valorPago: valor })
        });

        if (!response.ok) {
            const erro = await response.text();
            throw new Error(erro);
        }

        alert(tCP("cp_alert_pag_sucesso", "✅ Pagamento confirmado com sucesso."));
        await carregarContasPagar();

    } catch (erro) {
        console.error(erro);
        alert(tCP("cp_alert_pag_erro", "Não foi possível confirmar o pagamento."));
    }
}

async function excluirTituloPago(id) {
    const confirmar = confirm(
        tCP("cp_confirma_exc_pago", "Confirma a exclusão definitiva deste título pago?")
    );

    if (!confirmar) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/contas-pagar/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const erro = await response.text();
            throw new Error(erro);
        }

        alert(tCP("cp_alert_exc_sucesso", "✅ Título pago excluído com sucesso."));
        await carregarContasPagar();

    } catch (erro) {
        console.error(erro);
        alert(tCP("cp_alert_exc_erro", "Não foi possível excluir o título."));
    }
}


function atualizarResumo(lista) {

    let aberto = 0;
    let vincendo = 0;
    let vencido = 0;
    let pago = 0;
    let cancelado = 0;

    lista.forEach(conta => {

        const valor =
            Number(
                conta.valorParcela || 0
            );

        const saldo =
            Number(
                conta.saldo || 0
            );

        // DEVOLVIDO tem prioridade absoluta
        if (Number(conta.status) === 2) {

            cancelado += valor;

            return;
        }

        switch (
            conta.situacao
        ) {

            case "PAGO":
                pago += valor;
                break;

            case "VENCIDO":
                vencido += saldo;
                aberto += saldo;
                break;

            case "VINCENDO":
                vincendo += saldo;
                aberto += saldo;
                break;

            case "A VENCER":
                aberto += saldo;
                break;
        }
    });

    document
        .getElementById("cardAberto")
        .textContent =
        formatarMoeda(aberto);

    document
        .getElementById("cardVincendo")
        .textContent =
        formatarMoeda(vincendo);

    document
        .getElementById("cardVencido")
        .textContent =
        formatarMoeda(vencido);

    document
        .getElementById("cardPago")
        .textContent =
        formatarMoeda(pago);

    document
        .getElementById("cardCancelado")
        .textContent =
        formatarMoeda(cancelado);
}
function formatarMoeda(valor) {

    return Number(valor || 0)
        .toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );
}

function formatarData(data) {

    if (!data) {
        return "-";
    }

    const [
        ano,
        mes,
        dia
    ] = data.split("-");

    return `${dia}/${mes}/${ano}`;
}
function voltarMenu() {
    window.location.href =
        "/menu/menu.html";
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

function traduzirSituacaoCP(situacao) {
    const sit = (situacao || "").toUpperCase().trim();
    if (sit === "A VENCER") return tCP("cp_opt_a_vencer", "A Vencer");
    if (sit === "VINCENDO") return tCP("cp_opt_vincendo", "Vincendo");
    if (sit === "VENCIDO") return tCP("cp_opt_vencido", "Vencido");
    if (sit === "PAGO") return tCP("cp_opt_pago", "Pago");
    if (sit === "CANCELADO") return tCP("cp_opt_cancelado", "Cancelado");
    return situacao;
}



