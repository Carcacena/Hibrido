package br.com.hibrido.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.hibrido.model.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Usuario findByLogin(String login);

    boolean existsByLogin(String login);
}