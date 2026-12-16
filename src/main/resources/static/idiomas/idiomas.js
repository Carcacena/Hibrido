const DICIONARIO = {
    "pt": {
					
        titulo_login: "🔐 Acesso ao Sistema",
		opt_fisica: "Física (CPF)",
		       opt_juridica: "Jurídica (CNPJ)",
		       lbl_doc_cpf: "CPF (Apenas números)",
		       th_doc: "CPF / CNPJ",
		
		ph_login: "Login",
        ph_senha: "Senha",
        btn_entrar: "Entrar",
        btn_limpar: "Limpar / Sair",
        btn_sobre: "ℹ️ Sobre o Sistema",
        lbl_escolher_mp3: "📂 Selecionar música do computador:",
        lbl_link_spotify: "🎧 Link da Playlist (opcional):",
        ph_link_spotify: "Cole o link do Spotify aqui...",
        aviso_ecad: "⚠️ Uso comercial sujeito a direitos autorais (ECAD) ou assinatura corporativa.",
        btn_salvar: "Salvar",
        btn_incluir: "<u>I</u>ncluir",
        btn_alterar: "<u>A</u>lterar",
        btn_excluir: "<u>E</u>xcluir",
        btn_voltar: "<u>V</u>oltar",
        titulo_ger_fornecedor: "👥 Gerenciamento de Fornecedor",
        titulo_cad_fornecedor: "Cadastrar Fornecedor",
        titulo_lista_fornecedor: "Fornecedores Cadastrados",
        lbl_nome_razao: "Nome / Razão Social",
        lbl_tipo_fornecedor: "Tipo de Fornecedor :",
        lbl_email: "E-mail",
        lbl_telefone: "Telefone",
        lbl_cep: "CEP",
        lbl_uf: "UF",
        lbl_logradouro: "Logradouro / Rua",
        lbl_numero: "Número",
        lbl_complemento: "Complemento",
        lbl_bairro: "Bairro",
        lbl_cidade: "Cidade",
        btn_salvar_fornecedor: "Salvar Fornecedor"
    },
    "es": {
        titulo_login: "🔐 Acceso al Sistema",
		opt_fisica: "Persona Física (ID)",
		       opt_juridica: "Persona Jurídica (RUT/RIF)",
		       lbl_doc_cpf: "Documento Fiscal",
		       th_doc: "Doc. Fiscal",
			   
        ph_login: "Usuario",
        ph_senha: "Contraseña",
        btn_entrar: "Ingresar",
        btn_limpar: "Limpiar / Salir",
        btn_sobre: "ℹ️ Acerca del Sistema",
        lbl_escolher_mp3: "📂 Seleccionar música del equipo:",
        lbl_link_spotify: "🎧 Enlace de la Playlist (opcional):",
        ph_link_spotify: "Pegue el enlace de Spotify aquí...",
        aviso_ecad: "⚠️ Uso comercial sujeto a derechos de autor o suscripción corporativa.",
        btn_salvar: "Guardar",
        btn_incluir: "<u>N</u>uevo",
        btn_alterar: "<u>M</u>odificar",
        btn_excluir: "<u>E</u>liminar",
        btn_voltar: "<u>V</u>olver",
        titulo_ger_fornecedor: "👥 Gestión de Proveedores",
        titulo_cad_fornecedor: "Registrar Proveedor",
        titulo_lista_fornecedor: "Proveedores Registrados",
        lbl_nome_razao: "Nombre / Razón Social",
        lbl_tipo_fornecedor: "Tipo de Proveedor :",
        lbl_email: "Correo Electrónico",
        lbl_telefone: "Teléfono",
        lbl_cep: "Cód. Postal",
        lbl_uf: "Estado / Región",
        lbl_logradouro: "Dirección / Calle",
        lbl_numero: "Número",
        lbl_complemento: "Complemento",
        lbl_bairro: "Barrio / Sector",
        lbl_cidade: "Ciudad",
        btn_salvar_fornecedor: "Guardar Proveedor"
    }
};

function aplicarIdiomaSistema() {
    const locale = localStorage.getItem("origemLocale") || "pt-BR";
    const lang = locale.toLowerCase().startsWith("es") ? "es" : "pt";
    const textos = DICIONARIO[lang];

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

document.addEventListener("DOMContentLoaded", aplicarIdiomaSistema);
