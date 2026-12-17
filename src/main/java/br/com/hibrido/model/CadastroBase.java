package br.com.hibrido.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
   
@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "cadastro_base")
public class CadastroBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "O nome/razão social é obrigatório")
    @Size(min = 2, max = 150, message = "O nome deve ter entre 2 e 150 caracteres")
    @Column(nullable = false, length = 150)
    private String nome;

  
    @Size(max = 20, message = "O documento deve ter no máximo 20 caracteres")
    @Column(nullable = true, unique = true, length = 20)
    private String documento;

    @Column(name = "tipo_pessoa", nullable = false, length = 1)
    private String tipoPessoa = "J";

    @Column(name = "inscricao_estadual", length = 15)
    private String inscricaoEstadual;

    @Email(message = "E-mail inválido")
    @Column(length = 100)
    private String email;

    @Column(length = 20)
    private String telefone;

    @Size(max = 15, message = "O CEP / Código Postal deve ter no máximo 15 caracteres")
    @Column(nullable = true, length = 15)
    private String cep;
    
 
    @NotBlank(message = "O logradouro/rua é obrigatório")
    @Column(nullable = false, length = 150)
    private String logradouro;

    @NotBlank(message = "O número é obrigatório")
    @Column(nullable = false, length = 20)
    private String numero;

    @Column(length = 100)
    private String complemento;

    @NotBlank(message = "O bairro é obrigatório")
    @Column(nullable = false, length = 80)
    private String bairro;

    @NotBlank(message = "A cidade é obrigatória")
    @Column(nullable = false, length = 100)
    private String cidade;

    @NotBlank(message = "A UF é obrigatória")
    @Size(min = 2, max = 2, message = "A UF deve conter exatamente 2 caracteres")
    @Column(nullable = false, length = 2)
    private String uf;

    @PrePersist
    @PreUpdate
    public void padronizarCampos() {
        if (this.uf != null) {
            this.uf = this.uf.toUpperCase().trim();
        }
        boolean isExterior = "EX".equals(this.uf);

        if (this.documento != null && !this.documento.isBlank()) {
            this.documento = isExterior
                    ? this.documento.trim().toUpperCase()
                    : this.documento.replaceAll("\\D", "");
            if (isExterior) {
                this.tipoPessoa = "E"; // Exterior
            } else {
                this.tipoPessoa = (this.documento.length() == 11) ? "F" : "J";
            }
        } else {
            this.documento = null; // Evita erro de UNIQUE no MySQL
            if (isExterior) this.tipoPessoa = "E";
        }

        if (this.cep != null && !this.cep.isBlank()) {
            this.cep = isExterior
                    ? this.cep.trim().toUpperCase()
                  
                    		: this.cep.replaceAll("\\D", "");
        } else {
            this.cep = null;
        }
    }
}
        
        
        
   