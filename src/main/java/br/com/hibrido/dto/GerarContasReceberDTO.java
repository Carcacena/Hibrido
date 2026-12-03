package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor

public class GerarContasReceberDTO {
	
	
	private String numeroPedido;
    private Long clienteId;

    private Integer numeroNotaFiscal;
    private String serie;

    private BigDecimal valorFinalCorrigido;

    private String formaPagamento;

    private BigDecimal inpcAnualAplicado;

    private Integer totalParcelas;

    private String cartaoBandeira;
    private String cartaoFinal;
    private String cartaoAutorizacao;
    private String cartaoNsu;

    private String chavePix;

    private List<ParcelaContaReceberDTO> parcelas;

   
}