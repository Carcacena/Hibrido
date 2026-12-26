// /hibrido/src/main/resources/static/idiomas/idioma_fr.js
window.DICIONARIO = window.DICIONARIO || {};

window.DICIONARIO.fr = {
    // =========================================================================
    // 1. ÉCRAN DE CONNEXION & MUSIQUE D'AMBIANCE
    // =========================================================================
    titulo_login: "🔐 Accès au Système",
    opt_fisica: "Particulier (ID Fiscal)",
    opt_juridica: "Entreprise (SIRET / TVA)",
    opt_exterior: "Étranger (ID Fiscal)",
    lbl_doc_cpf: "N° Fiscal / Identifiant",
    lbl_insc_estadual: "Reg. Commerce (RCS)",
    th_doc: "ID Fiscal / TVA",
    ph_login: "Identifiant",
    ph_senha: "Mot de passe",
    btn_entrar: "Se connecter",
    btn_limpar: "Effacer / Quitter",
    btn_sobre: "ℹ️ À propos du Système",
    lbl_escolher_mp3: "📂 Sélectionner une musique sur l'ordinateur :",
    lbl_link_spotify: "🎧 Lien de la Playlist (optionnel) :",
    ph_link_spotify: "Collez le lien Spotify ici...",
    aviso_ecad: "⚠️ Usage commercial soumis aux droits d'auteur (SACEM) ou licence entreprise.",
    login_alert_invalido: "Identifiant ou mot de passe invalide.",

    // =========================================================================
    // 2. BOUTONS STANDARD DU SYSTÈME
    // =========================================================================
    btn_salvar: "Enregistrer",
    btn_incluir: "<u>N</u>ouveau",
    btn_alterar: "<u>M</u>odifier",
    btn_excluir: "<u>S</u>upprimer",
    btn_voltar: "<u>R</u>etour",
    btn_voltar_seta: "⬅ Retour",
    btn_fechar: "Fermer",
    btn_x_fechar: "X Fermer",
    opt_selecione: "Sélectionnez...",

    // =========================================================================
    // 3. GESTION DES FOURNISSEURS
    // =========================================================================
    titulo_ger_fornecedor: "👥 Gestion des Fournisseurs",
    titulo_cad_fornecedor: "Enregistrer un Fournisseur",
    titulo_lista_fornecedor: "Fournisseurs Enregistrés",
    lbl_nome_razao: "Nom / Raison Sociale",
    lbl_tipo_fornecedor: "Type de Fournisseur :",
    lbl_email: "E-mail",
    lbl_telefone: "Téléphone",
    lbl_cep: "Code Postal",
    lbl_uf: "Département / Région",
    lbl_logradouro: "Adresse / Rue",
    lbl_numero: "Numéro",
    lbl_complemento: "Complément",
    lbl_bairro: "Quartier / Zone",
    lbl_cidade: "Ville",
    btn_salvar_fornecedor: "Enregistrer le Fournisseur",

    // =========================================================================
    // 4. ORIGINE DU SYSTÈME
    // =========================================================================
    titulo_ger_origem: "👥 Gestion du Système",
    titulo_cad_origem: "Enregistrer une Origine",
    titulo_lista_origem: "Origines Enregistrées",
    lbl_tipo_origem: "Type d'Origine :",
    lbl_pais_moeda: "Pays / Devise",
    lbl_nota_fiscal: "Facture",
    lbl_serie_nf: "Série Fact.",
    lbl_origem_ativa: "Origine Active",
    btn_salvar_origem: "Enregistrer l'Origine",

    // =========================================================================
    // 5. MENU CENTRAL DU SYSTÈME
    // =========================================================================
    menu_titulo: "🚀 Contrôle Hybride",
    menu_subtitulo: "PANNEAU CENTRAL DU SYSTÈME",
    menu_vendas: "⚡ Saisie des Ventes",
    menu_venda_az: "🔤 Vente - Ordre A → Z (PDV)",
    menu_venda_cat: "🧩 Vente - par Catégorie (PDV)",
    menu_entradas: "📥 Entrées / Factures",
    menu_cadastros: "📦 Fichiers du Système",
    menu_cad_produtos: "📦 Produits",
    menu_cad_clientes: "👥 Clients",
    menu_cad_fornecedores: "🚚 Fournisseurs",
    menu_cad_origem: "🛠️ Origine du Système",
    menu_cad_usuario: "👤 Gestion des Utilisateurs",
    menu_financeiro: "💰 Finance",
    menu_fin_receber: "💰 Comptes Clients (À Recevoir)",
    menu_fin_pagar: "🧾 Comptes Fournisseurs (À Payer)",
    menu_relatorios: "📈 Rapports de Gestion",
    menu_rel_produtos: "📦 Gestion Produits (MIM / MGC)",
    menu_rel_entradas: "📥 Gestion Entrées Produits",
    menu_rel_saidas: "🛒 Facturation Sorties",
    menu_rel_fiscal: "🧾 Comptabilité Fiscale",
    menu_admin: "🛠️ Administration",
    menu_adm_log: "📝 Journal du Système (Log)",
    menu_adm_imagens: "⬆️ Téléversement d'Images",
    menu_adm_lixeira: "🗑️ Corbeille",
    menu_sair: "❌ Quitter le Système",

    // =========================================================================
    // 6. GESTION DES CLIENTS
    // =========================================================================
    titulo_ger_cliente: "👥 Gestion des Clients",
    titulo_cad_cliente: "Enregistrer un Client",
    titulo_lista_cliente: "Clients Enregistrés",
    lbl_tipo_cliente: "Type de Client :",
    btn_salvar_cliente: "Enregistrer le Client",

    // =========================================================================
    // 7. GESTION DES PRODUITS & CATÉGORIES & APV
    // =========================================================================
    prod_titulo_pag: "Gestion des Produits",
    prod_btn_consultar: "🔎 Consulter / Saisir Produit",
    prod_btn_cadastrar: "➕ Enregistrer un Produit",
    prod_btn_gravar: "💾 Enregistrer Produit (F10)",
    prod_btn_apv: "🏷️ APV - Prix de Vente",
    prod_btn_voltar: "↩ Retour",
    prod_titulo_ger: "🌿 Gestion des Produits",
    prod_titulo_cad: "Enregistrer un Produit",
    prod_lbl_cod_barras: "Code-barres",
    prod_ph_cod_barras: "Scannez ou saisissez le code",
    prod_lbl_origem_cad: "Origine de l'Enregistrement",
    prod_opt_com_nf: "Entrée par Facture (Bloque les Prix)",
    prod_opt_sem_nf: "Produit Artisanal / Sans Facture (Libère les Prix)",
    prod_lbl_nome: "Nom du Produit",
    prod_ph_nome: "Ex : Brique en Terre Cuite",
    prod_lbl_fornecedor: "Fournisseur",
    prod_lbl_categoria: "Catégorie / Rayon",
    prod_opt_carregando_cat: "Chargement des catégories...",
    prod_lbl_tipo_venda: "Type de Vente",
    prod_opt_unidade: "Unité",
    prod_opt_granel: "En Vrac / Au Poids",
    prod_lbl_validade: "Date d'Expiration",
    prod_btn_confirmar: "Confirmer l'Opération",
    prod_titulo_artesanal: "💰 Valeurs & Stock Initial (Artisanal)",
    prod_lbl_preco_custo: "Prix d'Achat",
    prod_lbl_preco_venda: "Prix de Vente",
    prod_lbl_qtd_entrada: "Qté Entrée",
    prod_lbl_margem: "Marge Bénéficiaire Actuelle :",
    prod_titulo_vitrine: "📷 Vitrine du Produit",
    prod_txt_sem_foto: "Sélectionnez un produit dans le catalogue ou joignez une photo",
    prod_btn_anexar_foto: "📁 Joindre / Changer la Photo",
    prod_titulo_farmacia: "💊 Données Réglementaires (Santé / ANSM)",
    prod_lbl_principio: "Principe Actif (DCI)",
    prod_lbl_reg_ms: "N° Autorisation (AMM)",
    prod_ph_reg_ms: "13 chiffres",
    prod_lbl_tarja: "Type d'Ordonnance / Étiquette",
    prod_opt_mip: "Vente Libre (Automédication)",
    prod_opt_vermelha: "Liste I / II (Sans Rétention)",
    prod_opt_retencao: "Ordonnance Sécurisée (Avec Rétention)",
    prod_opt_preta: "Stupéfiants / Contrôlé",
    prod_lbl_lote: "Lot",
    prod_lbl_pmc: "Prix Max Conseillé",
    prod_cat_titulo: "::: CRUD CATÉGORIE :::",
    prod_cat_lbl_nome: "NOM DU RAYON / CATÉGORIE :",
    prod_cat_ph_nome: "Ex : ÉLECTRICITÉ, PEINTURES",
    prod_cat_btn_nova: "Nouvelle Catégorie",
    prod_cat_btn_confirmar: "Confirmer en Mémoire",
    prod_cat_btn_excluir: "Supprimer la Catégorie",
    prod_titulo_catalogo: "📦 Catalogue de Produits par Fournisseur",
    prod_th_nome_cod: "📦 Nom / Description [Code-barres]",
    prod_th_estoque: "Stock Actuel",
    prod_vit_titulo: "🔍 Vitrine Rapide par Catégorie / Rayon",
    prod_vit_ph_filtro: "Saisissez la catégorie ou le produit (Ex : Cyclisme, Vélo)...",
    prod_vit_carregando: "Chargement de la vitrine...",
    prod_apv_titulo: "🏷️ APV - Modification du Prix de Vente",
    prod_apv_lbl_doc: "1. N° Autorisation Direction",
    prod_apv_th_prod: "Produit",
    prod_apv_th_custo: "Coût (Fixe)",
    prod_apv_th_atual: "Prix Actuel",
    prod_apv_th_novo: "Nouveau Prix",
    prod_apv_aviso: "* Le coût et le stock restent verrouillés. Remplissez uniquement les articles à réajuster.",
    prod_apv_btn_processar: "✅ Traiter l'APV",
    arv_btn_alterar: "Modifier",
    arv_btn_excluir: "Supprimer",
    arv_btn_foto: "Photo",
    arv_btn_voltar: "Retour",
    prod_titulo_alt: "Modifier le Produit",
    prod_titulo_vis: "Visualisation du Produit",
    prod_cat_titulo_edit: "::: MODIFIER CATÉGORIE :::",
    prod_cat_titulo_nova: "::: NOUVELLE CATÉGORIE :::",
    arv_sem_codigo: "Sans Code",
    arv_estoque: "Stock :",
    arv_validade: "Expiration :",
    arv_nao_informada: "Non Renseignée",
    arv_entrada: "Entrée :",
    arv_custo: "Coût :",
    arv_venda: "Vente :",
    arv_margem: "Marge :",
    prod_vit_vazio: "Aucun produit trouvé pour",
    apv_vazio: "Aucun produit trouvé.",
    apv_cod: "Cód :",
	
	// =========================================================================
	    // 9. TABLE DE NÉGOCIATION / CLÔTURE FINANCIÈRE
	    // =========================================================================
	    fin_titulo_mesa: "💰 TABLE DE NÉGOCIATION - CLÔTURE",
	    fin_lbl_meio_recebimento: "Moyen de Paiement",
	    fin_opt_dinheiro: "💸 Espèces Comptant",
	    fin_opt_pix: "⚡ Virement Instantané / PIX",
	    fin_opt_debito: "💳 Carte de Débit",
	    fin_opt_credito: "💳 Carte de Crédit",
	    fin_opt_crediario: "📓 À Crédit (Compte Courant)",
	    fin_lbl_bandeira: "Réseau / Marque",
	    fin_lbl_parcelas: "Nb Échéances",
	    fin_opt_1x: "1x (Comptant)",
	    fin_lbl_inpc: "Taux Annuel (%)",
	    fin_lbl_final_cartao: "4 Derniers Chiffres",
	    fin_lbl_primeiro_venc: "📅 Suggestion 1ère Échéance",
	    fin_lbl_autorizacao: "Autorisation",
	    fin_ph_codigo: "Code",
	    fin_lbl_nsu: "Identifiant (NSU)",
	    fin_ph_nsu: "Numéro NSU",
	    fin_titulo_ajuste_venc: "📅 Ajustement des Échéances Individuelles",
	    fin_th_parc: "Éch.",
	    fin_th_calendario: "Calendrier Libre",
	    fin_th_valor: "Montant",
	    fin_lbl_valor_liquido: "Montant Net à Payer :",
	    fin_btn_calcular: "🧮 Calculer",
	    fin_btn_confirmar: "🤝 Confirmer",
	    fin_txt_parcela_de: "de",
	    fin_txt_desconto_de: "Remise de",
	    fin_legenda_debito: "Carte de Débit Comptant",
	    fin_legenda_pix: "⚡ Virement PIX Comptant",
	    fin_prompt_desconto: "Saisissez le montant de la REMISE en € :\n(Prix actuel de la commande : €",
	    fin_alert_sucesso: "✅ Facturation Terminée avec Succès !\nÉchéancier enregistré dans les Comptes Clients.",
	    fin_alert_erro: "❌ Erreur lors de l'envoi des données au serveur.",
	    fin_title_minimizar: "Réduire",
	    fin_title_maximizar: "Agrandir",

	    // =========================================================================
	    // 10. COMPTOIR DE VENTES (PDV / SORTIES)
	    // =========================================================================
	    vnd_subtitulo: "Comptoir de Ventes Intelligent",
	    vnd_lbl_status_carrinho: "Statut du Panier :",
	    vnd_status_sem_pedido: "AUCUNE COMMANDE",
	    vnd_titulo_produtos: "🌳 1. Produits",
	    vnd_lbl_itens: "articles",
	    vnd_lbl_qtde: "Qté",
	    vnd_lbl_nota_fiscal: "FACTURE",
	    vnd_lbl_serie: "SÉRIE",
	    vnd_carregando_catalogo: "Chargement du catalogue produits...",
	    vnd_nenhum_produto: "Aucun produit sélectionné",
	    vnd_clique_marca: "Cliquez sur une marque pour activer le bouton.",
	    vnd_btn_mover: "Déplacer ➡️",
	    vnd_titulo_cupom: "2. Articles du Ticket",
	    vnd_th_descricao: "Description du Produit",
	    vnd_th_subtotal: "Sous-total",
	    vnd_mesa_vazia: "Table vide. En attente d'articles...",
	    vnd_total_geral: "Total Général de la Commande :",

	    // =========================================================================
	    // 11. MENU CRUD DE LA CAISSE
	    // =========================================================================
	    cx_titulo_crud: "::: CRUD CAISSE :::",
	    cx_btn_orcamento: "Devis (F2)",
	    cx_btn_fechar_pedido: "Clôturer Commande (F10)",
	    cx_btn_limpar_cupom: "Vider le Ticket",
	    cx_btn_pesquisa_carrinho: "Rechercher Panier",
	    cx_btn_confirmar_faturamento: "Confirmer Facturation (F10)",

	    // =========================================================================
	    // 12. TAXES ET CLIENTS À LA SORTIE
	    // =========================================================================
	    imp_vnd_titulo: "🧾 Taxes et Clients (Glissez-moi)",
	    imp_vnd_lbl_cliente: "Sélectionner un Client pour la Commande",
	    imp_vnd_opt_cliente: "-- Choisissez un Client --",
	    imp_vnd_lbl_transp: "Sélectionner un Transporteur",
	    imp_vnd_opt_transp: "-- Choisissez un Transporteur --",
	    imp_vnd_lbl_aliq_icms: "Taux TVA / ICMS (%)",
	    imp_vnd_lbl_bc_st: "Base de Calcul ICMS ST",
	    imp_vnd_lbl_vl_st: "Montant ICMS ST",
	    imp_vnd_lbl_frete: "Frais de Transport (+)",
	    imp_vnd_lbl_seguro: "Montant Assurance (+)",
	    imp_vnd_lbl_desconto: "Remise (-)",
	    imp_vnd_lbl_outras: "Autres Frais Accessoires (+)",
	    imp_vnd_lbl_ipi: "Montant IPI / Taxe (+)",
	    imp_vnd_lbl_total_nf: "Valeur Totale de la Facture",
	    imp_vnd_btn_fechar: "Fermer la Fenêtre",
	
		// =========================================================================
		   // 13. MODULE TICKET & CLÔTURE & RETOUR & PANIER
		   // =========================================================================
		   cup_alert_prod_invalido: "Produit invalide.",
		   cup_alert_qtd_invalida: "Quantité invalide.",
		   cup_status_andamento: "1 - EN COURS",
		   cup_alert_selecione_arvore: "Cliquez d'abord sur une déclinaison de produit dans l'arbre central !",
		   cup_alert_erro_salvar: "Erreur lors de l'enregistrement de l'article dans le panier.",
		   cup_alert_erro_comunicacao: "Impossible de communiquer avec le serveur.",
		   cup_alert_sem_pedido_andamento: "Il n'y a aucune commande en cours.",
		   cup_alert_num_nao_gerado: "Le numéro de commande n'a pas été généré.",
		   cup_confirma_pendente_1: "Voulez-vous laisser la commande",
		   cup_confirma_pendente_2: "en attente ?",
		   cup_status_pendente: "1 - En attente",
		   cup_alert_mantido_pendente_1: "Commande",
		   cup_alert_mantido_pendente_2: "maintenue en attente dans la base de données.",

		   fec_alert_carrinho_vazio: "Le panier est vide !",
		   fec_alert_erro_num_pedido: "❌ Erreur Critique : Le numéro de commande n'a pas été généré par le système.",
		   fec_alert_sucesso: "✅ Facturation Terminée avec Succès !\n📄 Prochaine Facture Synchronisée.",
		   fec_alert_erro_req: "❌ Erreur réelle lors de la requête :",
		   fec_alert_falha_faturar: "Échec de la facturation : erreur de synchronisation des clés avec la base de données. Vérifiez les journaux.",
		   fec_sem_nome: "Sans Nom",
		   fec_opt_sem_frete_balcao: "-- Sans Transport / Retrait au Comptoir --",

		   dev_btn_lixeira: "🗑 Envoyer à la Corbeille",
		   dev_btn_confirmar: "↩ Confirmer le Retour",
		   dev_confirma_lixeira_1: "🗑 Voulez-vous envoyer cette Commande RETOURNÉE",
		   dev_confirma_lixeira_2: "vers la Corbeille Générale ?",
		   dev_alert_sessao_invalida: "Session invalide. Veuillez vous reconnecter.",
		   dev_alert_lixeira_sucesso: "✅ Commande retournée envoyée vers la Corbeille Générale avec succès !",
		   dev_alert_lixeira_erro: "❌ Échec de l'envoi vers la corbeille :",
		   dev_alert_selecione_pedido: "Sélectionnez une commande avant d'effectuer l'opération.",
		   dev_alert_sem_produtos: "Aucun produit valide trouvé pour traiter le retour.",
		   dev_alert_sem_ids: "Aucun ID valide n'a été trouvé pour le retour.",
		   dev_confirma_lote_1: "Confirmez-vous le RETOUR TOTAL de ce lot avec",
		   dev_confirma_lote_2: "produit(s) ?",
		   dev_lbl_pedido: "Commande :",
		   dev_confirma_lote_3: "Le stock sera réintégré et la comptabilité sera marquée comme retournée.",
		   dev_erro_itens: "Erreur lors du retour des articles.",
		   dev_erro_financeiro: "Stock réintégré, mais échec dans les Comptes Clients.",
		   dev_alert_sucesso: "✅ Retour effectué avec succès !\nStock et Comptes Clients mis à jour.",
		   dev_alert_falha: "Échec du retour :",

		   car_confirma_exc_1: "Confirmez-vous la suppression COMPLÈTE du lot",
		   car_confirma_exc_2: "CETTE OPTION EST IRRÉVERSIBLE.",
		   car_painel_titulo: "Panneau de Gestion des Commandes",
		   car_btn_imprimir_pdf: "Imprimer PDF",
		   car_lbl_selecione_pedido: "Sélectionnez la Commande Enregistrée sur la Période :",
		   car_opt_aguardando: "En attente de sélection...",
		   car_th_preco: "Prix",
		   car_th_situacao: "Statut (C/C)",
		   car_btn_confirmar_dev: "🔄 Confirmer le Retour des Articles Sélectionnés",
		   car_opt_selecione_abaixo: "-- Sélectionnez la Commande Ci-dessous --",
		   car_opt_nenhum_periodo: "Aucune commande sur la période",
		   car_status_faturado: "🟢 Facturé",
		   car_status_pendente: "🟡 En attente",
		   car_status_devolucao: "🔴 Retour",
		   car_abrev_nf: "Fact :",
		   car_sem_nf: "Sans Facture",
		   car_consumidor_geral: "Consommateur Général",
		   car_btn_excluir_lote: "Supprimer le Lot",
		   car_btn_devolver_lote: "Retourner le Lot",
		   car_lbl_cliente_lote: "Client du Lot :",
		   car_lbl_valor_lote: "VALEUR DU LOT EN BASE :",
		   car_st_0: "0 - Devis",
		   car_st_1: "1 - Facturé",
		   car_st_2: "2 - Retour",
		   car_st_desc: "Statut non identifié",
		   car_alert_lote_removido: "Lot en attente supprimé avec succès !",
		   
		    // =========================================================================
		       // 14. FINANCE : COMPTES FOURNISSEURS & COMPTES CLIENTS
		       // =========================================================================
		       cp_titulo: "💰 Comptes Fournisseurs (À Payer)",
		       cp_subtitulo: "Historique financier — Sistema Magia",
		       cp_card_aberto: "En Cours",
		       cp_card_vincendo: "À Échoir Aujourd'hui",
		       cp_card_vencido: "Échu / En Retard",
		       cp_card_pago: "Payé",
		       cp_card_cancelado: "Annulé",
		       cp_opt_todas: "Toutes les situations",
		       cp_opt_a_vencer: "À Échoir",
		       cp_opt_vincendo: "Échoit Aujourd'hui",
		       cp_opt_vencido: "Échu",
		       cp_opt_pago: "Payé",
		       cp_opt_cancelado: "Annulé",
		       cp_painel_titulo: "🌳 Historique des Titres",
		       cp_alert_erro_carregar: "Impossible de charger les Comptes Fournisseurs.",
		       cp_nenhum_titulo: "Aucun titre trouvé.",
		       cp_abrev_nf: "Fact.",
		       cp_lbl_saldo: "Solde :",
		       cp_btn_confirmar_pag: "Confirmer le paiement",
		       cp_alert_sem_saldo: "Ce titre n'a aucun solde à payer.",
		       cp_confirma_pag: "Confirmez-vous le paiement de ce titre ?",
		       cp_lbl_valor: "Montant :",
		       cp_alert_pag_sucesso: "✅ Paiement confirmé avec succès.",
		       cp_alert_pag_erro: "Impossible de confirmer le paiement.",
		       cp_confirma_exc_pago: "Confirmez-vous la suppression définitive de ce titre payé ?",
		       cp_alert_exc_sucesso: "✅ Titre payé supprimé avec succès.",
		       cp_alert_exc_erro: "Impossible de supprimer le titre.",

		       cr_titulo: "💰 COMPTES CLIENTS (À RECEVOIR)",
		       cr_card_recebido: "Encaissé",
		       cr_card_devolvido: "Retourné",
		       cr_opt_devolvido: "Retourné",
		       cr_painel_titulo: "🌳 HISTORIQUE DES TITRES",
		       cr_alert_erro_carregar: "Impossible de charger les Comptes Clients.",
		       cr_btn_excluir: "🗑 Supprimer",
		       cr_confirma_receb: "Confirmez-vous l'encaissement de ce titre ?",

		       // =========================================================================
		       // 15. RAPPORTS DE GESTION & COMPTABILITÉ FISCALE
		       // =========================================================================
		       rel_esc_titulo: "🧾 Comptabilité Fiscale",
		       rel_esc_subtitulo: "Livre Registre de Liquidation des Taxes",
		       rel_esc_btn_gerar: "📊 Générer le Rapport Consolidé (PDF)",
		       rel_esc_btn_voltar: "⬅️ Retour au Menu",
		       rel_esc_info: "Émission par lots via traitement natif 🛡️",
		       rel_esc_alert_periodo: "Veuillez sélectionner la période complète.",
		       rel_esc_alert_ordem: "La date initiale ne peut pas être postérieure à la date finale.",

		       rel_painel_titulo: "📊 Rapports de Gestion (PDF)",
		       rel_painel_subtitulo: "🧾 Modules Fiscaux, Achats & Ventes",
		       rel_sub_entradas: "📥 Panneau de Gestion des Entrées (Factures d'Achat)",
		       rel_sub_saidas: "🛒 Panneau de Gestion des Sorties (Commandes de Vente Caisse)",
		       rel_sub_produtos: "📦 Rapports Produits & Stock",
		       rel_btn_danfe_entrada: "🖨️ Document Consolidé - Entrée de Produits (PDF)",
		       rel_btn_danfe_saida: "🖨️ Document Consolidé - Sortie de Produits (PDF)",
		       rel_btn_voltar_menu: "⬅️ Retour au Menu Principal",

		       rel_prod_btn_mim: "📋 MIM - Carte d'Inventaire des Marchandises",
		       rel_prod_btn_mgc: "📈 MGC - Carte de Gestion des Achats",
		       rel_mim_modal_titulo: "📋 Filtre de l'Inventaire (MIM)",
		       rel_mim_modal_desc: "Sélectionnez les produits à inclure dans le rapport PDF :",
		       rel_mim_com_estoque: "📦 Produits En Stock (> 0)",
		       rel_mim_sem_estoque: "⚠️ Produits Sans Stock (À Zéro)",
		       rel_mim_todos: "📊 Tous les Produits (Complet)",

		       rel_js_buscando_notas: "Recherche des factures dans la base...",
		       rel_js_nenhuma_nota: "-- AUCUNE FACTURE TROUVÉE SUR LA PÉRIODE --",
		       rel_js_selecione_nota: "-- SÉLECTIONNEZ UNE FACTURE --",
		       rel_js_alert_sel_nota: "⚠️ Veuillez sélectionner une Facture dans la liste avant d'imprimer !",
		       rel_js_buscando_pedidos: "Recherche des commandes dans la base...",
		       rel_js_nenhum_pedido: "-- AUCUNE COMMANDE TROUVÉE SUR LA PÉRIODE --",
		       rel_js_selecione_pedido: "-- SÉLECTIONNEZ UNE COMMANDE DE VENTE --",
		       rel_js_alert_sel_pedido: "⚠️ Veuillez sélectionner une Commande de Vente dans la liste avant d'imprimer !",
			   
			   // =========================================================================
			      // 16. CORBEILLE GÉNÉRALE DU SYSTÈME
			      // =========================================================================
			      lix_titulo: "🗑 Corbeille Générale",
			      lix_subtitulo: "Enregistrements supprimés classés par module du système",
			      lix_lbl_de: "Supprimé du :",
			      lix_lbl_ate: "Au :",
			      lix_btn_limpar: "Effacer",
			      lix_pasta_cr: "📁 COMPTES CLIENTS (À RECEVOIR)",
			      lix_pasta_cp: "📁 COMPTES FOURNISSEURS (À PAYER)",
			      lix_pasta_ent: "📁 ENTRÉES DE MARCHANDISES / RETOURS",
			      lix_pasta_sai: "📁 SORTIES / PANIER / RETOURS",
			      lix_itens: "Articles",
			      lix_pasta_vazia: "Dossier vide.",
			      lix_excluido_em: "Supprimé le :",
			      lix_btn_restaurar: "↩ Restaurer",
			      lix_btn_excluir_def: "🗑 Supprimer Définitivement",
			      lix_confirma_restaurar: "Voulez-vous restaurer cet enregistrement dans le système ?",
			      lix_alert_restaurado: "✅ Enregistrement restauré avec succès !",
			      lix_confirma_excluir_def: "ATTENTION : Supprimer définitivement de la corbeille ?",
			      lix_alert_excluido_def: "🗑 Enregistrement supprimé définitivement.",
		
				  // =========================================================================
				     // 17. TÉLÉVERSEMENT D'IMAGES D'INTRODUCTION
				     // =========================================================================
				     mid_titulo: "🖼️ Images d'Introduction",
				     mid_subtitulo: "Panneau Multimédia - Matériaux de Construction",
				     mid_lbl_titulo_img: "TITRE OU DESCRIPTION DE L'IMAGE",
				     mid_ph_titulo_img: "Ex : Bannière Façade du Magasin ou Offre du Mois",
				     mid_lbl_arquivo: "SÉLECTIONNER UN FICHIER (.PNG, .JPG OU .WEBP)",
				     mid_status_nenhuma: "Aucune image sélectionnée.",
				     mid_btn_enviar: "📤 Envoyer et Enregistrer l'Image",
				     mid_btn_voltar: "⬅️ Retour au Menu",
				     mid_lbl_cadastradas: "IMAGES ENREGISTRÉES (ACTIVES AVANT CONNEXION)",
				     mid_galeria_vazia: "Aucune image enregistrée pour le moment.",
					 // =========================================================================
					 // 19. FINITIONS (RAPPORTS ET CORBEILLE)
					 // =========================================================================
					 rel_js_selecione_nota: "-- SÉLECTIONNEZ UNE FACTURE --",
					 lix_btn_voltar: "⬅ Retour",
					 lix_txt_itens: "Éléments",
					 lix_pasta_vazia: "Dossier vide.",
					 lix_txt_excluido_em: "Supprimé le :",
					 lix_btn_restaurar: "↩ Restaurer",
					 lix_btn_excluir_def: "🗑 Supprimer Définitivement",
			  
					 // =========================================================================
					 // 17. UPLOAD DE IMAGENS DE INTRODUÇÃO
					 // =========================================================================
					 mid_titulo: "🖼️ Images d'Introduction",
					 mid_subtitulo: "Panneau Média - Matériaux de Construction",
					 mid_lbl_titulo_img: "TITRE OU DESCRIPTION DE L'IMAGE",
					 mid_ph_titulo_img: "Ex : Bannière Façade du Magasin ou Offre du Mois",
					 mid_lbl_arquivo: "SÉLECTIONNER UN FICHIER (.PNG, .JPG OU .WEBP)",
					 mid_status_nenhuma: "Aucune image sélectionnée.",
					 mid_btn_enviar: "📤 Envoyer et Enregistrer l'Image",
					 mid_btn_voltar: "⬅️ Retour au Menu",
					 mid_lbl_cadastradas: "IMAGES ENREGISTRÉES (ACTIVES AVANT LA CONNEXION)",
					 mid_galeria_vazia: "Aucune image enregistrée pour le moment.",
			  
					 // =========================================================================
					 // 21. AUDIT DES JOURNAUX SYSTÈME
					 // =========================================================================
					 log_titulo: "🗑️ CORBEILLE / AUDIT DES LOGS SYSTÈME",
					 log_ph_busca: "Filtrer par utilisateur, action ou détail...",
					 log_btn_excluir_sel: "🗑️ Supprimer la Sélection",
					 log_btn_atualizar: "🔄 Actualiser",
					 log_btn_esvaziar: "🧹 Vider la Corbeille",
					 log_th_data: "Date / Heure",
					 log_th_status: "Statut",
					 log_th_usuario: "Utilisateur",
					 log_th_acao: "Action / Détail",
					 log_txt_registros: "enregistrement(s)",
					 log_vazio: "🗑️ Corbeille vide. Aucun journal trouvé.",
					 
			     };

		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
		   
