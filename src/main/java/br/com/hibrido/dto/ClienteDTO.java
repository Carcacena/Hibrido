package br.com.hibrido.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import br.com.hibrido.model.Cliente;
import br.com.hibrido.model.Produto;
import jakarta.persistence.Entity;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor

public class ClienteDTO {

    private Long id; // Puro, sem @Id ou @GeneratedValue!

    @NotBlank(message = "O nome do cliente é obrigatório")
    @Size(min = 2, max = 150, message = "O nome deve ter entre 2 e 150 caracteres")
    private String nome;

    @NotBlank(message = "O CPF/CNPJ é obrigatório")
    @Pattern(regexp = "\\d{11}|\\d{14}", message = "O documento deve conter 11 dígitos (CPF) ou 14 dígitos (CNPJ)")
    private String cnpj; // Mantido o nome do atributo para facilitar seu reaproveitamento de código

    @Email(message = "E-mail inválido")
    @Size(max = 100, message = "O e-mail não pode exceder 100 caracteres")
    private String email;

    @Size(max = 20, message = "O telefone não pode exceder 20 caracteres")
    private String telefone;

    @NotBlank(message = "O CEP é obrigatório")
    @Pattern(regexp = "\\d{8}", message = "O CEP deve conter exatamente 8 dígitos numéricos")
    private String cep;

    @NotBlank(message = "O logradouro/rua é obrigatório")
    @Size(max = 150, message = "O logradouro não pode exceder 150 caracteres")
    private String logradouro;

    @NotBlank(message = "O número é obrigatório")
    @Size(max = 20, message = "O número não pode exceder 20 caracteres")
    private String numero;

    @Size(max = 100, message = "O complemento não pode exceder 100 caracteres")
    private String complemento;

    @NotBlank(message = "O bairro é obrigatório")
    @Size(max = 80, message = "O bairro não pode exceder 80 caracteres")
    private String bairro;

    @NotBlank(message = "A cidade é obrigatória")
    @Size(max = 100, message = "A cidade não pode exceder 100 caracteres")
    private String cidade;

    @NotBlank(message = "A UF é obrigatória")
    @Size(min = 2, max = 2, message = "A UF deve conter exatamente 2 caracteres")
    private String uf;

}