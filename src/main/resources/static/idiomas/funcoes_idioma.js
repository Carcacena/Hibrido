// /hibrido/src/main/resources/static/idiomas/funcoes_idioma.js
window.DICIONARIO = window.DICIONARIO || {};

function obterIdiomaAtivo() {
    const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    if (locale.startsWith("es")) return "es";
    if (locale.startsWith("en")) return "en";
    if (locale.startsWith("it")) return "it";
	if (locale.startsWith("fr")) return "fr";
    return "pt";
}

// Helper global para usar traduções dentro de alerts, selects e mensagens dinâmicas JS
window.t = function(chave, fallback = "") {
    const lang = obterIdiomaAtivo();
    const textos = window.DICIONARIO[lang] || {};
    const padraoPt = window.DICIONARIO["pt"] || {};
    return textos[chave] || padraoPt[chave] || fallback || chave;
};

function aplicarIdiomaSistema() {
    const lang = obterIdiomaAtivo();
    document.documentElement.lang = lang;

    const textos = window.DICIONARIO[lang] || {};
    const padraoPt = window.DICIONARIO["pt"] || {};

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const chave = el.getAttribute("data-i18n");
        const valor = textos[chave] || padraoPt[chave];
        if (valor) el.innerHTML = valor;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const chave = el.getAttribute("data-i18n-placeholder");
        const valor = textos[chave] || padraoPt[chave];
        if (valor) el.placeholder = valor;
    });

    document.querySelectorAll("[data-i18n-title]").forEach(el => {
        const chave = el.getAttribute("data-i18n-title");
        const valor = textos[chave] || padraoPt[chave];
        if (valor) el.title = valor;
    });
}

document.addEventListener("DOMContentLoaded", aplicarIdiomaSistema);