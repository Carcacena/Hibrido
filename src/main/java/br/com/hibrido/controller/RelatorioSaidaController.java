package br.com.hibrido.controller;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.util.List;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import br.com.hibrido.model.CadastroBase;
import br.com.hibrido.model.Carrinho;
import br.com.hibrido.model.Cliente;
import br.com.hibrido.model.OrigemSistema;
import br.com.hibrido.repository.CarrinhoRepository;
import br.com.hibrido.repository.OrigemSistemaRepository;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/relatorios")
public class RelatorioSaidaController {

	private final CarrinhoRepository carrinhoRepository;
	private final OrigemSistemaRepository origemSistemaRepository;

	public RelatorioSaidaController(
			CarrinhoRepository carrinhoRepository,
			OrigemSistemaRepository origemSistemaRepository) {
		this.carrinhoRepository = carrinhoRepository;
		this.origemSistemaRepository = origemSistemaRepository;
	}
	@GetMapping("/vendas/periodo")
	public ResponseEntity<List<java.util.Map<String, Object>>> listarVendasPorPeriodo(
			@org.springframework.web.bind.annotation.RequestParam("inicio") String inicio,
			@org.springframework.web.bind.annotation.RequestParam("fim") String fim) {
		try {
			java.time.LocalDateTime dataInicio = java.time.LocalDate.parse(inicio).atStartOfDay();
			java.time.LocalDateTime dataFim = java.time.LocalDate.parse(fim).atTime(23, 59, 59);

			List<Object[]> resultados = carrinhoRepository.buscarVendasPorPeriodo(dataInicio, dataFim);

			List<java.util.Map<String, Object>> resposta = new java.util.ArrayList<>();
			for (Object[] row : resultados) {
				java.util.Map<String, Object> item = new java.util.HashMap<>();
				item.put("numeroNota", row[0]);
				item.put("fornecedorNome", row[1]);
				item.put("valorTotalNota", row[2]);
				resposta.add(item);
			}

			return ResponseEntity.ok(resposta);
		} catch (Exception e) {
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}
	
	
	
	@GetMapping("/danfe-saida/{numeroPedido}")
	public ResponseEntity<byte[]> gerarDanfeSaida(@PathVariable String numeroPedido) {
		try {
			List<Carrinho> itens = null;

			try {
				itens = carrinhoRepository.buscarPedidoComRelacionamentos(numeroPedido);
			} catch (Exception e) {
				System.out.println("Busca direta falhou, tentando tratamento alternativo...");
			}

			if (itens == null || itens.isEmpty()) {
				try {
					Long idLong = Long.parseLong(numeroPedido.trim());
					itens = carrinhoRepository.buscarPedidoComRelacionamentos(String.valueOf(idLong));
				} catch (NumberFormatException nfe) {
					System.out.println("Falha ao converter String para número.");
				}
			}

			if (itens == null || itens.isEmpty()) {
				return new ResponseEntity<>(HttpStatus.NOT_FOUND);
			}

			ByteArrayOutputStream out = new ByteArrayOutputStream();
			Document document = new Document(PageSize.A4, 20, 20, 20, 20);
			PdfWriter.getInstance(document, out);
			document.open();

			Font fontSubtitulos = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
			Font fontDadosNormal = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.DARK_GRAY);
			Font fontDadosNegrito = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.DARK_GRAY);
			Color cinzaBordaElemento = new Color(209, 213, 219);

			Carrinho primeiroItem = itens.get(0);
			Cliente cliente = primeiroItem.getCliente();
			OrigemSistema origem = origemSistemaRepository
					.findByOrigemSistemaTrueAndUnidadeAtivaTrue().orElse(null);

			Integer numeroNotaFiscal = primeiroItem.getNumeroNotaFiscal();
			String serieNota = primeiroItem.getSerie();
			
			PdfPTable tabelaCabecalho = new PdfPTable(new float[] { 65f, 35f });
			tabelaCabecalho.setWidthPercentage(100);
			tabelaCabecalho.setSpacingAfter(8f);

			StringBuilder emitente = new StringBuilder();
			if (origem != null) {
				emitente.append(origem.getNome() != null ? origem.getNome() : "SISTEMA HÍBRIDO").append("\n");
				emitente.append("CPF/CNPJ: ").append(origem.getCnpj() != null ? origem.getCnpj() : "");

				if (origem.getInscricaoEstadual() != null && !origem.getInscricaoEstadual().isBlank()) {
					emitente.append("    IE: ").append(origem.getInscricaoEstadual());
				}

				emitente.append("\n");
				emitente.append("Endereço: ").append(origem.getLogradouro() != null ? origem.getLogradouro() : "")
						.append(", ").append(origem.getNumero() != null ? origem.getNumero() : "");
				emitente.append("\n");
				emitente.append(origem.getBairro() != null ? origem.getBairro() : "").append("    CEP: ")
						.append(origem.getCep() != null ? origem.getCep() : "");
				emitente.append("\n");
				emitente.append(origem.getCidade() != null ? origem.getCidade() : "").append(" / ")
						.append(origem.getUf() != null ? origem.getUf() : "");

				if (origem.getTelefone() != null && !origem.getTelefone().isBlank()) {
					emitente.append("    Fone: ").append(origem.getTelefone());
				}
				if (origem.getEmail() != null && !origem.getEmail().isBlank()) {
					emitente.append("\nE-mail: ").append(origem.getEmail());
				}
			} else {
				emitente.append("Origem do sistema não localizada.");
			}

			PdfPCell celEmitente = new PdfPCell(new Phrase(emitente.toString(), fontDadosNormal));
			celEmitente.setPadding(8f);
			celEmitente.setBorderColor(cinzaBordaElemento);
			celEmitente.setBorderWidth(0.5f);

			String textoDanfe = "DANFE CONSOLIDADA\n"
					+ "Documento Auxiliar - SAÍDA\n\n"
					+ "NF: " + (numeroNotaFiscal != null ? numeroNotaFiscal : "")
					+ "\nSÉRIE: " + (serieNota != null ? serieNota : "")
					+ "\nPEDIDO: " + numeroPedido;

			PdfPCell celDanfe = new PdfPCell(new Phrase(textoDanfe, fontDadosNegrito));
			celDanfe.setPadding(8f);
			celDanfe.setHorizontalAlignment(Element.ALIGN_CENTER);
			celDanfe.setVerticalAlignment(Element.ALIGN_MIDDLE);
			celDanfe.setBorderColor(cinzaBordaElemento);
			celDanfe.setBorderWidth(0.5f);

			tabelaCabecalho.addCell(celEmitente);
			tabelaCabecalho.addCell(celDanfe);
			document.add(tabelaCabecalho);

			 if (cliente != null && cliente.getCadastroBase() != null) {
		            CadastroBase base = cliente.getCadastroBase();
		            StringBuilder destino = new StringBuilder();
		            destino.append("DESTINATÁRIO / REMETENTE\n")
		                   .append(base.getNome() != null ? base.getNome() : "")
		                   .append("\n");
		            destino.append("CPF/CNPJ: ").append(base.getDocumento() != null ? base.getDocumento() : "");

		            if (base.getInscricaoEstadual() != null && !base.getInscricaoEstadual().isBlank()) {
		                destino.append("   IE: ").append(base.getInscricaoEstadual());
		            }

		            destino.append("\n");
		            destino.append("Endereço: ").append(base.getLogradouro() != null ? base.getLogradouro() : "")
		                   .append(", ").append(base.getNumero() != null ? base.getNumero() : "");

		            if (base.getComplemento() != null && !base.getComplemento().isBlank()) {
		                destino.append(" - ").append(base.getComplemento());
		            }

		            destino.append("\n");
		            destino.append("Bairro: ").append(base.getBairro() != null ? base.getBairro() : "");
				PdfPTable tabelaDestinatario = new PdfPTable(1);
				tabelaDestinatario.setWidthPercentage(100);
				tabelaDestinatario.setSpacingAfter(8f);

				PdfPCell celDestino = new PdfPCell(new Phrase(destino.toString(), fontDadosNormal));
				celDestino.setPadding(8f);
				celDestino.setBorderColor(cinzaBordaElemento);
				tabelaDestinatario.addCell(celDestino);

				document.add(tabelaDestinatario);
			}

			PdfPTable tabelaTitulo = new PdfPTable(1);
			tabelaTitulo.setWidthPercentage(100);
			tabelaTitulo.setSpacingAfter(15f);
			PdfPCell celulaTitulo = new PdfPCell(new Phrase("DANFE CONSOLIDADA - PEDIDO DE SAÍDA",
					FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14, Color.DARK_GRAY)));
			celulaTitulo.setHorizontalAlignment(Element.ALIGN_CENTER);
			celulaTitulo.setBorder(PdfPCell.NO_BORDER);
			tabelaTitulo.addCell(celulaTitulo);
			document.add(tabelaTitulo);	
			
			PdfPTable tabelaProdutos = new PdfPTable(new float[] { 10f, 50f, 12f, 13f, 15f });
			tabelaProdutos.setWidthPercentage(100);

			String[] colunasGrid = { "ITEM", "DESCRIÇÃO DO MATERIAL", "QTD", "PREÇO", "SUBTOTAL" };
			for (int i = 0; i < colunasGrid.length; i++) {
				PdfPCell th = new PdfPCell(new Phrase(colunasGrid[i], fontSubtitulos));
				th.setBackgroundColor(new Color(2, 136, 209));
				th.setPadding(8f);
				th.setBorder(PdfPCell.NO_BORDER);
				if (i >= 2)
					th.setHorizontalAlignment(Element.ALIGN_RIGHT);
				tabelaProdutos.addCell(th);
			}

			double totalGeral = 0;
			int indice = 1;
			boolean alternarLinha = false;
			Color cinzaZebra = new Color(249, 250, 251);
			Color cinzaBordaGrid = new Color(229, 231, 235);

			for (Carrinho item : itens) {
				Color corFundo = alternarLinha ? cinzaZebra : Color.WHITE;
				alternarLinha = !alternarLinha;

				double preco = item.getPrecoPraticado() != null ? item.getPrecoPraticado().doubleValue() : 0.0;
				double qtd = item.getQuantidade() != null ? item.getQuantidade().doubleValue() : 0.0;
				double sub = qtd * preco;
				totalGeral += sub;

				String nomeProd = (item.getProduto() != null && item.getProduto().getNome() != null)
						? item.getProduto().getNome()
						: "Produto não identificado";

				PdfPCell cInd = new PdfPCell(new Phrase(String.valueOf(indice++), fontDadosNormal));
				configurarBordaFina(cInd, Element.ALIGN_LEFT, corFundo, cinzaBordaGrid);
				tabelaProdutos.addCell(cInd);

				PdfPCell cDesc = new PdfPCell(new Phrase(nomeProd, fontDadosNormal));
				configurarBordaFina(cDesc, Element.ALIGN_LEFT, corFundo, cinzaBordaGrid);
				tabelaProdutos.addCell(cDesc);

				PdfPCell cQtd = new PdfPCell(new Phrase(String.format("%.3f", qtd), fontDadosNormal));
				configurarBordaFina(cQtd, Element.ALIGN_RIGHT, corFundo, cinzaBordaGrid);
				tabelaProdutos.addCell(cQtd);

				PdfPCell cPreco = new PdfPCell(new Phrase("R$ " + String.format("%.2f", preco), fontDadosNormal));
				configurarBordaFina(cPreco, Element.ALIGN_RIGHT, corFundo, cinzaBordaGrid);
				tabelaProdutos.addCell(cPreco);

				PdfPCell cSub = new PdfPCell(new Phrase("R$ " + String.format("%.2f", sub), fontDadosNormal));
				configurarBordaFina(cSub, Element.ALIGN_RIGHT, corFundo, cinzaBordaGrid);
				tabelaProdutos.addCell(cSub);
			}
			document.add(tabelaProdutos);

			PdfPTable tabelaFechamento = new PdfPTable(1);
			tabelaFechamento.setWidthPercentage(100);
			tabelaFechamento.setSpacingBefore(15f);

			String txtTotal = "VALOR TOTAL DO PEDIDO NO BANCO: R$ " + String.format("%.2f", totalGeral);
			PdfPCell celTotalGeral = new PdfPCell(
					new Phrase(txtTotal, FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11, new Color(22, 101, 52))));
			celTotalGeral.setPadding(10f);
			celTotalGeral.setHorizontalAlignment(Element.ALIGN_RIGHT);
			celTotalGeral.setBackgroundColor(new Color(240, 253, 244));
			celTotalGeral.setBorderColor(new Color(187, 247, 208));
			celTotalGeral.setBorderWidth(0.5f);
			tabelaFechamento.addCell(celTotalGeral);
			document.add(tabelaFechamento);

			document.close();

			byte[] pdfBytes = out.toByteArray();
			HttpHeaders headers = new HttpHeaders();
			headers.setContentType(MediaType.APPLICATION_PDF);
			headers.setContentDispositionFormData("inline", "DANFE_Saida_" + numeroPedido + ".pdf");

			return ResponseEntity.ok().headers(headers).body(pdfBytes);

		} catch (Exception e) {
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	private void configurarBordaFina(PdfPCell cell, int alinhamento, Color corFundo, Color corBorda) {
		cell.setHorizontalAlignment(alinhamento);
		cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
		cell.setBackgroundColor(corFundo);
		cell.setPadding(6f);
		cell.setBorderColor(corBorda);
		cell.setBorderWidth(0.5f);
	}
}		
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			
			