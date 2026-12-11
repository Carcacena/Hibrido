package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class ContaPagarBackupDTO {
    private String numeroEntrada;
    private Long fornecedorId;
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
    private Integer status;
    private LocalDateTime dataCancelamento;
    private String motivoCancelamento;
}
