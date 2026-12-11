package br.com.hibrido.model;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor

@Table(name = "produto")
public class Produto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(name = "codigo_barras", unique = true)
    private String codigoBarras;

    @Column(name = "a_granel", nullable = false)
    private Boolean aGranel = false;

    @Column(name = "preco_custo", precision = 10, scale = 2)
    private BigDecimal precoCusto;

    @Column(name = "preco_venda", precision = 10, scale = 2)
    private BigDecimal precoVenda;

    @Column(name = "data_validade")
    private LocalDate dataValidade;

    @Column(name = "qte_entrada", nullable = false)
    private int qteEntrada;

    @Column(name = "estoque_atual", nullable = false)
    private int estoqueAtual;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "fornecedor_id", nullable = false)
    private Fornecedor fornecedor;

    // 📂 1. NOVO RELACIONAMENTO MAPEADO COM A CATEGORIA DO PRODUTO
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "categoria_id", nullable = false)
    private CategoriaProduto categoria;

   // @Column(name = "estoque", nullable = false, precision = 10, scale = 3)
   // private BigDecimal estoque = BigDecimal.ZERO;

    // ======================
    // CAMPOS CALCULADOS
    // ======================
    @Transient
    public BigDecimal getLucro() {
        if (precoCusto == null || precoVenda == null) {
            return BigDecimal.ZERO;
        }
        return precoVenda.subtract(precoCusto);
    }

    @Transient
    public BigDecimal getMargemLucro() {
        if (precoCusto == null || precoVenda == null || precoCusto.compareTo(BigDecimal.ZERO) == 0) {
            return BigDecimal.ZERO;
        }
        return precoVenda
                .subtract(precoCusto)
                .divide(precoCusto, 2, RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100));
    }

    @Transient
    public boolean isProximoVencimento() {
        if (dataValidade == null) {
            return false;
        }
        LocalDate hoje = LocalDate.now();
        return !dataValidade.isBefore(hoje) && dataValidade.isBefore(hoje.plusDays(31));
    }
    
    @OneToOne(mappedBy = "produto", cascade = CascadeType.ALL, orphanRemoval = true)
    private ProdutoFarmacia dadosFarmacia;

    public ProdutoFarmacia getDadosFarmacia() { return dadosFarmacia; }
    public void setDadosFarmacia(ProdutoFarmacia dadosFarmacia) {
        this.dadosFarmacia = dadosFarmacia;
        if (dadosFarmacia != null) {
            dadosFarmacia.setProduto(this);
        }
    }

	

	

}