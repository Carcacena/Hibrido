package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;

@Data
public class SaidaBackupDTO {
    private String numeroPedido;
    private Long clienteId;
    private List<LinhaCarrinhoBackupDTO> linhas;
    private ImpostosSaidaBackupDTO impostos;

    @Data
    public static class LinhaCarrinhoBackupDTO {
        private Integer numeroNotaFiscal;
        private String serie;
        private Long produtoId;
        private BigDecimal quantidade;
        private BigDecimal precoPraticado;
        private Integer status;
        private LocalDateTime dataCriacao;
    }

    @Data
    public static class ImpostosSaidaBackupDTO {
        private BigDecimal baseCalculoIcms;
        private BigDecimal valorIcms;
        private BigDecimal baseCalculoIcmsSt;
        private BigDecimal valorIcmsSt;
        private BigDecimal valorTotalProdutos;
        private BigDecimal valorFrete;
        private BigDecimal valorSeguro;
        private BigDecimal valorDesconto;
        private BigDecimal outrasDespesasAcessorias;
        private BigDecimal valorIpi;
        private BigDecimal valorTotalNota;
    }
}