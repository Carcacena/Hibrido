package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
public class ParcelaContaReceberDTO {
	
	private Integer numeroParcela;
    private LocalDate dataVencimento;
    private BigDecimal valor;

    
}