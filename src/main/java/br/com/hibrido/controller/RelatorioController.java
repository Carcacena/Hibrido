package br.com.hibrido.controller;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import br.com.hibrido.model.OrigemSistema;
import br.com.hibrido.model.Produto;
import br.com.hibrido.repository.CarrinhoImpostosRepository;
import br.com.hibrido.repository.EntradaImpostosRepository;
import br.com.hibrido.repository.EntradaProdutosRepository;
import br.com.hibrido.repository.EntradaRepository;
import br.com.hibrido.repository.OrigemSistemaRepository;
import br.com.hibrido.repository.ProdutoRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.NumberFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.awt.Color;
import java.util.List;
import java.util.Locale;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/relatorios")
public class RelatorioController {

	@Autowired
	private CarrinhoImpostosRepository carrinhoImpostosRepository;

	@Autowired
	private br.com.hibrido.repository.CarrinhoRepository carrinhoRepository;

	@Autowired
	private ProdutoRepository produtoRepository;

	@Autowired
	private EntradaRepository entradaRepository;

	@Autowired
	private EntradaImpostosRepository impostosRepository;

	@Autowired
	private EntradaProdutosRepository entradaProdutosRepository;

	@Autowired
	private OrigemSistemaRepository origemSistemaRepository;

	@GetMapping("/escrituracao-fiscal")
	public ResponseEntity<byte[]> gerarRelatorioFiscal(
			@RequestParam("dataInicio") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataInicio,
			@RequestParam("dataFim") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dataFim) {
		
		if (dataInicio.isAfter(dataFim)) {
			return ResponseEntity.badRequest().build();
		}

		try {
			LocalDateTime inicio = dataInicio.atStartOfDay();
			LocalDateTime fim = dataFim.atTime(java.time.LocalTime.MAX);

			BigDecimal[] entradas = extrairValoresImpostos(impostosRepository.somarImpostosPeriodo(inicio, fim));
			BigDecimal[] saidas = extrairValoresImpostos(carrinhoImpostosRepository.somarImpostosPeriodo(inicio, fim));
			BigDecimal totalNotaEntrada = entradas[0], totalIcmsEntrada = entradas[1], totalIpiEntrada = entradas[2];
			BigDecimal totalNotaSaida = saidas[0], totalIcmsSaida = saidas[1], totalIpiSaida = saidas[2];

			BigDecimal saldoIcms = totalIcmsSaida.subtract(totalIcmsEntrada);
			BigDecimal saldoIpi = totalIpiSaida.subtract(totalIpiEntrada);

			ByteArrayOutputStream out = new ByteArrayOutputStream();
			Document document = new Document(PageSize.A4, 30, 30, 30, 30);
			PdfWriter.getInstance(document, out);
			document.open();

			Font fonteTitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 15, Color.DARK_GRAY);
			Font fonteSubtitulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 11, Color.GRAY);
			Font fonteNormal = FontFactory.getFont(FontFactory.HELVETICA, 9, Color.DARK_GRAY);
			Font fonteNegrito = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, Color.DARK_GRAY);
			
			//Font fontTabelaHeader = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.WHITE);
			Font fontTabelaHeader = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, Color.DARK_GRAY);
			Font fonteRodape = FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE, 8, Color.GRAY);
			
			NumberFormat nf = NumberFormat.getCurrencyInstance(new Locale("pt", "BR"));
			java.time.format.DateTimeFormatter dtf = java.time.format.DateTimeFormatter.ofPattern("dd/MM/yyyy");
			java.time.format.DateTimeFormatter dtfHora = java.time.format.DateTimeFormatter.ofPattern("dd/MM/yyyy 'às' HH:mm");

			Paragraph title = new Paragraph("SISTEMA MAGIA - MATERIAL DE CONSTRUÇÃO", fonteTitulo);
			title.setAlignment(Element.ALIGN_CENTER);
			document.add(title);

			Paragraph subtitle = new Paragraph("LIVRO GERENCIAL DE ESCRITURAÇÃO E APURAÇÃO FISCAL\nPeríodo: "
					+ dataInicio.format(dtf) + " até " + dataFim.format(dtf) + "\n\n", fonteSubtitulo);
			subtitle.setAlignment(Element.ALIGN_CENTER);
			document.add(subtitle);

			PdfPTable tabela = new PdfPTable(4);
			tabela.setWidthPercentage(100);
			tabela.setWidths(new float[] { 3.2f, 2.3f, 2.3f, 2.2f }); // Proporção melhor das colunas

			String[] headers = { "Operação / Lote", "Total do Movimento", "Total ICMS", "Total IPI" };
			for (String h : headers) {
				PdfPCell cell = new PdfPCell(new Paragraph(h, fontTabelaHeader));
			//	cell.setBackgroundColor(new Color(230, 126, 34));
				cell.setBackgroundColor(new Color(209, 250, 229)); // Verde menta bem claro (Emerald 100)
				cell.setPadding(6);
				cell.setHorizontalAlignment(Element.ALIGN_CENTER);
				tabela.addCell(cell);
			}

			// Linha 1: Entradas
			tabela.addCell(criarCelula("ENTRADAS (Crédito fiscal)", fonteNormal, Element.ALIGN_LEFT));
			tabela.addCell(criarCelula(nf.format(totalNotaEntrada), fonteNormal, Element.ALIGN_RIGHT));
			tabela.addCell(criarCelula(nf.format(totalIcmsEntrada), fonteNormal, Element.ALIGN_RIGHT));
			tabela.addCell(criarCelula(nf.format(totalIpiEntrada), fonteNormal, Element.ALIGN_RIGHT));

			// Linha 2: Saídas
			tabela.addCell(criarCelula("SAÍDAS (Débito fiscal)", fonteNormal, Element.ALIGN_LEFT));
			tabela.addCell(criarCelula(nf.format(totalNotaSaida), fonteNormal, Element.ALIGN_RIGHT));
			tabela.addCell(criarCelula(nf.format(totalIcmsSaida), fonteNormal, Element.ALIGN_RIGHT));
			tabela.addCell(criarCelula(nf.format(totalIpiSaida), fonteNormal, Element.ALIGN_RIGHT));

			document.add(tabela);

			// Resumo Consolidado
			Paragraph resumoTitulo = new Paragraph("\n-------------------------------------------------------------------\nRESUMO CONSOLIDADO DO PERÍODO\n\n", fonteNegrito);
			document.add(resumoTitulo);

			String textoIcms = saldoIcms.compareTo(BigDecimal.ZERO) < 0
					? "=> SALDO CREDOR DE ICMS (Acumulado): " + nf.format(saldoIcms.abs())
					: "=> ICMS TOTAL A RECOLHER: " + nf.format(saldoIcms);

			String textoIpi = saldoIpi.compareTo(BigDecimal.ZERO) < 0
					? "=> SALDO CREDOR DE IPI (Acumulado): " + nf.format(saldoIpi.abs())
					: "=> IPI TOTAL A RECOLHER: " + nf.format(saldoIpi);

			document.add(new Paragraph(textoIcms, fonteNegrito));
			document.add(new Paragraph(textoIpi, fonteNegrito));

			// Rodapé de emissão
			// Rodapé de emissão
						Paragraph rodape = new Paragraph("\n\nEmitido em: " + LocalDateTime.now().format(dtfHora), fonteRodape);
						rodape.setAlignment(Element.ALIGN_RIGHT);
						document.add(rodape);

						document.close();

						HttpHeaders responseHeaders = new HttpHeaders();
						responseHeaders.setContentType(MediaType.APPLICATION_PDF);
						responseHeaders.setContentDispositionFormData("inline", "escrituracao-fiscal.pdf");

						return new ResponseEntity<>(out.toByteArray(), responseHeaders, HttpStatus.OK);
					} catch (Exception e) {
			e.printStackTrace();
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
		}
	}

	// 🔧 MÉTODOS AUXILIARES PRIVADOS
	private PdfPCell criarCelula(String texto, Font fonte, int alinhamento) {
		PdfPCell cell = new PdfPCell(new Paragraph(texto, fonte));
		cell.setPadding(6);
		cell.setHorizontalAlignment(alinhamento);
		cell.setVerticalAlignment(Element.ALIGN_MIDDLE);
		return cell;
	}

	private BigDecimal[] extrairValoresImpostos(Object dadosRaw) {
		BigDecimal[] valores = { BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO };
		if (dadosRaw == null) return valores;

		try {
			Object[] colunas = (dadosRaw instanceof java.util.List<?> lista && !lista.isEmpty())
					? (Object[]) lista.get(0)
					: (Object[]) dadosRaw;

			for (int i = 0; i < 3 && i < colunas.length; i++) {
				if (colunas[i] != null) {
					valores[i] = new BigDecimal(colunas[i].toString());
				}
			}
		} catch (Exception e) {
			try {
				valores[0] = new BigDecimal(dadosRaw.toString());
			} catch (Exception ignored) {
				System.out.println("ℹ️ Sem dados fiscais registrados no período.");
			}
		}
		return valores;
	}
}

	