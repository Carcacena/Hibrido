package br.com.hibrido.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor

@Table(name = "produto_farmacia")
public class ProdutoFarmacia {

    @Id
    @Column(name = "produto_id")
    private Long produtoId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "produto_id")
    @JsonIgnore
    private Produto produto;

    @Column(name = "registro_ms", nullable = false, length = 20)
    private String registroMs;

    @Column(name = "principio_ativo", nullable = false, length = 150)
    private String principioAtivo;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_tarja", nullable = false)
    private TipoTarja tipoTarja;

    @Column(name = "lote", nullable = false, length = 50)
    private String lote;

    @Column(name = "pmc", precision = 10, scale = 2)
    private BigDecimal pmc;

    public enum TipoTarja {
        MIP,
        VERMELHA,
        RETENCAO,
        PRETA
    }

    // Getters e Setters
}