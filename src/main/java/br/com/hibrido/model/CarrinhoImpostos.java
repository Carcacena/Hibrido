package br.com.hibrido.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "carrinho_impostos")

public class CarrinhoImpostos {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @OneToOne
	    @JoinColumn(name = "carrinho_id", nullable = false, unique = true)
	    @JsonIgnore
	    private Carrinho carrinho;
	    
	 

	    @Column(name = "base_calculo_icms", precision = 12, scale = 2)
	    private BigDecimal baseCalculoIcms;

	    @Column(name = "valor_icms", precision = 12, scale = 2)
	    private BigDecimal valorIcms;

	    @Column(name = "base_calculo_icms_st", precision = 12, scale = 2)
	    private BigDecimal baseCalculoIcmsSt;

	    @Column(name = "valor_icms_st", precision = 12, scale = 2)
	    private BigDecimal valorIcmsSt;

	    @Column(name = "valor_total_produtos", precision = 12, scale = 2)
	    private BigDecimal valorTotalProdutos;

	    @Column(name = "valor_frete", precision = 12, scale = 2)
	    private BigDecimal valorFrete;

	    @Column(name = "valor_seguro", precision = 12, scale = 2)
	    private BigDecimal valorSeguro;

	    @Column(name = "valor_desconto", precision = 12, scale = 2)
	    private BigDecimal valorDesconto;

	    @Column(name = "outras_despesas_acessorias", precision = 12, scale = 2)
	    private BigDecimal outrasDespesasAcessorias;

	    @Column(name = "valor_ipi", precision = 12, scale = 2)
	    private BigDecimal valorIpi;

	    @Column(name = "valor_total_nota", precision = 12, scale = 2)
	    private BigDecimal valorTotalNota;
	    
}