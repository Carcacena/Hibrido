package br.com.hibrido.dto;

import java.time.LocalDateTime;

import br.com.hibrido.repository.FornecedorRepository;
import br.com.hibrido.service.EntradaService;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter

public class EntradaMovimentoDTO {

    private Long id;
    private Long entradaId;
    private String numeroNota;
    private Integer status;
    private String tipoMovimento;
    private LocalDateTime dataMovimento;

    public EntradaMovimentoDTO() {
    }

    public EntradaMovimentoDTO(
            Long id,
            Long entradaId,
            String numeroNota,
            Integer status,
            String tipoMovimento,
            LocalDateTime dataMovimento) {

        this.id = id;
        this.entradaId = entradaId;
        this.numeroNota = numeroNota;
        this.status = status;
        this.tipoMovimento = tipoMovimento;
        this.dataMovimento = dataMovimento;
    }

    
}

