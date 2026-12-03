package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor

public class ProdutoDTO {
	private String nome;
	private String codigoBarras;
	private Boolean aGranel;
	private BigDecimal precoCusto;
	private BigDecimal precoVenda;
	private LocalDate dataValidade;
	private int qteEntrada;
	private int estoqueAtual;
	private String registroMs;
	private String principioAtivo;
	private String tipoTarja; // MIP, VERMELHA, RETENCAO, PRETA
	private String lote;
	private BigDecimal pmc;
	private String documentoApv;

	// 🔗 Vincular os mapeamentos de subobjetos vindos do Front-end
	private FornecedorIdDTO fornecedor;
	private CategoriaIdDTO categoria;

	// Subclasses auxiliares para capturar a estrutura { id: X }
		@Getter
		@Setter
		public static class FornecedorIdDTO {
			private Long id;
		}

		@Getter
		@Setter
		public static class CategoriaIdDTO {
			private Long id;
		}
	

}