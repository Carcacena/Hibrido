// /hibrido/src/main/resources/static/idiomas/funcoes_idioma.js
window.DICIONARIO = window.DICIONARIO || {};

function aplicarIdiomaSistema() {
    const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
    let lang = "pt";
    if (locale.startsWith("es")) {
        lang = "es";
    } else if (locale.startsWith("en")) {
        lang = "en";
    } else if (locale.startsWith("it")) {
        lang = "it";
    }
    const textos = window.DICIONARIO[lang] || window.DICIONARIO["pt"] || {};

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const chave = el.getAttribute("data-i18n");
        if (textos[chave]) {
            el.innerHTML = textos[chave];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const chave = el.getAttribute("data-i18n-placeholder");
        if (textos[chave]) {
            el.placeholder = textos[chave];
        }
    });
}

// Dispara a tradução automaticamente assim que o HTML terminar de carregar
document.addEventListener("DOMContentLoaded", aplicarIdiomaSistema);