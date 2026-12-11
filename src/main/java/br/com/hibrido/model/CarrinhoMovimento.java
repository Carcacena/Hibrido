package br.com.hibrido.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter

@Table(name = "carrinho_movimento")
public class CarrinhoMovimento {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @ManyToOne(fetch = FetchType.LAZY)
	    @JoinColumn(name = "carrinho_id", nullable = false)
	    private Carrinho  carrinho;

	    @Column(nullable = false)
	    private Integer status;

	    @Column(name = "tipo_movimento", nullable = false, length = 20)
	    private String tipoMovimento;

	    @Column(name = "data_movimento", nullable = false)
	    private LocalDateTime dataMovimento;

	    public CarrinhoMovimento() {
	    }

	   

}