package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class ContaReceberBackupDTO {
    private String numeroPedido;
    private Long clienteId;
    private Integer numeroNotaFiscal;
    private String serie;
    private Integer numeroParcela;
    private Integer totalParcelas;
    private BigDecimal valorParcela;
    private BigDecimal valorPago;
    private BigDecimal inpcAnualAplicado;
    private LocalDate dataVencimento;
    private LocalDateTime dataPagamento;
    private LocalDateTime dataLancamento;
    private String formaPagamento;
    private String cartaoBandeira;
    private String cartaoFinal;
    private String cartaoAutorizacao;
    private String cartaoNsu;
    private String chavePix;
    private Integer status;
    private LocalDateTime dataDevolucao;
    private String motivoDevolucao;
}