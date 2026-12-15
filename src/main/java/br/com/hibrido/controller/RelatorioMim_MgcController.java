package br.com.hibrido.controller;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.math.RoundingMode;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import br.com.hibrido.model.OrigemSistema;
import br.com.hibrido.model.Produto;
import br.com.hibrido.repository.OrigemSistemaRepository;
import br.com.hibrido.repository.ProdutoRepository;

@RestController
@RequestMapping("/api/relatorios")
@CrossOrigin("*")
public class RelatorioMim_MgcController {
	
	@Autowired
	private OrigemSistemaRepository origemSistemaRepository;
	@Autowired
	private ProdutoRepository produtoRepository;
	
	private void adicionarCabecalhoOrigem(
	        Document document,
	        OrigemSistema origem,
	        Font fontNormal)
	        throws com.lowagie.text.DocumentException {

	    PdfPTable tabelaOrigem = new PdfPTable(1);
	    tabelaOrigem.setWidthPercentage(100);
	    tabelaOrigem.setSpacingAfter(10f);

	    StringBuilder texto = new StringBuilder();

	    texto.append(origem.getNome()).append("\n");

	    texto.append("CPF/CNPJ: ")
	            .append(origem.getCnpj() != null ? origem.getCnpj() : "");

	    if (origem.getInscricaoEstadual() != null
	            && !origem.getInscricaoEstadual().isBlank()) {

	        texto.append("   IE: ")
	                .append(origem.getInscricaoEstadual());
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

	    PdfPCell celula =
	            new PdfPCell(
	                    new Phrase(
	                            texto.toString(),
	                            fontNormal
	                    )
	            );

	    celula.setPadding(8f);
	    celula.setHorizontalAlignment(Element.ALIGN_CENTER);

	    tabelaOrigem.addCell(celula);
	    document.add(tabelaOrigem);
	}

	// ==========================================================
		// 🌳 ENDPOINT 1: MAPA DE INVENTÁRIO DE MERCADORIAS (MIM)
		@GetMapping("/mim")
		public ResponseEntity<byte[]> gerarMim(
				@RequestParam(name = "filtro", defaultValue = "TODOS") String filtro) {

			OrigemSistema origem = origemSistemaRepository.findByOrigemSistemaTrueAndUnidadeAtivaTrue()
					.orElseThrow(() -> new RuntimeException("Nenhuma origem ativa configurada."));

			List<Produto> produtos = produtoRepository.findAll();

			// 🎯 Aplica o filtro de estoque escolhido na tela
			String subtituloFiltro = "TODOS OS PRODUTOS";
			if ("COM_ESTOQUE".equalsIgnoreCase(filtro)) {
				produtos = produtos.stream()
						.filter(p -> p.getEstoqueAtual() > 0)
						.toList();
				subtituloFiltro = "PRODUTOS COM ESTOQUE (> 0)";
			} else if ("SEM_ESTOQUE".equalsIgnoreCase(filtro)) {
				produtos = produtos.stream()
						.filter(p -> p.getEstoqueAtual() <= 0)
						.toList();
				subtituloFiltro = "PRODUTOS SEM ESTOQUE (ZERADOS)";
			}
			try {
				ByteArrayOutputStream out = new ByteArrayOutputStream();
				Document document = new Document(PageSize.A4, 20, 20, 20, 20);
				PdfWriter.getInstance(document, out);

				document.open();

				// Fontes globais declaradas corretamente
				Font fontTitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16, Color.DARK_GRAY);
				Paragraph titulo = new Paragraph("MIM - MAPA DE INVENTÁRIO DE MERCADORIA (" + subtituloFiltro + ")", fontTitulo);
				titulo.setAlignment(Element.ALIGN_CENTER);
				titulo.setSpacingAfter(20);
				document.add(titulo);
			
			

			Font fontHeader = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
			Font fontCorpo = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.DARK_GRAY);

			// 🏢 CABEÇALHO DA ORIGEM ATIVA
			adicionarCabecalhoOrigem(document, origem, fontCorpo);

			PdfPTable table = new PdfPTable(new float[] { 10f, 40f, 15f, 15f, 20f, 15f });
			table.setWidthPercentage(100);
			table.setHeaderRows(1);

			String[] headers = { "ID", "PRODUTO", "ESTOQUE", "CUSTO", "VENDA", "VLR.TOTAL" };

			for (int i = 0; i < headers.length; i++) {
				PdfPCell cell = new PdfPCell(new Phrase(headers[i], fontHeader));
				cell.setBackgroundColor(new Color(46, 125, 50));
				cell.setPadding(8);
				cell.setBorder(PdfPCell.NO_BORDER);

				if (i >= 2) {
					cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
				} else {
					cell.setHorizontalAlignment(Element.ALIGN_LEFT);
				}

				table.addCell(cell);
			}

			Color borderCol = new Color(229, 231, 235);
			// Color cinzaZebra = new Color(249, 250, 251);
			Color cinzaZebra = new Color(220, 224, 230);

			BigDecimal valorPatrimonialTotal = BigDecimal.ZERO;
			boolean alternarCor = true;

			for (Produto p : produtos) {
				// 🎨 Efeito Zebrado: Escolhe a cor do fundo dinamicamente
				Color corFundoLinha = alternarCor ? cinzaZebra : Color.WHITE;
				alternarCor = !alternarCor;

				// 1. ID
				PdfPCell cId = new PdfPCell(new Phrase(String.valueOf(p.getId()), fontCorpo));
				configurarBordaFina(cId, Element.ALIGN_LEFT, borderCol);
				cId.setBackgroundColor(corFundoLinha);
				table.addCell(cId);

				// 2. PRODUTO
				PdfPCell cNome = new PdfPCell(new Phrase(p.getNome(), fontCorpo));
				configurarBordaFina(cNome, Element.ALIGN_LEFT, borderCol);
				cNome.setBackgroundColor(corFundoLinha);
				table.addCell(cNome);

				// 3. ESTOQUE
				BigDecimal qtde = BigDecimal.valueOf(p.getEstoqueAtual());
				PdfPCell cEstoque = new PdfPCell(new Phrase(String.valueOf(qtde), fontCorpo));
				configurarBordaFina(cEstoque, Element.ALIGN_RIGHT, borderCol);
				cEstoque.setBackgroundColor(corFundoLinha);
				table.addCell(cEstoque);

				// 4. CUSTO
				BigDecimal custo = p.getPrecoCusto() != null ? p.getPrecoCusto() : BigDecimal.ZERO;
				PdfPCell cCusto = new PdfPCell(new Phrase("R$ " + String.format("%.2f", custo), fontCorpo));
				configurarBordaFina(cCusto, Element.ALIGN_RIGHT, borderCol);
				cCusto.setBackgroundColor(corFundoLinha);
				table.addCell(cCusto);

				// 5. VENDA
				BigDecimal venda = p.getPrecoVenda() != null ? p.getPrecoVenda() : BigDecimal.ZERO;
				PdfPCell cVenda = new PdfPCell(new Phrase("R$ " + String.format("%.2f", venda), fontCorpo));
				configurarBordaFina(cVenda, Element.ALIGN_RIGHT, borderCol);
				cVenda.setBackgroundColor(corFundoLinha);
				table.addCell(cVenda);

				// 6. VLR.TOTAL
				BigDecimal totalItem = qtde.multiply(custo);
				valorPatrimonialTotal = valorPatrimonialTotal.add(totalItem);

				PdfPCell cTotal = new PdfPCell(new Phrase("R$ " + String.format("%.2f", totalItem), fontCorpo));
				configurarBordaFina(cTotal, Element.ALIGN_RIGHT, borderCol);
				cTotal.setBackgroundColor(corFundoLinha);
				table.addCell(cTotal);
			}

			document.add(table);

			Font fontTotal = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, new Color(198, 40, 40));
			Paragraph totalGeral = new Paragraph(
					"\n💰 VALOR PATRIMONIAL TOTAL EM ESTOQUE: R$ " + String.format("%.2f", valorPatrimonialTotal),
					fontTotal);
			totalGeral.setAlignment(Element.ALIGN_RIGHT);
			document.add(totalGeral);

			document.close();

			HttpHeaders headersHttp = new HttpHeaders();
			headersHttp.setContentType(MediaType.APPLICATION_PDF);
			headersHttp.setContentDispositionFormData("filename", "Mapa_Inventario_Mercadorias.pdf");

			return new ResponseEntity<>(out.toByteArray(), headersHttp, HttpStatus.OK);

		} catch (Exception e) {
			e.printStackTrace();
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
			
	}
	private void configurarBordaFina(PdfPCell cell, int alinhamento, Color corFundo, Color corBorda) {
		cell.setHorizontalAlignment(alinhamento);
		cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
		cell.setPadding(6f);
		cell.setBackgroundColor(corFundo);
		cell.setBorderColor(corBorda);
		cell.setBorderWidth(0.5f);
	}
	
	
	private void configurarBordaFina(
	        PdfPCell celula,
	        int alinhamento,
	        Color borda) {

	    celula.setPadding(6f);
	    celula.setHorizontalAlignment(alinhamento);
	    celula.setBorder(PdfPCell.BOTTOM);
	    celula.setBorderColor(borda);
	    celula.setBorderWidth(0.5f);
	}
	
	// ==========================================================
		// 📈 ENDPOINT 2: MAPA GERENCIAL DE COMPRAS (MGC)
		// ==========================================================
		@GetMapping("/mgc")
		public ResponseEntity<byte[]> gerarMgc() {
			OrigemSistema origem = origemSistemaRepository.findByOrigemSistemaTrueAndUnidadeAtivaTrue()
					.orElseThrow(() -> new RuntimeException("Nenhuma origem ativa configurada."));

			List<Produto> produtos = produtoRepository.findAll();

			try {
				ByteArrayOutputStream out = new ByteArrayOutputStream();
				Document document = new Document(PageSize.A4, 20, 20, 20, 20);
				PdfWriter.getInstance(document, out);

				document.open();

				Font fontTitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16, Color.DARK_GRAY);
				Paragraph titulo = new Paragraph("📈 MGC - MAPA GERENCIAL DE COMPRAS (MARGENS DE LUCRO)", fontTitulo);
				titulo.setAlignment(Element.ALIGN_CENTER);
				titulo.setSpacingAfter(20);
				document.add(titulo);

				PdfPTable table = new PdfPTable(new float[] { 25f, 25f, 12f, 13f, 13f, 12f });
				table.setWidthPercentage(100);

				Font fontHeader = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
				String[] headers = { "PRODUTO", "FORNECEDOR", "P. CUSTO", "P. VENDA", "LUCRO (R$)", "MARGEM %" };

				Font fontCorpo = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.DARK_GRAY);

				adicionarCabecalhoOrigem(document, origem, fontCorpo);

				for (int i = 0; i < headers.length; i++) {
					PdfPCell cell = new PdfPCell(new Phrase(headers[i], fontHeader));
					cell.setBackgroundColor(new Color(2, 136, 209)); // Azul Gerencial
					cell.setPadding(8);
					cell.setBorder(PdfPCell.NO_BORDER);

					if (i >= 2 && i <= 4)
						cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
					else if (i == 5)
						cell.setHorizontalAlignment(Element.ALIGN_CENTER);
					else
						cell.setHorizontalAlignment(Element.ALIGN_LEFT);

					table.addCell(cell);
				}

				// Font fontCorpo1 = FontFactory.getFont(FontFactory.HELVETICA, 9,
				// Color.DARK_GRAY);
				Color borderCol = new Color(229, 231, 235);
				Color cinzaZebra = new Color(249, 250, 251);

				boolean alternarCor = false;

				for (Produto p : produtos) {
					// 🎨 Efeito Zebrado: Escolhe a cor do fundo dinamicamente
					Color corFundoLinha = alternarCor ? cinzaZebra : Color.WHITE;
					alternarCor = !alternarCor;

					// Nome do Produto
					PdfPCell cNome = new PdfPCell(new Phrase(p.getNome(), fontCorpo));
					configurarBordaFina(cNome, Element.ALIGN_LEFT, corFundoLinha, borderCol);
					table.addCell(cNome);

					// Fornecedor Vinculado
					
					String nomeForn = (p.getFornecedor() != null && p.getFornecedor().getCadastroBase() != null)
					        ? p.getFornecedor().getCadastroBase().getNome()
					        : "---";
					
					
					PdfPCell cForn = new PdfPCell(new Phrase(nomeForn, fontCorpo));
					configurarBordaFina(cForn, Element.ALIGN_LEFT, corFundoLinha, borderCol);
					table.addCell(cForn);

					// Valores Financeiros Básicos
					BigDecimal custo = (p.getPrecoCusto() != null) ? p.getPrecoCusto() : BigDecimal.ZERO;
					BigDecimal venda = (p.getPrecoVenda() != null) ? p.getPrecoVenda() : BigDecimal.ZERO;

					PdfPCell cCusto = new PdfPCell(new Phrase("R$ " + String.format("%.2f", custo), fontCorpo));
					configurarBordaFina(cCusto, Element.ALIGN_RIGHT, corFundoLinha, borderCol);
					table.addCell(cCusto);

					PdfPCell cVenda = new PdfPCell(new Phrase("R$ " + String.format("%.2f", venda), fontCorpo));
					configurarBordaFina(cVenda, Element.ALIGN_RIGHT, corFundoLinha, borderCol);
					table.addCell(cVenda);

					// Cálculo do Lucro em Reais
					BigDecimal lucroReais = venda.subtract(custo);
					PdfPCell cLucro = new PdfPCell(new Phrase("R$ " + String.format("%.2f", lucroReais), fontCorpo));
					configurarBordaFina(cLucro, Element.ALIGN_RIGHT, corFundoLinha, borderCol);
					table.addCell(cLucro);

					// Cálculo da Margem Percentual (Com tratamento contra divisão por zero)
					String margemPercentual = "0.00%";
					if (custo.compareTo(BigDecimal.ZERO) > 0) {
						BigDecimal margem = lucroReais.divide(custo, 4, RoundingMode.HALF_UP)
								.multiply(BigDecimal.valueOf(100));
						margemPercentual = margem.setScale(2, RoundingMode.HALF_UP).toString() + "%";
					}

					PdfPCell cellMargem = new PdfPCell(new Phrase(margemPercentual, fontCorpo));
					configurarBordaFina(cellMargem, Element.ALIGN_CENTER, corFundoLinha, borderCol);
					table.addCell(cellMargem);
				}

				document.add(table);
				document.close();

				HttpHeaders headersHttp = new HttpHeaders();
				headersHttp.setContentType(MediaType.APPLICATION_PDF);
				headersHttp.setContentDispositionFormData("filename", "Mapa_Gerencial_Compras.pdf");

				return new ResponseEntity<>(out.toByteArray(), headersHttp, HttpStatus.OK);

			} catch (Exception e) {
				e.printStackTrace();
				return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
			}
		}

	
	

}
