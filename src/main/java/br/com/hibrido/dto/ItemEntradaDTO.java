package br.com.hibrido.dto;

import java.math.BigDecimal;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
public class ItemEntradaDTO {
    private Long produtoId;
    private Integer quantidade;
    private BigDecimal precoCusto;
    private BigDecimal precoVenda;
    
    public BigDecimal getPrecoVenda() {
        return precoVenda;
    }
    
    public void setPrecoVenda(BigDecimal precoVenda) {
        this.precoVenda = precoVenda;
    }
   
  
    
   
}