function tCat(chave, padrao) {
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

async function carregarProdutosPorCategoria() {
    try {
        const resposta = await fetch(`${API_URL}/produtos`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (resposta.ok) {
            const todosProdutos = await resposta.json();
            listaProdutosGlobal = todosProdutos.filter(p => Number(p.estoqueAtual || 0) > 0);
            montarArvoreVendasPorCategoriaColapsavel();
        } else {
            console.error("Erro ao carregar produtos por categoria. Status:", resposta.status);
        }
    } catch (erro) {
        console.error("Falha ao carregar produtos por categoria:", erro);
    }
}

function montarArvoreVendasPorCategoriaColapsavel() {
    const container = document.getElementById("containerArvoreVendas");
    if (!container) { return; }
    container.innerHTML = "";

    const produtosComEstoque = (listaProdutosGlobal || []).filter(p => Number(p.estoqueAtual || 0) > 0);

    const txtContador = document.getElementById("contadorProdutosCatalogo");
    if (txtContador) {
        txtContador.textContent = produtosComEstoque.length;
    }

    const categoriasAgrupadas = {};
    const catGeralPadrao = tCat("arv_cat_geral", "GERAL / NÃO CATEGORIZADO");

    produtosComEstoque.forEach(prod => {
        const categoriaNome = prod.categoria ? prod.categoria.nome.trim().toUpperCase() : catGeralPadrao;
        if (!categoriasAgrupadas[categoriaNome]) {
            categoriasAgrupadas[categoriaNome] = [];
        }
        categoriasAgrupadas[categoriaNome].push(prod);
    });

    const categoriasOrdenadas = Object.keys(categoriasAgrupadas).sort((a, b) => a.localeCompare(b, "pt-BR"));
    const txtItens = tCat("arv_itens", "Itens");
	
	
	categoriasOrdenadas.forEach(categoriaSetor => {
	        const divGrupo = document.createElement("div");
	        divGrupo.style.cssText = "margin-bottom: 8px; font-family: Arial, sans-serif;";

	        const divRaizRow = document.createElement("div");
	        divRaizRow.style.cssText =
	            "display:flex; align-items:center; gap:8px; cursor:pointer; padding:10px 4px; width:100%; box-sizing:border-box; color:white; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.08); transition:0.2s;";
	        divRaizRow.innerHTML =
	            `<span class="icone-pasta" style="font-size: 14px;">📁</span>
	             <span style="font-weight:bold; font-size:13px; color:#ffffff;">
	                ${categoriaSetor}
	             </span>
	             <span style="color:#4af37a; font-size:11px; font-weight:bold; margin-left:auto;">
	                (${categoriasAgrupadas[categoriaSetor].length} ${txtItens})
	             </span>`;

	        const divSubRaizContainer = document.createElement("div");
	        divSubRaizContainer.style.cssText = "display: none; padding-left: 12px; margin: 4px 0 10px 18px; border-left: 2px solid rgba(255, 152, 0, 0.25);";

	        divRaizRow.addEventListener("click", () => {
	            const estaFechado = divSubRaizContainer.style.display === "none";
	            divSubRaizContainer.style.display = estaFechado ? "block" : "none";

	            const iconeSpan = divRaizRow.querySelector(".icone-pasta");
	            if (iconeSpan) {
	                iconeSpan.textContent = estaFechado ? "📂" : "📁";
	            }

	            divRaizRow.style.background = estaFechado
	                ? "linear-gradient(90deg, rgba(255, 152, 0, 0.12), transparent)"
	                : "transparent";

	            divRaizRow.style.borderLeft = estaFechado
	                ? "3px solid #ff9800"
	                : "none";
	        });

	        const produtosDaCategoria = categoriasAgrupadas[categoriaSetor].sort((a, b) => {
	            const nomeA = a.nome ? a.nome.trim().toUpperCase() : "";
	            const nomeB = b.nome ? b.nome.trim().toUpperCase() : "";
	            return nomeA.localeCompare(nomeB, "pt-BR");
	        });

	        produtosDaCategoria.forEach(prod => {
	            const fornecedorNome = (prod.fornecedor && prod.fornecedor.cadastroBase && prod.fornecedor.cadastroBase.nome)
	                ? prod.fornecedor.cadastroBase.nome.trim()
	                : tCat("arv_sem_fornecedor", "Sem Fornecedor");

	            const tipoLabel = prod.aGranel ? tCat("arv_tag_granel", "[Granel]") : tCat("arv_tag_unid", "[Unid]");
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

	            const semEstoque = saldoDisponivelInicial <= 0;
	            const corFundoLinha = semEstoque ? "rgba(231, 76, 60, 0.12)" : "rgba(255,255,255,0.02)";
	            const corBordaLinha = semEstoque ? "1px solid rgba(231, 76, 60, 0.25)" : "none";
	            const corTextoDisponivel = semEstoque ? "#ff7675" : "#5eff5e";

	            const divItemFilho = document.createElement("div");
	            divItemFilho.style.cssText = `padding: 6px 8px; margin-bottom: 6px; font-size: 13px; color: #ecf0f1; background: ${corFundoLinha}; border: ${corBordaLinha}; border-radius: 4px; display: flex; flex-direction: column; gap: 2px;`;

	            const divTextoLinha = document.createElement("div");
	            divTextoLinha.style.cssText = "cursor: pointer; display: inline-block; width: 100%; padding: 4px; border-radius: 3px;";
	            divTextoLinha.innerHTML = `🔹 <span style="color: #4af37a; font-weight: bold; font-size: 13.5px;">${prod.nome.toUpperCase()}</span> <small style="color: #ff9800;"> ${tipoLabel} </small> <br> <span style="color: #bdc3c7; font-size: 11px;">🏭 ${tCat("arv_fornecedor", "Fornecedor:")} ${fornecedorNome}</span> | <span style="color: #5eff5e; font-weight: bold;"> R$ ${precoVenda.toFixed(2)} </span> <small style="color: #bdc3c7; font-size: 11px;"> (${tCat("arv_margem", "Margem:")} ${margem}%) </small> <small style="color: #ffd54f; font-size: 11px; font-weight: bold;"> | ${tCat("arv_est_abrev", "Est:")} ${estoqueFormatado} | ${tCat("arv_disp_abrev", "Disp:")} <span class="txt-dinamico-estoque" style="color: ${corTextoDisponivel};">${saldoFormatadoInicial}</span> </small>`;

	            const divMenuBotoes = document.createElement("div");
	            divMenuBotoes.className = "menu-botoes-pdv";
	            divMenuBotoes.style.cssText = "display: none; gap: 6px; padding-left: 15px; margin-top: 4px; margin-bottom: 2px;";
	            const codigoProduto = prod.codigoBarras || prod.id;
	            divMenuBotoes.innerHTML = `
	                <button type="button" class="btn" title="${tCat("arv_title_mover", "Move para itens do cupom")}"
	                    style="background: #27ae60; color: white; font-size: 11px; padding: 3px 10px; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
	                    📦 ${tCat("apv_cod", "Cód:")} ${codigoProduto}
	                </button>
	                <button type="button" class="btn" title="${tCat("arv_title_foto", "Visualizar foto do produto")}"
	                    style="background: #2980b9; color: white; font-size: 11px; padding: 3px 10px; border: none; border-radius: 4px; font-weight: bold; text-transform: uppercase; cursor: pointer;">
	                    📷 ${tCat("arv_btn_ver_foto", "Ver Foto")}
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
	                    alert(tCat("arv_alert_qtd_invalida", "Informe uma quantidade válida maior que zero."));
	                    return;
	                }

	                const itemJaNoCupom = typeof carrinho !== "undefined" && Array.isArray(carrinho) ? carrinho.find(item => (item.produtoId ?? item.produto?.id ?? item.id) === prod.id) : null;
	                const quantidadeJaNoCupom = Number(itemJaNoCupom?.quantidade || 0);
	                if (quantidadeInput > (estoqueAtual - quantidadeJaNoCupom)) {
	                    alert(tCat("arv_alert_estoque_insuficiente", "Estoque insuficiente."));
	                    return;
	                }
	                if (typeof adicionarProdutoAoCupom === "function") {
	                    adicionarProdutoAoCupom(prod.id, prod.nome, quantidadeInput, precoVenda, precoCusto);
	                    prod.estoqueAtual = estoqueAtual - quantidadeInput;
	                    const txtEstoqueLinha = divTextoLinha.querySelector(".txt-dinamico-estoque");
	                    if (txtEstoqueLinha) {
	                        txtEstoqueLinha.textContent = prod.aGranel ? (prod.estoqueAtual - quantidadeJaNoCupom).toFixed(3) : (prod.estoqueAtual - quantidadeJaNoCupom).toFixed(0);
	                    }
	                }
	            });

	            divItemFilho.appendChild(divTextoLinha);
	            divItemFilho.appendChild(divMenuBotoes);
	            divSubRaizContainer.appendChild(divItemFilho);
	        });

	        divGrupo.appendChild(divRaizRow);
	        divGrupo.appendChild(divSubRaizContainer);
	        container.appendChild(divGrupo);
	    });
	}
	
	function montarArvoreVendasPorCategoria() {
	    const container = document.getElementById("containerArvoreVendas");
	    if (!container) { return; }
	    container.innerHTML = "";

	    const produtosComEstoque = (listaProdutosGlobal || []).filter(p => Number(p.estoqueAtual || 0) > 0);

	    const txtContador = document.getElementById("contadorProdutosCatalogo");
	    if (txtContador) {
	        txtContador.textContent = produtosComEstoque.length;
	    }

	    const categoriasAgrupadas = {};
	    const catGeralPadrao = tCat("arv_cat_geral", "GERAL / NÃO CATEGORIZADO");

	    produtosComEstoque.forEach(prod => {
	        const categoriaNome = prod.categoria ? prod.categoria.nome.trim().toUpperCase() : catGeralPadrao;
	        if (!categoriasAgrupadas[categoriaNome]) {
	            categoriasAgrupadas[categoriaNome] = [];
	        }
	        categoriasAgrupadas[categoriaNome].push(prod);
	    });

	    const categoriasOrdenadas = Object.keys(categoriasAgrupadas).sort((a, b) => a.localeCompare(b, "pt-BR"));
	    const txtItens = tCat("arv_itens", "Itens");
	    const txtSetor = tCat("arv_setor", "Setor:");

	    categoriasOrdenadas.forEach(categoria => {
	        const divDivisorCategoria = document.createElement("div");
	        divDivisorCategoria.style.cssText = "padding: 6px 10px; margin: 15px 0 8px 0; font-size: 12px; font-weight: bold; color: #ff9800; background: rgba(255, 152, 0, 0.08); border-left: 4px solid #ff9800; border-radius: 2px; text-transform: uppercase; font-family: Arial, sans-serif;";
	        divDivisorCategoria.innerHTML = `📂 ${txtSetor} ${categoria} <small style="color: #bdc3c7; font-weight: normal; float: right;">(${categoriasAgrupadas[categoria].length} ${txtItens})</small>`;
	        container.appendChild(divDivisorCategoria);

	        const produtosDaCategoria = categoriasAgrupadas[categoria].sort((a, b) => {
	            const nomeA = a.nome ? a.nome.trim().toUpperCase() : "";
	            const nomeB = b.nome ? b.nome.trim().toUpperCase() : "";
	            return nomeA.localeCompare(nomeB, "pt-BR");
	        });

	        produtosDaCategoria.forEach(prod => {
	            const fornecedorNome = (prod.fornecedor && prod.fornecedor.cadastroBase && prod.fornecedor.cadastroBase.nome)
	                ? prod.fornecedor.cadastroBase.nome.trim().toUpperCase()
	                : tCat("arv_avulsos", "PRODUTOS AVULSOS / ARTESANAIS");
	            const tipoLabel = prod.aGranel ? tCat("arv_tag_granel", "[Granel]") : tCat("arv_tag_unid", "[Unid]");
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
	            divTextoLinha.innerHTML = `🔹 <span style="color: #4af37a; font-weight: bold; font-size: 13.5px;">${prod.nome.toUpperCase()}</span> <small style="color: #ff9800;"> ${tipoLabel} </small> <br> <span style="color: #bdc3c7; font-size: 11px;">🏭 ${tCat("arv_fornecedor", "Fornecedor:")} ${fornecedorNome}</span> | <span style="color: #5eff5e; font-weight: bold;"> R$ ${precoVenda.toFixed(2)} </span> <small style="color: #bdc3c7; font-size: 11px;"> (${tCat("arv_margem", "Margem:")} ${margem}%) </small> <small style="color: #ffd54f; font-size: 11px; font-weight: bold;"> | ${tCat("arv_est_abrev", "Est:")} ${estoqueFormatado} | ${tCat("arv_disp_abrev", "Disp:")} <span class="txt-dinamico-estoque" style="color: #5eff5e;">${saldoFormatadoInicial}</span> </small>`;

	            const divMenuBotoes = document.createElement("div");
	            divMenuBotoes.className = "menu-botoes-pdv";
	            divMenuBotoes.style.cssText = "display: none; gap: 6px; padding-left: 15px; margin-top: 4px; margin-bottom: 2px;";
	            divMenuBotoes.innerHTML = `
	                <button class="btn" style="background: #27ae60; color: white; font-size: 11px; padding: 2px 8px; border: none; border-radius: 3px; font-weight: bold; text-transform: uppercase;">${tCat("arv_btn_mover", "Mover")}</button>
	                <button class="btn" style="background: #7f8c8d; color: white; font-size: 11px; padding: 2px 8px; border: none; border-radius: 3px; font-weight: bold; text-transform: uppercase;" disabled>${tCat("arv_btn_alterar", "Alterar")}</button>
	                <button class="btn" style="background: #7f8c8d; color: white; font-size: 11px; padding: 2px 8px; border: none; border-radius: 3px; font-weight: bold; text-transform: uppercase;" disabled>${tCat("arv_btn_incluir", "Incluir")}</button>
	            `;

	            divTextoLinha.addEventListener("click", evento => {
	                evento.stopPropagation();
	                container.querySelectorAll(".menu-botoes-pdv").forEach(menu => {
	                    if (menu !== divMenuBotoes) { menu.style.display = "none"; }
	                });
	                divMenuBotoes.style.display = divMenuBotoes.style.display === "flex" ? "none" : "flex";
	            });

	            const btnMoverLinha = divMenuBotoes.querySelector("button:nth-child(1)");
	            btnMoverLinha.addEventListener("click", evento => {
	                evento.stopPropagation();
	                const inputQtd = document.getElementById("inputQuantidade");
	                if (!inputQtd) { return; }
	                const quantidadeInput = prod.aGranel ? parseFloat(inputQtd.value) : parseInt(inputQtd.value, 10);

	                if (!Number.isFinite(quantidadeInput) || quantidadeInput <= 0) {
	                    alert(tCat("arv_alert_qtd_invalida", "Informe uma quantidade válida maior que zero."));
	                    return;
	                }

	                const itemJaNoCupom = typeof carrinho !== "undefined" && Array.isArray(carrinho) ? carrinho.find(item => (item.produtoId ?? item.produto?.id ?? item.id) === prod.id) : null;
	                const quantidadeJaNoCupom = Number(itemJaNoCupom?.quantidade || 0);
	                const saldoDisponivel = estoqueAtual - quantidadeJaNoCupom;

	                if (quantidadeInput > saldoDisponivel) {
	                    alert(`${tCat("arv_alert_estoque_insuficiente", "Estoque insuficiente.")}\n\n${tCat("arv_estoque", "Estoque:")} ${estoqueFormatado}\n${tCat("arv_ja_lancado", "Já lançado:")} ${quantidadeJaNoCupom}\n${tCat("arv_saldo_disp", "Saldo disponível:")} ${saldoDisponivel}`);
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
	    });
	}
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	
	