package br.com.hibrido;
import java.util.TimeZone;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import jakarta.annotation.PostConstruct;

@SpringBootApplication
public class HibridoApplication {
	
	 @PostConstruct
	    public void init() {
	        // Força a aplicação Java inteira a rodar no horário de Brasília, ignorando o fuso da nuvem
	        TimeZone.setDefault(TimeZone.getTimeZone("America/Sao_Paulo"));
	    }

    public static void main(String[] args) {
        SpringApplication.run(HibridoApplication.class, args);
    }

}
