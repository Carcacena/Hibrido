package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
public class EntradaRequestDTO {
    private String numeroNota;
    private String serie;
    private String chaveAcesso;
    
    // 💡 PASSO CONQUISTADO: Garante que toda nova nota nasça com Status 1 (Ativa/Estoque) por padrão
    private Integer status = 1; 

    private LocalDate dataRecebimento;
    private Long fornecedorId;
    private List<ItemEntradaDTO> itens;

    // =========================================================================
    // CONSTRUTORES (Padrão e Completo)
    // =========================================================================
    public EntradaRequestDTO() {
    }

    public EntradaRequestDTO(String numeroNota, String serie, String chaveAcesso, Integer status, 
                             LocalDate dataRecebimento, Long fornecedorId, List<ItemEntradaDTO> itens) {
        this.numeroNota = numeroNota;
        this.serie = serie;
        this.chaveAcesso = chaveAcesso;
        this.status = (status != null) ? status : 1; // Proteção se vier nulo do front
        this.dataRecebimento = dataRecebimento;
        this.fornecedorId = fornecedorId;
        this.itens = itens;
    }

  
}