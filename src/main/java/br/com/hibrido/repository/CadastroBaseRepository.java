package br.com.hibrido.repository;


import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import br.com.hibrido.model.CadastroBase;

public interface CadastroBaseRepository extends JpaRepository<CadastroBase, Long> {
    Optional<CadastroBase> findByDocumento(String documento);
}