






































































































function tCup(chave, padrao) {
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

window.API_URL = window.API_URL || (
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
        ? "http://localhost:8080"
        : window.location.origin
);

window.itensCupomMemoria = [];
window.numeroPedidoAtual = `PED-${Date.now()}`;

async function adicionarProdutoAoCupom(
    id,
    nome,
    quantidade,
    precoVenda,
    precoCusto
) {
    const idLimpo = Number(id);
    const qtdeLimpa = Number(quantidade);
    const precoLimpo = Number(precoVenda);

    if (!Number.isFinite(idLimpo) || idLimpo <= 0) {
        alert(tCup("cup_alert_prod_invalido", "Produto inválido."));
        return;
    }

    if (!Number.isFinite(qtdeLimpa) || qtdeLimpa <= 0) {
        alert(tCup("cup_alert_qtd_invalida", "Quantidade inválida."));
        return;
    }

    if (!window.numeroPedidoAtual) {
        window.numeroPedidoAtual = `PED-${Date.now()}`;
    }

    const itemExistente = window.itensCupomMemoria.find(
        item => Number(item.produtoId) === idLimpo
    );

    if (itemExistente) {
        itemExistente.quantidade += qtdeLimpa;
        itemExistente.subtotal = itemExistente.quantidade * itemExistente.precoPraticado;
    } else {
        window.itensCupomMemoria.push({
            produtoId: idLimpo,
            nome: nome || tCup("th_produto", "Produto"),
            quantidade: qtdeLimpa,
            precoPraticado: precoLimpo,
            precoCusto: Number(precoCusto || 0),
            subtotal: qtdeLimpa * precoLimpo
        });
    }

    produtoSelecionadoId = null;
    renderizarCupomDaMemoria();
}

async function carregarCarrinhoDoBanco(numeroPedido) {
    const urlServidor = window.API_URL || (typeof API_URL !== 'undefined' ? API_URL : window.location.origin);
    const tokenSeguro = window.token || (typeof token !== 'undefined' ? token : "");
    const pedidoAtivo = numeroPedido || window.numeroPedidoAtual;

    if (!pedidoAtivo) {
        console.warn("Nenhum número de pedido ativo para listar.");
        return;
    }

    try {
        const response = await fetch(`${urlServidor}/pedido/${pedidoAtivo}`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${tokenSeguro}`
            }
        });

        if (response.ok) {
            const itensSalvos = await response.json();
            const tbody = document.getElementById("corpoTabelaItens") || document.getElementById("corpoTabelaCupom");
            const divVazia = document.querySelector(".Mesa-vazia-aguardando-itens") || document.getElementById("tabelaItensVazia");
            const labelStatus = document.getElementById("labelStatusCarrinho");

            if (!tbody) return;
            tbody.innerHTML = "";
            let totalAcumuladoCupom = 0;

            if (!itensSalvos || itensSalvos.length === 0) {
                if (divVazia) divVazia.style.display = "block";
                if (labelStatus) {
                    labelStatus.textContent = tCup("vnd_status_sem_pedido", "SEM PEDIDO");
                    labelStatus.className = "status-badge bg-secondary text-white";
                }
            } else {
                if (divVazia) divVazia.style.display = "none";
                if (labelStatus) {
                    labelStatus.textContent = tCup("cup_status_andamento", "1 - EM ANDAMENTO");
                    labelStatus.className = "status-badge status-andamento";
                }

                itensSalvos.forEach((item, index) => {
                    const preco = item.precoPraticado || item.preco_praticado || 0;
                    const subtotal = item.quantidade * preco;
                    totalAcumuladoCupom += subtotal;

                    const nomeProduto = item.produto && item.produto.nome ? item.produto.nome : (item.nome || tCup("th_produto", "Produto"));
                    const nomeCliente = item.produto && item.produto.Cliente && item.produto.Cliente.nome ? item.produto.Cliente.nome : 'S/M';

                    const tr = document.createElement("tr");
                    tr.className = "item-linha";
                    tr.innerHTML = `
                        <td><strong>${index + 1}</strong> - ${nomeProduto} (${nomeCliente})</td>
                        <td class="text-center">${item.quantidade}</td>
                        <td class="text-end text-success fw-bold">R$ ${subtotal.toFixed(2)}</td>
                    `;
                    tbody.appendChild(tr);
                });
            }

            window.totalAcumuladoCupom = totalAcumuladoCupom;

            const lblTotalVenda = document.getElementById("labelTotalVenda");
            if (lblTotalVenda) lblTotalVenda.textContent = `R$ ${totalAcumuladoCupom.toFixed(2).replace('.', ',')}`;

            const totalGeralCupom = document.getElementById("totalGeralCupom");
            if (totalGeralCupom) totalGeralCupom.textContent = totalAcumuladoCupom.toFixed(2);
        }
    } catch (e) {
        console.error("Erro ao carregar carrinho do banco:", e);
    }
}

async function carregarCarrinhoDoBanco() {
    renderizarCupomDaMemoria();
}







async function carregarCarrinhoDoBanco() {
    renderizarCupomDaMemoria();
}

async function adicionarItemNaLista() {
    const clienteId = 1;
    const quantidade = parseFloat(document.getElementById("inputQuantidade").value) || 0;

    if (!produtoSelecionadoId) {
        alert(tCup("cup_alert_selecione_arvore", "Clique em uma variação de produto na árvore central primeiro!"));
        return;
    }
    if (quantidade <= 0) {
        alert(tCup("cup_alert_qtd_invalida", "Quantidade inválida."));
        return;
    }
    if (!window.numeroPedidoAtual) {
        window.numeroPedidoAtual = `PED-${Date.now()}`;
    }

    const itemPayload = {
        cliente: { id: 1 },
        produto: { id: produtoSelecionadoId },
        quantidade: quantidade,
        precoPraticado: precoPraticadoVenda,
        status: 1,
        numeroPedido: window.numeroPedidoAtual,
        numero_pedido: window.numeroPedidoAtual
    };

    try {
        const response = await fetch(`${API_URL}/carrinho`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(itemPayload)
        });

        if (response.ok) {
            produtoSelecionadoId = null;
            document.getElementById("inputQuantidade").value = "1";
            document.querySelectorAll(".produto-item").forEach(item => item.classList.remove("selecionado"));
            carregarCarrinhoDoBanco(window.numeroPedidoAtual);
        } else {
            const respostaErro = await response.text();
            alert(`${tCup("cup_alert_erro_salvar", "Erro ao salvar item no carrinho.")}\n\nStatus: ${response.status}\n${respostaErro || ""}`);
        }
    } catch (erro) {
        console.error("Erro de comunicação com o servidor:", erro);
        alert(tCup("cup_alert_erro_comunicacao", "Não foi possível comunicar com o servidor."));
    }
}

function adicionarProdutoAoCupomReal(id, nome, preco, quantidade) {
    if (typeof carrinho === 'undefined') {
        window.carrinho = [];
    }
    const itemExistente = carrinho.find(item => item.produtoId === id);
    if (itemExistente) {
        itemExistente.quantidade += quantidade;
        itemExistente.subtotal = itemExistente.quantidade * preco;
    } else {
        carrinho.push({
            produtoId: id,
            nome: nome,
            precoUnitario: preco,
            quantidade: quantidade,
            subtotal: preco * quantidade
        });
    }
    if (typeof atualizarInterfaceCupom === "function") {
        atualizarInterfaceCupom();
    }
    atualisBadgeContadorCaixa();
}

function renderizarCupomDaMemoria() {
    const tbody = document.getElementById("corpoTabelaItens") || document.getElementById("corpoTabelaCupom");
    const divVazia = document.querySelector(".Mesa-vazia-aguardando-itens") || document.getElementById("tabelaItensVazia");
    const labelStatus = document.getElementById("labelStatusCarrinho");

    if (!tbody) return;
    tbody.innerHTML = "";
    let totalAcumuladoCupom = 0;

    if (window.itensCupomMemoria.length === 0) {
        if (divVazia) divVazia.style.display = "block";
        if (labelStatus) {
            labelStatus.textContent = tCup("vnd_status_sem_pedido", "SEM PEDIDO");
            labelStatus.className = "status-badge bg-secondary text-white";
        }
    } else {
        if (divVazia) divVazia.style.display = "none";
        if (labelStatus) {
            labelStatus.textContent = tCup("cup_status_andamento", "1 - EM ANDAMENTO");
            labelStatus.className = "status-badge status-andamento";
        }

        window.itensCupomMemoria.forEach((item, index) => {
            totalAcumuladoCupom += item.subtotal;

            const tr = document.createElement("tr");
            tr.className = "item-linha";
            tr.innerHTML = `
                <td><strong>${index + 1}</strong> - ${item.nome}</td>
                <td class="text-center">${item.quantidade}</td>
                <td class="text-end text-success fw-bold">R$ ${item.subtotal.toFixed(2)}</td>
                <td class="text-center">
                    <button onclick="removerItemDoCupomLocal(${index})" class="btn" style="background: #c0392b; color: white; font-size: 10px; padding: 2px 6px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">X</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    window.totalAcumuladoCupom = totalAcumuladoCupom;
    const lblTotalVenda = document.getElementById("labelTotalVenda");
    if (lblTotalVenda) lblTotalVenda.textContent = `R$ ${totalAcumuladoCupom.toFixed(2).replace('.', ',')}`;
    const totalGeralCupom = document.getElementById("totalGeralCupom");
    if (totalGeralCupom) totalGeralCupom.textContent = totalAcumuladoCupom.toFixed(2);
}

function removerItemDoCupomLocal(index) {
    window.itensCupomMemoria.splice(index, 1);
    renderizarCupomDaMemoria();
}

function atualisBadgeContadorCaixa() {
    if (typeof carrinho !== 'undefined') {
        const totalPecas = carrinho.reduce((acumulador, item) => acumulador + item.quantidade, 0);
        const badge = document.querySelector('.contador-catalogo span') || document.getElementById('contador-itens');
        if (badge) {
            badge.textContent = totalPecas;
        }
    }
}

async function deixarPedidoPendente() {
    if (!window.itensCupomMemoria || window.itensCupomMemoria.length === 0) {
        alert(tCup("cup_alert_sem_pedido_andamento", "Não existe pedido em andamento."));
        return;
    }

    const numeroPedido = window.numeroPedidoAtual;
    if (!numeroPedido) {
        alert(tCup("cup_alert_num_nao_gerado", "Número do pedido não foi gerado."));
        return;
    }

    if (!confirm(`${tCup("cup_confirma_pendente_1", "Deseja deixar o pedido")} ${numeroPedido} ${tCup("cup_confirma_pendente_2", "pendente?")}`)) {
        return;
    }

    window.itensCupomMemoria = [];

    if (typeof renderizarCupomDaMemoria === "function") {
        renderizarCupomDaMemoria();
    }

    const inputQuantidade = document.getElementById("inputQuantidade");
    if (inputQuantidade) {
        inputQuantidade.value = "1";
    }

    const labelStatus = document.getElementById("labelStatusCarrinho");
    if (labelStatus) {
        labelStatus.textContent = tCup("cup_status_pendente", "1 - Pendente");
        labelStatus.className = "status-badge bg-warning text-dark";
    }

    alert(`${tCup("cup_alert_mantido_pendente_1", "Pedido")} ${numeroPedido} ${tCup("cup_alert_mantido_pendente_2", "mantido pendente no MySQL.")}`);
    window.numeroPedidoAtual = `PED-${Date.now()}`;
}