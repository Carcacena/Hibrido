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

        const dados = await response.json();

        if (!response.ok) {
            throw new Error(dados.error || "Login ou senha inválidos.");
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