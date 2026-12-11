package br.com.hibrido.dto;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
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
public class FornecedorDTO {

		@Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
        private String nome;
	    private String cnpj;
        private String inscricaoEstadual;
	    private String email;
        private String telefone;
	    private String cep;
	    private String logradouro;
	    private String numero;
   	    private String complemento;
	    private String bairro;
	    private String cidade;
	    private String uf;
	    
	    
}
