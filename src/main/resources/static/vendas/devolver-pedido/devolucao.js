function tDev(chave, padrao) {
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

// =========================================================================
// 🔄 CONTROLE DINÂMICO DO BOTÃO (DEVOLVER PEDIDO x ENVIAR PARA LIXEIRA)
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("dropdownPedidosLocalizados");
    if (select) {
        select.addEventListener("change", atualizarBotaoAcaoPedido);
    }
});

function ehPedidoDevolvidoSelecionado() {
    const tabelaModal = document.getElementById("corpoTabelaPesquisaAvancada");
    const textoTabela = tabelaModal ? tabelaModal.innerHTML : "";

    const select = document.getElementById("dropdownPedidosLocalizados");
    const textoCombo =
        select && select.selectedIndex >= 0 && select.options[select.selectedIndex]
            ? select.options[select.selectedIndex].text
            : "";

    const palavrasChave = ["Devolvido", "Devolucao", "Devolução", "Devolución", "Reso", "Rimborso", "Returned", "Return", "🔴"];
    return palavrasChave.some(palavra => textoTabela.includes(palavra) || textoCombo.includes(palavra));
}

function atualizarBotaoAcaoPedido() {
    const select = document.getElementById("dropdownPedidosLocalizados");
    const btnAcao = document.querySelector("button[onclick*='devolucaoCarrinho']");
    if (!select || !btnAcao) return;

    if (select.value && ehPedidoDevolvidoSelecionado()) {
        btnAcao.innerHTML = tDev("dev_btn_lixeira", "🗑 Enviar para Lixeira");
        btnAcao.style.background = "#c62828";
    } else {
        btnAcao.innerHTML = tDev("dev_btn_confirmar", "↩ Confirmar Devolução");
        btnAcao.style.background = "";
    }
}

async function enviarSaidaParaLixeira(numeroPedido) {
    const confirmar = confirm(
        `${tDev("dev_confirma_lixeira_1", "🗑 Deseja enviar este Pedido DEVOLVIDO")} (${numeroPedido}) ${tDev("dev_confirma_lixeira_2", "para a Lixeira Geral?")}`
    );
    if (!confirmar) return;

    const urlServidorAtual = window.API_URL || window.urlServidor || window.location.origin;
    const token = obterTokenSeguro();
    if (!token) {
        alert(tDev("dev_alert_sessao_invalida", "Sessão inválida. Faça login novamente."));
        return;
    }

    try {
        const resposta = await fetch(
            `${urlServidorAtual}/carrinho/pedido/${encodeURIComponent(numeroPedido)}/lixeira`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!resposta.ok) {
            const mensagemErro = await resposta.text();
            throw new Error(mensagemErro || `Erro HTTP ${resposta.status}`);
        }

        alert(tDev("dev_alert_lixeira_sucesso", "✅ Pedido devolvido enviado para a Lixeira Geral com sucesso!"));
        location.reload();
    } catch (erro) {
        console.error("Erro ao enviar pedido para lixeira:", erro);
        alert(`${tDev("dev_alert_lixeira_erro", "❌ Falha ao enviar para a lixeira:")} ${erro.message}`);
    }
}

async function devolucaoCarrinho() {
    const select = document.getElementById("dropdownPedidosLocalizados");

    if (!select || !select.value) {
        alert(tDev("dev_alert_selecione_pedido", "Selecione um pedido antes de realizar a operação."));
        return;
    }

    const numeroPedido = select.value;

    if (ehPedidoDevolvidoSelecionado()) {
        await enviarSaidaParaLixeira(numeroPedido);
        return;
    }

    const checkboxesMarcados = document.querySelectorAll(".check-produto-devolucao");

    if (checkboxesMarcados.length === 0) {
        alert(tDev("dev_alert_sem_produtos", "Não foram encontrados produtos válidos para processar a devolução."));
        return;
    }

    const itemIds = Array.from(checkboxesMarcados)
        .map(chk => Number(chk.value))
        .filter(id => Number.isFinite(id) && id > 0);

    if (itemIds.length === 0) {
        alert(tDev("dev_alert_sem_ids", "Nenhum ID válido foi encontrado para devolução."));
        return;
    }

    const confirmar = confirm(
        `${tDev("dev_confirma_lote_1", "Confirma a DEVOLUÇÃO TOTAL deste lote com")} ${itemIds.length} ${tDev("dev_confirma_lote_2", "produto(s)?")}\n` +
        `${tDev("dev_lbl_pedido", "Pedido:")} ${numeroPedido}\n` +
        `${tDev("dev_confirma_lote_3", "O estoque será estornado e o financeiro será marcado como devolvido.")}`
    );

    if (!confirmar) {
        return;
    }

    const urlServidorAtual = window.API_URL || window.urlServidor || window.location.origin;
    const token = obterTokenSeguro();

    if (!token) {
        alert(tDev("dev_alert_sessao_invalida", "Sessão inválida. Faça login novamente."));
        return;
    }

    try {
        const resposta = await fetch(`${urlServidorAtual}/carrinho/devolver/lote`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(itemIds)
        });

        if (!resposta.ok) {
            const mensagemErro = await resposta.text();
            throw new Error(mensagemErro || tDev("dev_erro_itens", "Erro ao devolver os itens."));
        }

        const respostaFinanceiro = await fetch(
            `${urlServidorAtual}/contas-receber/pedido/${encodeURIComponent(numeroPedido)}/devolver`,
            {
                method: "PUT",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!respostaFinanceiro.ok) {
            const erroFinanceiro = await respostaFinanceiro.text();
            throw new Error(
                `${tDev("dev_erro_financeiro", "Estoque devolvido, mas houve falha no Contas a Receber.")} ${erroFinanceiro}`
            );
        }

        alert(
            tDev("dev_alert_sucesso", "✅ Devolução realizada com sucesso!\nEstoque e Contas a Receber atualizados.")
        );

        if (typeof carregarDetalhesDoPedidoSelecionado === "function") {
            await carregarDetalhesDoPedidoSelecionado();
        }
    } catch (erro) {
        console.error("Erro na devolução:", erro);
        alert(`${tDev("dev_alert_falha", "Falha ao devolver:")} ${erro.message}`);
    }
}

window.devolucaoCarrinho = devolucaoCarrinho;
window.enviarSaidaParaLixeira = enviarSaidaParaLixeira;
