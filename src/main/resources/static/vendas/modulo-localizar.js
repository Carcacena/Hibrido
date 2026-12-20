function tLoc(chave, padrao) {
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

async function carregarProdutosPDV() {
    try {
        const response = await fetch(`${API_URL}/produtos`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (response.ok) {
            const todosProdutos = await response.json();
            listaProdutosGlobal = todosProdutos.filter(p => Number(p.estoqueAtual || 0) > 0);
            montarArvoreVendasCentro();
        } else {
            console.error("Erro ao carregar produtos. Status:", response.status);
        }
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
    }
}

function montarArvoreVendasCentro() {
    const container = document.getElementById("containerArvoreVendas");
    if (!container) { return; }
    container.innerHTML = "";

    const txtContador = document.getElementById("contadorProdutosCatalogo");
    if (txtContador) {
        txtContador.textContent = listaProdutosGlobal.length;
    }

    const produtosOrdenados = [...listaProdutosGlobal].sort((a, b) => {
        const nomeA = a.nome ? a.nome.trim().toUpperCase() : "";
        const nomeB = b.nome ? b.nome.trim().toUpperCase() : "";
        return nomeA.localeCompare(nomeB, "pt-BR");
    });

    produtosOrdenados.forEach(prod => {
        const fornecedorNome = (prod.fornecedor && prod.fornecedor.cadastroBase && prod.fornecedor.cadastroBase.nome)
            ? prod.fornecedor.cadastroBase.nome.trim()
            : tLoc("arv_sem_fornecedor", "Sem Fornecedor");

        const tipoLabel = prod.aGranel ? tLoc("arv_tag_granel", "[Granel]") : tLoc("arv_tag_unid", "[Unid]");
        const precoVenda = Number(prod.precoVenda || 0);
        const precoCusto = Number(prod.precoCusto || 0);
        const estoqueAtual = Number(prod.estoqueAtual ?? 0);
        const margem = precoCusto > 0 ? (((precoVenda - precoCusto) / precoCusto) * 100).toFixed(0) : "0";
        const estoqueFormatado = prod.aGranel ? estoqueAtual.toFixed(3) : estoqueAtual.toFixed(0);

        const itemJaNoCupomInicial = typeof carrinho !== "undefined" && Array.isArray(carrinho) ? carrinho.find(item => {
            const idItem = item.produtoId ?? item.produto?.id ?? item.id;
            return Number(idItem) === Number(prod.id);
        }) : null;
        const quantidadeJaNoCupomInicial = Number(itemJaNoCupomInicial?.quantidade || 0);
        const saldoDisponivelInicial = estoqueAtual - quantidadeJaNoCupomInicial;
        const saldoFormatadoInicial = prod.aGranel ? saldoDisponivelInicial.toFixed(3) : saldoDisponivelInicial.toFixed(0);
		
		
		 const divItemFilho = document.createElement("div");
		        divItemFilho.style.cssText = "padding: 6px 8px; margin-bottom: 6px; font-size: 13px; color: #ecf0f1; background: rgba(255,255,255,0.02); border-radius: 4px; display: flex; flex-direction: column; gap: 2px; font-family: Arial, sans-serif;";

		        const divTextoLinha = document.createElement("div");
		        divTextoLinha.style.cssText = "cursor: pointer; display: inline-block; width: 100%; padding: 4px; border-radius: 3px;";
		        divTextoLinha.innerHTML = `🔹 <span style="color: #4af37a; font-weight: bold; font-size: 13.5px;">${prod.nome.toUpperCase()}</span> <small style="color: #ff9800;"> ${tipoLabel} </small> <br> <span style="color: #bdc3c7; font-size: 11px;">🏭 ${tLoc("arv_fornecedor", "Fornecedor:")} ${fornecedorNome}</span> | <span style="color: #5eff5e; font-weight: bold;"> R$ ${precoVenda.toFixed(2)} </span> <small style="color: #bdc3c7; font-size: 11px;"> (${tLoc("arv_margem", "Margem:")} ${margem}%) </small> <small style="color: #ffd54f; font-size: 11px; font-weight: bold;"> | ${tLoc("arv_est_abrev", "Est:")} ${estoqueFormatado} | ${tLoc("arv_disp_abrev", "Disp:")} <span class="txt-dinamico-estoque" style="color: #5eff5e;">${saldoFormatadoInicial}</span> </small>`;

		        const divMenuBotoes = document.createElement("div");
		        divMenuBotoes.className = "menu-botoes-pdv";
		        divMenuBotoes.style.cssText = "display: none; gap: 6px; padding-left: 15px; margin-top: 4px; margin-bottom: 2px;";

		        const codigoProduto = prod.codigoBarras || prod.id;
		        divMenuBotoes.innerHTML = `
		            <button type="button" class="btn" title="${tLoc("arv_title_mover", "Move para itens do cupom")}"
		                style="background: #27ae60; color: white; font-size: 11px; padding: 3px 10px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
		                📦 ${tLoc("apv_cod", "Cód:")} ${codigoProduto}
		            </button>
		            <button type="button" class="btn" title="${tLoc("arv_title_foto", "Visualizar foto do produto")}"
		                style="background: #2980b9; color: white; font-size: 11px; padding: 3px 10px; border: none; border-radius: 4px; font-weight: bold; text-transform: uppercase; cursor: pointer;">
		                📷 ${tLoc("arv_btn_ver_foto", "Ver Foto")}
		            </button>
		        `;

		        divTextoLinha.addEventListener("click", evento => {
		            evento.stopPropagation();
		            container.querySelectorAll(".menu-botoes-pdv").forEach(menu => {
		                if (menu !== divMenuBotoes) { menu.style.display = "none"; }
		            });
		            divMenuBotoes.style.display = divMenuBotoes.style.display === "flex" ? "none" : "flex";
		        });

		        const btnVerFotoLinha = divMenuBotoes.querySelector("button:nth-child(2)");
		        if (btnVerFotoLinha) {
		            btnVerFotoLinha.addEventListener("click", evento => {
		                evento.stopPropagation();
		                if (typeof window.abrirFotoProdutoPDV === "function") {
		                    window.abrirFotoProdutoPDV(prod);
		                }
		            });
		        }

		        const btnMoverLinha = divMenuBotoes.querySelector("button:nth-child(1)");
		        btnMoverLinha.addEventListener("click", evento => {
		            evento.stopPropagation();
		            const inputQtd = document.getElementById("inputQuantidade");
		            if (!inputQtd) { return; }
		            const quantidadeInput = prod.aGranel ? parseFloat(inputQtd.value) : parseInt(inputQtd.value, 10);

		            if (!Number.isFinite(quantidadeInput) || quantidadeInput <= 0) {
		                alert(tLoc("arv_alert_qtd_invalida", "Informe uma quantidade válida maior que zero."));
		                return;
		            }

		            const itemJaNoCupom = typeof carrinho !== "undefined" && Array.isArray(carrinho) ? carrinho.find(item => {
		                const idItem = item.produtoId ?? item.produto?.id ?? item.id;
		                return Number(idItem) === Number(prod.id);
		            }) : null;
		            const quantidadeJaNoCupom = Number(itemJaNoCupom?.quantidade || 0);
		            const saldoDisponivel = estoqueAtual - quantidadeJaNoCupom;

		            if (quantidadeInput > saldoDisponivel) {
		                alert(`${tLoc("arv_alert_estoque_insuficiente", "Estoque insuficiente.")}\n\n${tLoc("arv_estoque", "Estoque:")} ${estoqueFormatado}\n${tLoc("arv_ja_lancado", "Já lançado:")} ${quantidadeJaNoCupom}\n${tLoc("arv_saldo_disp", "Saldo disponível:")} ${saldoDisponivel}`);
		                return;
		            }

		            if (typeof adicionarProdutoAoCupom === "function") {
		                adicionarProdutoAoCupom(prod.id, prod.nome, quantidadeInput, precoVenda, precoCusto);
		                prod.estoqueAtual = estoqueAtual - quantidadeInput;
		                const txtEstoqueLinha = divTextoLinha.querySelector(".txt-dinamico-estoque");
		                if (txtEstoqueLinha) {
		                    const novoSaldo = prod.estoqueAtual - quantidadeJaNoCupom;
		                    txtEstoqueLinha.textContent = prod.aGranel ? novoSaldo.toFixed(3) : novoSaldo.toFixed(0);
		                }
		            }
		        });

		        divItemFilho.appendChild(divTextoLinha);
		        divItemFilho.appendChild(divMenuBotoes);
		        container.appendChild(divItemFilho);
		    });
		}	
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		
		