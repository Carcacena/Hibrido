package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

import br.com.hibrido.service.CategoriaProdutoService;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class ContaPagarDTO {
	
    private Long id;

    private String numeroEntrada;

    private Long fornecedorId;
    private String fornecedorNome;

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