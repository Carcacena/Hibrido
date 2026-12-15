package br.com.hibrido.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity

@Getter
@Setter
@NoArgsConstructor
@Table(name = "origemsistema")
public class OrigemSistema {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nome;

    @Column(nullable = true, unique = true, length = 20)
    private String cnpj;
    
    @Column(name = "inscricao_estadual", length = 15)
    private String inscricaoEstadual;

    @Column(length = 100)
    private String email;

    @Column(length = 20)
    private String telefone;

    @Column(nullable = true, length = 15)
    private String cep;
    
    @Column(nullable = false, length = 150)
    private String logradouro;

    @Column(nullable = false, length = 20)
    private String numero;

    @Column(length = 100)
    private String complemento;

    @Column(nullable = false, length = 80)
    private String bairro;

    @Column(nullable = false, length = 100)
    private String cidade;

    @Column(nullable = false, length = 2)
    private String uf;

    @Column(nullable = false, length = 20)
    private String notafiscal;

    @Column(nullable = false, length = 10)
    private String serie = "1";

    @Column(name = "unidade_ativa", nullable = false)
    private Boolean unidadeAtiva = true;

    @Column(name = "origem_sistema", nullable = false)
    private Boolean origemSistema = false;
 
   
    
    @Column(nullable = false, length = 60)
    private String pais = "BRASIL";

    @Column(name = "codigo_moeda", nullable = false, length = 10)
    private String codigoMoeda = "BRL";
  
    @Column(name = "locale_moeda", nullable = false, length = 10)
    private String localeMoeda = "pt-BR";
    

    
    
    
    
    
    
    
    
    
}