package br.com.hibrido.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "lixeira_geral")
public class LixeiraGeral {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String modulo;

    @Column(name = "id_original", nullable = false)
    private Long idOriginal;

    @Column(name = "titulo_resumo", nullable = false)
    private String tituloResumo;

    @Column(name = "subtitulo_resumo")
    private String subtituloResumo;

    @Column(name = "valor_total", precision = 15, scale = 2)
    private BigDecimal valorTotal;

    @Column(name = "dados_json", nullable = false, columnDefinition = "LONGTEXT")
    private String dadosJson;

    @Column(name = "data_exclusao", nullable = false)
    private LocalDateTime dataExclusao = LocalDateTime.now();
}