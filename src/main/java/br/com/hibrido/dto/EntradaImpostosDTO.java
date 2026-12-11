package br.com.hibrido.dto;

import java.math.BigDecimal;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor

public class EntradaImpostosDTO {
	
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
