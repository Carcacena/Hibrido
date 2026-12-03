package br.com.hibrido.model;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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
@NoArgsConstructor

@Table(name = "carrinho") 
public class Carrinho { 

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY) 
    private Long id; 
    
    @Column(name = "numero_nota_fiscal")
    private Integer numeroNotaFiscal;

    // 🌟 INCLUSÃO: Série Fiscal casada com o cadastro mestre da Origem
    @Column(name = "serie", length = 10, nullable = false)
    private String serie = "1";

    
    // 🔥 NOVO CAMPO: Mapeamento do isolador de cupons do balcão
    @Column(name = "numero_pedido", nullable = false, length = 20)
    private String numeroPedido;

    // Relacionamento Pai e Filho com a tabela de Clientes 
    @ManyToOne 
    @JoinColumn(name = "cliente_id", nullable = false) 
    private Cliente cliente; 

    // Relacionamento Pai e Filho com a tabela de Produtos 
    @ManyToOne 
    @JoinColumn(name = "produto_id", nullable = false) 
    private Produto produto; 

    @Column(nullable = false, precision = 10, scale = 3) 
    private BigDecimal quantidade; 

    @Column(name = "preco_praticado", nullable = false, precision = 10, scale = 2) 
    private BigDecimal precoPraticado; 

    @Column(nullable = false) 
    private Integer status = 1; // 1 = Em Andamento, 2 = Faturado, 3 = Pendente

    @Column(name = "data_criacao") 
    private LocalDateTime dataCriacao = LocalDateTime.now(); 

    
}
