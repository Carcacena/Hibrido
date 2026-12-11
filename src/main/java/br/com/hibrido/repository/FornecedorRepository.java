package br.com.hibrido.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import br.com.hibrido.model.Fornecedor;

public interface FornecedorRepository extends JpaRepository<Fornecedor, Long> {

    boolean existsByCadastroBase_Documento(String documento);

    boolean existsByCadastroBase_DocumentoAndIdNot(String documento, Long id);

    Optional<Fornecedor> findByCadastroBase_Documento(String documento);
}