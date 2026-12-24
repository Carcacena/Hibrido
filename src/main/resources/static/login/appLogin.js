async function logar(event) {
    if (event) event.preventDefault();

    const login = document.getElementById("login").value.trim();
    const senha = document.getElementById("senha").value;
    const API_URL = window.location.origin;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ login: login, senha: senha })
        });

        const dados = await response.json().catch(() => ({}));

        if (!response.ok) {
            const locale = (localStorage.getItem("origemLocale") || "pt-BR").toLowerCase();
            let lang = "pt";
            if (locale.startsWith("es")) lang = "es";
            else if (locale.startsWith("en")) lang = "en";
            else if (locale.startsWith("it")) lang = "it";
            else if (locale.startsWith("fr")) lang = "fr";

            const msgTraduzida = window.DICIONARIO?.[lang]?.login_alert_invalido;

            if (lang !== "pt" && msgTraduzida) {
                throw new Error(msgTraduzida);
            }

            throw new Error(dados.error || msgTraduzida || "Login ou senha inválidos.");
        }

        localStorage.setItem("token", dados.token);
        sessionStorage.setItem("usuarioId", dados.usuarioId);
        sessionStorage.setItem("login", dados.login);
        sessionStorage.setItem("perfil", dados.perfil);
        sessionStorage.setItem("tipo", dados.tipo);

        window.location.href = "/menu/menu.html";

    } catch (error) {
        console.error("Erro na autenticação:", error);
        alert(error.message);
    }
}

function sair() {
    localStorage.removeItem("token");
    sessionStorage.clear();
    window.location.href = "/login/login.html";
}