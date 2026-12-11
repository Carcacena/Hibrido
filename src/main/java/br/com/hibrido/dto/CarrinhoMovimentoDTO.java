package br.com.hibrido.dto;
import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
@Getter
@Setter

public class CarrinhoMovimentoDTO {
	
	
	  private Long id;
	    private Long carrinhoId;
	    private String numeroNota;
	    private Integer status;
	    private String tipoMovimento;
	    private LocalDateTime dataMovimento;

	    public CarrinhoMovimentoDTO() {
	    }

	    public CarrinhoMovimentoDTO(
	            Long id,
	            Long carrinhoId,
	            String numeroNota,
	            Integer status,
	            String tipoMovimento,
	            LocalDateTime dataMovimento) {

	        this.id = id;
	        this.carrinhoId = carrinhoId;
	        this.numeroNota = numeroNota;
	        this.status = status;
	        this.tipoMovimento = tipoMovimento;
	        this.dataMovimento = dataMovimento;
	    }

}


