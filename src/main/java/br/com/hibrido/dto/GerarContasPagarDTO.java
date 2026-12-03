package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor

public class GerarContasPagarDTO {

    private String numeroEntrada;

    private Long fornecedorId;

    private Integer numeroNotaFiscal;

    private String serie;

    private BigDecimal valorFinalCorrigido;

    private BigDecimal inpcAnualAplicado;

    private String formaPagamento;

    private List<ParcelaContaPagarDTO> parcelas;

	
}
        
    
    
    
    
