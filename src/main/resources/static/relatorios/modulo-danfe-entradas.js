async function filtrarEntradasPorPeriodo() {
    const dataInicio = document.getElementById('entradaDataInicio').value;
    const dataFim = document.getElementById('entradaDataFim').value;
    const select = document.getElementById('selectEntradaDinamica');

    if (!dataInicio || !dataFim) {
        alert("⚠️ Por favor, informe o período de datas completo!");
        return;
    }
    if (dataInicio > dataFim) {
        alert("⚠️ A data inicial não pode ser maior que a data final!");
        return;
    }

    const token = window.obterTokenSeguro();
    if (!token) {
        alert("⚠️ Sessão expirada. Faça login novamente.");
        window.location.href = "/Login/login.html";
        return;
    }

    select.disabled = true;
    select.innerHTML = '<option value="">Buscando notas no MySQL...</option>';

    try {
        const response = await fetch(`/api/relatorios/entradas/periodo?inicio=${dataInicio}&fim=${dataFim}`, {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (response.status === 401 || response.status === 403) {
            throw new Error("Acesso negado ou sessão expirada.");
        }
        if (response.status === 204) {
            select.innerHTML = '<option value="">-- NENHUMA NOTA ENCONTRADA NO PERÍODO --</option>';
            return;
        }
        if (!response.ok) {
            throw new Error(`Erro HTTP ${response.status} na comunicação com o servidor.`);
        }

        const entradas = await response.json();

        if (!entradas || entradas.length === 0) {
            select.innerHTML = '<option value="">-- NENHUMA NOTA ENCONTRADA NO PERÍODO --</option>';
            return;
        }

        select.innerHTML = '<option value="">-- SELECIONE UMA NOTA FISCAL --</option>';
        entradas.forEach(e => {
            const opt = document.createElement('option');
            opt.value = e.id;
            const numNota = e.numeroNota || 'S/N';
            const fornecedor = e.fornecedorNome || 'Não Informado';
            const valorTotal = e.valorTotalNota != null ?
                parseFloat(e.valorTotalNota).toFixed(2) : '0.00';

            opt.textContent = `🏭 Forn: ${fornecedor} | NF: ${numNota} | Total: R$ ${valorTotal}`;
            select.appendChild(opt);
        });
    } catch (erro) {
        console.error("Erro ao carregar notas:", erro);
        select.innerHTML = `<option value="">${erro.message || 'Erro ao carregar notas do banco'}</option>`;
    } finally {
        select.disabled = false;
    }
}
function imprimirDanfePeloPainel() {

    const idNota = document.getElementById('selectEntradaDinamica').value;
    if (!idNota) {
        alert("⚠️ Por favor, selecione uma Nota Fiscal na lista antes de imprimir!");
        return;
    }
    const endpoint = `/api/relatorios/danfe/${idNota}`;
    window.baixarPdf(endpoint, `DANFE_Consolidada_Nota_${idNota}`);
}



