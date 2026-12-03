package br.com.hibrido.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import br.com.hibrido.model.Usuario;
import br.com.hibrido.repository.UsuarioRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initUsuarioAdmin(UsuarioRepository usuarioRepository) {
        return args -> {
            if (usuarioRepository.count() == 0) {
                Usuario admin = new Usuario();
                admin.setLogin("jose");
                admin.setSenha("$2a$10$R5eYlXDMNTmio8SElW/E2.zH53Tbnh/E2O5M2yMtey5cWBmXLmJPi");
                admin.setPerfil("adm");
                admin.setTipo(0);
                usuarioRepository.save(admin);
                System.out.println(">>> Usuario admin 'jose' criado automaticamente!");
            }
        };
    }
}