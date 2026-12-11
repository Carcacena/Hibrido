package br.com.hibrido.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import br.com.hibrido.model.Cliente;

@Repository
public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    boolean existsByCadastroBaseDocumento(String documento);
    boolean existsByCadastroBaseDocumentoAndIdNot(String documento, Long id);
}
