package br.com.hibrido.controller;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;

import br.com.hibrido.model.*;
import br.com.hibrido.repository.*;

@RestController
@RequestMapping("/api/relatorios")
@CrossOrigin("*")
public class RelatorioEntradaController {

    @Autowired
    private EntradaRepository entradaRepository;

    @Autowired
    private EntradaImpostosRepository impostosRepository;

    @Autowired
    private EntradaProdutosRepository entradaProdutosRepository;

    @Autowired
    private OrigemSistemaRepository origemSistemaRepository;
    
    
    
 // ==========================================================
 	// 🖨️ ENDPOINT 3: DANFE CONSOLIDADA DE ENTRADA
 	// ==========================================================
 	@GetMapping("/danfe/{id}")
 	public ResponseEntity<byte[]> gerarDanfeConsolidada(@PathVariable Long id) {
 		try {
 			// Busca os registros amarrados pelo ID no MySQL
 			Entrada entrada = entradaRepository.findById(id)
 					.orElseThrow(() -> new RuntimeException("Nota Fiscal não encontrada"));

 			EntradaImpostos impostos = impostosRepository.findByEntrada_Id(id).orElse(new EntradaImpostos());

 			List<EntradaProdutos> produtos = entradaProdutosRepository.findByEntradaId(id);

 			// Coleta os dados dinâmicos da empresa ativa na tabela origem_sistema
 			OrigemSistema matriz = origemSistemaRepository.findAll().stream()
 					.filter(o -> o.getOrigemSistema() != null && o.getOrigemSistema()).findFirst()
 					.orElse(new OrigemSistema());

 			Document document = new Document(PageSize.A4, 20, 20, 20, 20);
 			ByteArrayOutputStream baos = new ByteArrayOutputStream();
 			PdfWriter.getInstance(document, baos);

 			document.open();

 			Font fontSubtitulos = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
 			Font fontDadosNormal = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.DARK_GRAY);
 			Font fontDadosNegrito = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.DARK_GRAY);

 			// 1. Bloco de Cabeçalho: Matriz + Detalhes da DANFE
 			PdfPTable tabelaCabecalho = new PdfPTable(2);
 			tabelaCabecalho.setWidthPercentage(100);
 			tabelaCabecalho.setWidths(new float[] { 60f, 40f });
 			tabelaCabecalho.setSpacingAfter(15f);

 			StringBuilder txtEmpresa = new StringBuilder();
 			txtEmpresa.append(
 					matriz.getNome() != null ? matriz.getNome().toUpperCase() : "SISTEMA HÍBRIDO MATERIAL CONSTRUÇÃO")
 					.append("\n");
 			txtEmpresa.append("CNPJ: ").append(matriz.getCnpj() != null ? matriz.getCnpj() : "26.461.699/0001-23")
 					.append("\n");
 			txtEmpresa.append("Endereço: ")
 					.append(matriz.getLogradouro() != null ? matriz.getLogradouro() : "Rua Quirino dos Santos, 430")
 					.append("\n");
 			txtEmpresa.append("Cidade: ").append(matriz.getCidade() != null ? matriz.getCidade() : "Curitiba")
 					.append(" / ").append(matriz.getUf() != null ? matriz.getUf() : "PR").append("\n");
 			txtEmpresa.append("E-mail: ")
 					.append(matriz.getEmail() != null ? matriz.getEmail() : "josegouveadepaula@gmail.com");

 			PdfPCell celEmpresa = new PdfPCell(new Phrase(txtEmpresa.toString(), fontDadosNormal));
 			celEmpresa.setPadding(10f);
 			celEmpresa.setBorderColor(new Color(209, 213, 219));
 			celEmpresa.setBorderWidth(0.5f);
 			tabelaCabecalho.addCell(celEmpresa);

 			StringBuilder txtDanfe = new StringBuilder();
 			txtDanfe.append("DANFE CONSOLIDADA\n");
 			txtDanfe.append("Doc. Auxiliar de Entrada\n\n");
 			txtDanfe.append("Nº NOTA: ").append(entrada.getNumeroNota()).append("\n");
 			txtDanfe.append("SÉRIE: ").append(entrada.getSerie() != null ? entrada.getSerie() : "001").append("\n");
 			txtDanfe.append("RECEBIMENTO: ").append(entrada.getDataRecebimento());

 			PdfPCell celDanfe = new PdfPCell(new Phrase(txtDanfe.toString(), fontDadosNegrito));
 			celDanfe.setPadding(10f);
 			celDanfe.setHorizontalAlignment(Element.ALIGN_RIGHT);
 			celDanfe.setBorderColor(new Color(209, 213, 219));
 			celDanfe.setBorderWidth(0.5f);
 			tabelaCabecalho.addCell(celDanfe);
 			document.add(tabelaCabecalho);

 			// 2. Quadro da Chave de Acesso
 			PdfPTable tabelaChave = new PdfPTable(1);
 			tabelaChave.setWidthPercentage(100);
 			tabelaChave.setSpacingAfter(15f);

 			PdfPCell celChaveTitulo = new PdfPCell(
 					new Phrase("CHAVE DE ACESSO REGISTRADA (44 DÍGITOS)", fontSubtitulos));
 			celChaveTitulo.setBackgroundColor(new Color(46, 125, 50));
 			celChaveTitulo.setPadding(4f);
 			celChaveTitulo.setBorder(PdfPCell.NO_BORDER);
 			tabelaChave.addCell(celChaveTitulo);

 			String chave = entrada.getChaveAcesso() != null ? entrada.getChaveAcesso() : "Não Informada";
 			PdfPCell celChaveValor = new PdfPCell(
 					new Phrase(chave, FontFactory.getFont(FontFactory.COURIER, 11, Color.DARK_GRAY)));
 			celChaveValor.setPadding(8f);
 			celChaveValor.setBorderColor(new Color(226, 232, 240));
 			celChaveValor.setBorderWidth(0.5f);
 			celChaveValor.setBackgroundColor(new Color(248, 250, 252));
 			tabelaChave.addCell(celChaveValor);

 			// 3. Quadro de Impostos e Totais (Tabela entrada_impostos)
 			PdfPTable tabelaImpostos = new PdfPTable(6);
 			tabelaImpostos.setWidthPercentage(100);
 			tabelaImpostos.setSpacingAfter(15f);

 			String[] titulosImpostos = { "BASE ICMS", "VALOR ICMS", "VLR FRETE", "VLR SEGURO", "DESCONTO",
 					"TOTAL NOTA" };
 			String[] valoresImpostos = {
 					"R$ " + (impostos.getBaseCalculoIcms() != null
 							? String.format("%.2f", impostos.getBaseCalculoIcms())
 							: "0,00"),
 					"R$ " + (impostos.getValorIcms() != null ? String.format("%.2f", impostos.getValorIcms()) : "0,00"),
 					"R$ " + (impostos.getValorFrete() != null ? String.format("%.2f", impostos.getValorFrete())
 							: "0,00"),
 					"R$ " + (impostos.getValorSeguro() != null ? String.format("%.2f", impostos.getValorSeguro())
 							: "0,00"),
 					"R$ " + (impostos.getValorDesconto() != null ? String.format("%.2f", impostos.getValorDesconto())
 							: "0,00"),
 					"R$ " + (impostos.getValorTotalNota() != null ? String.format("%.2f", impostos.getValorTotalNota())
 							: "0,00") };

 	
 			
 			
 			for (int i = 0; i < 6; i++) {
 				String contCel = titulosImpostos[i] + "\n" + valoresImpostos[i];
 				PdfPCell celImposto = new PdfPCell(new Phrase(contCel, fontDadosNegrito));
 				celImposto.setPadding(8f);
 				celImposto.setHorizontalAlignment(Element.ALIGN_RIGHT);
 				celImposto.setBorderWidth(0.5f);

 				if (i == 5) { // Destaque Verde suave para o Valor Total da Nota
 					celImposto.setBackgroundColor(new Color(240, 253, 244));
 					celImposto.setBorderColor(new Color(187, 247, 208));
 				} else {
 					celImposto.setBackgroundColor(new Color(248, 250, 252));
 					celImposto.setBorderColor(new Color(226, 232, 240));
 				}
 				tabelaImpostos.addCell(celImposto);
 			}
 			document.add(tabelaImpostos);

 			// 4. Grid de Materiais Lançados (Tabela entrada_produtos)
 			PdfPTable tabelaProdutos = new PdfPTable(new float[] { 15f, 45f, 20f, 20f });
 			tabelaProdutos.setWidthPercentage(100);

 			String[] colunasGrid = { "ID PROD", "DESCRIÇÃO DO ITEM", "QTD ENTRADA", "PREÇO CUSTO" };
 			for (int i = 0; i < 4; i++) {
 				PdfPCell th = new PdfPCell(new Phrase(colunasGrid[i], fontSubtitulos));
 				th.setBackgroundColor(new Color(46, 125, 50)); // Verde do cabeçalho
 				th.setPadding(8f);
 				th.setBorder(PdfPCell.NO_BORDER);
 				if (i >= 2)
 					th.setHorizontalAlignment(Element.ALIGN_RIGHT);
 				tabelaProdutos.addCell(th);
 			}

 			boolean alternarCor = false;
 			Color cinzaZebra = new Color(249, 250, 251);
 			Color cinzaBordaLinha = new Color(229, 231, 235);

 			for (EntradaProdutos prod : produtos) {
 				Color corFundoLinha = alternarCor ? cinzaZebra : Color.WHITE;
 				alternarCor = !alternarCor;

 				// ID do Produto
 				PdfPCell cId = new PdfPCell(
 						new Phrase(String.valueOf(prod.getProduto() != null ? prod.getProduto().getId() : "S/I"),
 								fontDadosNormal));
 				configurarBordaFinaBase(cId, Element.ALIGN_LEFT, corFundoLinha, cinzaBordaLinha);
 				tabelaProdutos.addCell(cId);

 				// Descrição puxando o nome real da Entidade Produto
 				String nomeProd = (prod.getProduto() != null && prod.getProduto().getNome() != null)
 						? prod.getProduto().getNome()
 						: "Produto Código: " + prod.getId();
 				PdfPCell cDesc = new PdfPCell(new Phrase(nomeProd, fontDadosNormal));
 				configurarBordaFinaBase(cDesc, Element.ALIGN_LEFT, corFundoLinha, cinzaBordaLinha);
 				tabelaProdutos.addCell(cDesc);

 				// Quantidade
 				PdfPCell cQtd = new PdfPCell(new Phrase(String.valueOf(prod.getQuantidade()), fontDadosNormal));
 				configurarBordaFinaBase(cQtd, Element.ALIGN_RIGHT, corFundoLinha, cinzaBordaLinha);
 				tabelaProdutos.addCell(cQtd);

 				// Preço de Custo formatado
 				String precoFormatado = "R$ "
 						+ (prod.getPrecoCusto() != null ? String.format("%.2f", prod.getPrecoCusto()) : "0,00");
 				PdfPCell cPreco = new PdfPCell(new Phrase(precoFormatado, fontDadosNormal));
 				configurarBordaFinaBase(cPreco, Element.ALIGN_RIGHT, corFundoLinha, cinzaBordaLinha);
 				tabelaProdutos.addCell(cPreco);
 			}

 			document.add(tabelaProdutos);
 			document.close();

 			// Envia o array de bytes binários brutos do PDF para o utils.js ler na web
 			byte[] pdfBytes = baos.toByteArray();
 			HttpHeaders headers = new HttpHeaders();
 			headers.setContentType(MediaType.APPLICATION_PDF);
 			headers.setContentDispositionFormData("inline", "DANFE_Consolidada_" + id + ".pdf");

 			return ResponseEntity.ok().headers(headers).body(pdfBytes);

 		} catch (Exception e) {
 			e.printStackTrace();
 			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
 		}
 	}

 	// ==========================================================
 	// 🛠️ ASSINATURAS UNIFICADAS DE DESIGN (SOBRECARGA DE MÉTODOS)
 	// ==========================================================

 	// 1️⃣ Versão Simples (Usada no /mim): Sem fundo alternado
 	private void configurarBordaFina(PdfPCell celula, int alinhamento, Color borda) {
 		celula.setPadding(6f);
 		celula.setHorizontalAlignment(alinhamento);
 		celula.setBorder(PdfPCell.BOTTOM);
 		celula.setBorderColor(borda);
 		celula.setBorderWidth(0.5f);
 	}

 	// 2️⃣ Versão Zebrada (Usada no /mgc): Aceita a cor do fundo dinamicamente!
 	private void configurarBordaFina(PdfPCell celula, int alinhamento, Color fundo, Color borda) {
 		celula.setPadding(6f);
 		celula.setHorizontalAlignment(alinhamento);
 		celula.setBackgroundColor(fundo); // Pinta a linha alternada (Zebra)
 		celula.setBorder(PdfPCell.BOTTOM);
 		celula.setBorderColor(borda);
 		celula.setBorderWidth(0.5f);
 	}

 	// 3️⃣ Mantém a versão antiga caso a DANFE original ainda faça uso dela
 	private void configurarBordaFinaBase(PdfPCell celula, int alinhamento, Color fundo, Color borda) {
 		celula.setPadding(8f);
 		celula.setHorizontalAlignment(alinhamento);
 		celula.setBackgroundColor(fundo);
 		celula.setBorder(PdfPCell.BOTTOM);
 		celula.setBorderColor(borda);
 		celula.setBorderWidth(0.5f);
 	}

 	// ==========================================================
 	// 🔍 ENDPOINT: BUSCA NOTAS POR PERÍODO PARA O DROPDOWN
 	// ==========================================================
 	@GetMapping("/entradas/periodo")
 	public ResponseEntity<List<br.com.hibrido.dto.EntradaPeriodoDTO>> buscarEntradasPorPeriodo(
 			@org.springframework.web.bind.annotation.RequestParam("inicio") String inicioStr,
 			@org.springframework.web.bind.annotation.RequestParam("fim") String fimStr) {
 		try {
 			// Converte as Strings de data que vêm do HTML para LocalDate
 			java.time.LocalDate inicio = java.time.LocalDate.parse(inicioStr);
 			java.time.LocalDate fim = java.time.LocalDate.parse(fimStr);

 			// Executa aquela query JPQL que você tem no EntradaRepository
 			List<br.com.hibrido.dto.EntradaPeriodoDTO> resultados = entradaRepository.buscarEntradasPorPeriodo(inicio,
 					fim);

 			return ResponseEntity.ok(resultados);
 		} catch (Exception e) {
 			e.printStackTrace();
 			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
 		}
 	}

 	private void configurarCelulaGrade(PdfPCell celula, int alinhamento, Color borda) {
 		celula.setPadding(6f);
 		celula.setHorizontalAlignment(alinhamento);
 		celula.setBorder(PdfPCell.BOTTOM); // Linha discreta apenas abaixo do registro
 		celula.setBorderColor(borda);
 		celula.setBorderWidth(0.5f);
 	}

 	private void configurarCelulaZebrada(PdfPCell celula, int alinhamento, Color fundo, Color borda) {
 		celula.setPadding(6f);
 		celula.setHorizontalAlignment(alinhamento);
 		celula.setBackgroundColor(fundo); // Aplica a cor alternada da linha
 		celula.setBorder(PdfPCell.BOTTOM);
 		celula.setBorderColor(borda);
 		celula.setBorderWidth(0.5f);
 	}

 	private void adicionarCabecalhoOrigem(Document document, OrigemSistema origem, Font fontNormal)
 			throws DocumentException {

 		PdfPTable tabelaOrigem = new PdfPTable(1);
 		tabelaOrigem.setWidthPercentage(100);
 		tabelaOrigem.setSpacingAfter(10f);

 		StringBuilder texto = new StringBuilder();

 		texto.append(origem.getNome()).append("\n");

 		texto.append("CNPJ: ").append(origem.getCnpj() != null ? origem.getCnpj() : "");

 		if (origem.getInscricaoEstadual() != null && !origem.getInscricaoEstadual().isBlank()) {

 			texto.append("   IE: ").append(origem.getInscricaoEstadual());
 		}

 		texto.append("\n");

 		if (origem.getLogradouro() != null)
 			texto.append(origem.getLogradouro());

 		if (origem.getNumero() != null)
 			texto.append(", ").append(origem.getNumero());

 		if (origem.getBairro() != null)
 			texto.append(" - ").append(origem.getBairro());

 		texto.append("\n");

 		if (origem.getCidade() != null)
 			texto.append(origem.getCidade());

 		if (origem.getUf() != null)
 			texto.append(" / ").append(origem.getUf());

 		if (origem.getCep() != null)
 			texto.append("   CEP: ").append(origem.getCep());

 		texto.append("\n");

 		if (origem.getTelefone() != null)
 			texto.append("Tel: ").append(origem.getTelefone());

 		if (origem.getEmail() != null)
 			texto.append("   E-mail: ").append(origem.getEmail());

 		PdfPCell celula = new PdfPCell(new Phrase(texto.toString(), fontNormal));

 		celula.setPadding(8f);
 		celula.setHorizontalAlignment(Element.ALIGN_CENTER);

 		tabelaOrigem.addCell(celula);
 		document.add(tabelaOrigem);
 	}



 }

  