const CadastroBaseUtils = {
    limpar: (v) => (v || "").replace(/\D/g, ""),

    validarCPF(cpf) {
        cpf = this.limpar(cpf);
        if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
        let soma = 0, resto;
        for (let i = 1; i <= 9; i++) soma += parseInt(cpf[i - 1]) * (11 - i);
        resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        if (resto !== parseInt(cpf[9])) return false;

        soma = 0;
        for (let i = 1; i <= 10; i++) soma += parseInt(cpf[i - 1]) * (12 - i);
        resto = (soma * 10) % 11;
        if (resto === 10 || resto === 11) resto = 0;
        return resto === parseInt(cpf[10]);
    },

    validarCNPJ(cnpj) {
        cnpj = this.limpar(cnpj);
        if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
        const calc = (base, pesos) => {
            let soma = base.split("").reduce((acc, n, i) => acc + parseInt(n) * pesos[i], 0);
            let resto = soma % 11;
            return resto < 2 ? 0 : 11 - resto;
        };
        const d1 = calc(cnpj.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
        const d2 = calc(cnpj.slice(0, 12) + d1, [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
        return cnpj.endsWith(`${d1}${d2}`);
    },

    validarDocumento(doc) {
        const limpo = this.limpar(doc);
        if (limpo.length === 11) return this.validarCPF(limpo);
        if (limpo.length === 14) return this.validarCNPJ(limpo);
        return false;
    },

    async buscarCEP(cep) {
        const limpo = this.limpar(cep);
        if (limpo.length !== 8) return null;
        const resp = await fetch(`https://viacep.com.br{limpo}/json/`);
        const dados = await resp.json();
        return dados.erro ? null : dados;
    }
};
