package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import lombok.Data;

@Data
public class EntradaBackupDTO {
    private String numeroNota;
    private String serie;
    private String chaveAcesso;
    private LocalDate dataRecebimento;
    private Integer status;
    private Long fornecedorId;
    private List<ItemBackupDTO> itens;
    private ImpostosBackupDTO impostos;

    @Data
    public static class ItemBackupDTO {
        private Long produtoId;
        private Integer quantidade;
        private BigDecimal precoCusto;
        private BigDecimal precoVenda;
    }

    @Data
    public static class ImpostosBackupDTO {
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