package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;


import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor

public class ContaReceberDTO {

	 private Long id;

	    private String numeroPedido;

	    private Long clienteId;
	    private String clienteNome;

	    private Integer numeroNotaFiscal;
	    private String serie;

	    private Integer numeroParcela;
	    private Integer totalParcelas;

	    private BigDecimal valorParcela;
	    private BigDecimal valorPago;
	    private BigDecimal saldo;

	    private LocalDate dataVencimento;
	    private LocalDateTime dataPagamento;
	    private LocalDateTime dataLancamento;

	    private String formaPagamento;

	    private Integer status;

	    private String situacao;

}
	    
