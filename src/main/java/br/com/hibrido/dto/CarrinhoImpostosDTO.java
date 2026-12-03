package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import br.com.hibrido.model.Cliente;
import br.com.hibrido.model.Produto;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;



@Getter
@Setter
@NoArgsConstructor

public class CarrinhoImpostosDTO {

	private Long transportadoraId;
	private Integer numeroNotaFiscal; // Retorna o número calculado para a tela
	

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
    private BigDecimal valorTotalPedido;
    private BigDecimal valorTotalNota; // Incluído para casar com a 15ª linha do MySQL
    private String serie;
    // Getters e Setters
    
}
