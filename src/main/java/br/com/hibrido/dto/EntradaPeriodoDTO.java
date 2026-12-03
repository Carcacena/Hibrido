package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class EntradaPeriodoDTO {
    private Long id;
    private String numeroNota;
    private LocalDate dataRecebimento;
    private String fornecedorNome;
    private BigDecimal valorTotal;
    private Integer status;

    public EntradaPeriodoDTO(
            Long id,
            String numeroNota,
            LocalDate dataRecebimento,
            String fornecedorNome,
            BigDecimal valorTotal) {
        this.id = id;
        this.numeroNota = numeroNota;
        this.dataRecebimento = dataRecebimento;
        this.fornecedorNome = fornecedorNome;
        this.valorTotal = valorTotal != null ? valorTotal : BigDecimal.ZERO;
    }

    public EntradaPeriodoDTO(
            Long id,
            String numeroNota,
            LocalDate dataRecebimento,
            String fornecedorNome,
            BigDecimal valorTotal,
            Integer status) {
        this.id = id;
        this.numeroNota = numeroNota;
        this.dataRecebimento = dataRecebimento;
        this.fornecedorNome = fornecedorNome;
        this.valorTotal = valorTotal != null ? valorTotal : BigDecimal.ZERO;
        this.status = status;
    }
}


	
   
