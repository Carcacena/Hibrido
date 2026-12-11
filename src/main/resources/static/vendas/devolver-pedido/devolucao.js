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

    return (
        textoTabela.includes("Devolvido") ||
        textoTabela.includes("Devolucao") ||
        textoTabela.includes("Devolução") ||
        textoCombo.includes("🔴") ||
        textoCombo.includes("Devolvido") ||
        textoCombo.includes("Devolucao") ||
        textoCombo.includes("Devolução")
    );
}

function atualizarBotaoAcaoPedido() {
    const select = document.getElementById("dropdownPedidosLocalizados");
    const btnAcao = document.querySelector("button[onclick*='devolucaoCarrinho']");
    if (!select || !btnAcao) return;

    if (select.value && ehPedidoDevolvidoSelecionado()) {
        btnAcao.innerHTML = "🗑 Enviar para Lixeira";
        btnAcao.style.background = "#c62828"; // Vermelho Lixeira
    } else {
        btnAcao.innerHTML = "↩ Confirmar Devolução";
        btnAcao.style.background = ""; // Cor original do HTML
    }
}

async function enviarSaidaParaLixeira(numeroPedido) {
    const confirmar = confirm(
        `🗑 Deseja enviar este Pedido DEVOLVIDO (${numeroPedido}) para a Lixeira Geral?`
    );
    if (!confirmar) return;

    const urlServidorAtual =
        window.API_URL || window.urlServidor || window.location.origin;

    const token = obterTokenSeguro();
    if (!token) {
        alert("Sessão inválida. Faça login novamente.");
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

        alert("✅ Pedido devolvido enviado para a Lixeira Geral com sucesso!");
        location.reload();
    } catch (erro) {
        console.error("Erro ao enviar pedido para lixeira:", erro);
        alert("❌ Falha ao enviar para a lixeira: " + erro.message);
    }
}

async function devolucaoCarrinho() {
    const select = document.getElementById("dropdownPedidosLocalizados");

    if (!select || !select.value) {
        alert("Selecione um pedido antes de realizar a operação.");
        return;
    }

    const numeroPedido = select.value;

    // 🔴 SE JÁ ESTIVER DEVOLVIDO -> ENVIA PARA A LIXEIRA GERAL
    if (ehPedidoDevolvidoSelecionado()) {
        await enviarSaidaParaLixeira(numeroPedido);
        return;
    }

    // -------------------------------------------------
    // COLETA OS ITENS DO LOTE (PARA DEVOLUÇÃO NORMAL)
    // -------------------------------------------------
    const checkboxesMarcados = document.querySelectorAll(".check-produto-devolucao");

    if (checkboxesMarcados.length === 0) {
        alert("Não foram encontrados produtos válidos para processar a devolução.");
        return;
    }

    const itemIds = Array.from(checkboxesMarcados)
        .map(chk => Number(chk.value))
        .filter(id => Number.isFinite(id) && id > 0);

    if (itemIds.length === 0) {
        alert("Nenhum ID válido foi encontrado para devolução.");
        return;
    }

    const confirmar = confirm(
        `Confirma a DEVOLUÇÃO TOTAL deste lote com ${itemIds.length} produto(s)?\n` +
        `Pedido: ${numeroPedido}\n` +
        `O estoque será estornado e o financeiro será marcado como devolvido.`
    );

    if (!confirmar) {
        return;
    }

    const urlServidorAtual =
        window.API_URL || window.urlServidor || window.location.origin;

    const token = obterTokenSeguro();

    if (!token) {
        alert("Sessão inválida. Faça login novamente.");
        return;
    }

    try {
        // -------------------------------------------------
        // 1. DEVOLVE O LOTE / ESTOQUE
        // -------------------------------------------------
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
            throw new Error(mensagemErro || "Erro ao devolver os itens.");
        }

        // -------------------------------------------------
        // 2. MARCA O CONTAS A RECEBER COMO DEVOLVIDO
        // -------------------------------------------------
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
                "Estoque devolvido, mas houve falha no Contas a Receber. " + erroFinanceiro
            );
        }

        alert(
            "✅ Devolução realizada com sucesso!\n" +
            "Estoque e Contas a Receber atualizados."
        );

        if (typeof carregarDetalhesDoPedidoSelecionado === "function") {
            await carregarDetalhesDoPedidoSelecionado();
        }
    } catch (erro) {
   

  console.error("Erro na devolução:", erro);
        alert("Falha ao devolver: " + erro.message);
    }
}

window.devolucaoCarrinho = devolucaoCarrinho;
window.enviarSaidaParaLixeira = enviarSaidaParaLixeira;

