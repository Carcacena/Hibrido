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

    @NotBlank(message = "O documento é obrigatório")
    @Pattern(regexp = "\\d{11}|\\d{14}", message = "O documento deve conter 11 dígitos (CPF) ou 14 dígitos (CNPJ)")
    @Column(nullable = false, unique = true, length = 14)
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

    @NotBlank(message = "O CEP é obrigatório")
    @Pattern(regexp = "\\d{8}", message = "O CEP deve conter exatamente 8 dígitos numéricos")
    @Column(nullable = false, length = 8)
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
        if (this.documento != null) {
            this.documento = this.documento.replaceAll("\\D", "");
            this.tipoPessoa = (this.documento.length() == 11) ? "F" : "J";
        }
        if (this.cep != null) this.cep = this.cep.replaceAll("\\D", "");
        if (this.uf != null) this.uf = this.uf.toUpperCase().trim();
    }
}