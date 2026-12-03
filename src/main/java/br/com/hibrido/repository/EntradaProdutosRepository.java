package br.com.hibrido.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.hibrido.model.EntradaProdutos;


@Repository
public interface EntradaProdutosRepository extends JpaRepository<EntradaProdutos, Long> {

    // 🌟 ADICIONE APENAS ESTA LINHA ISOLADA:
    // O Spring gera o SELECT * FROM entrada_produtos WHERE entrada_id = ? automaticamente!
    List<EntradaProdutos> findByEntradaId(Long entradaId);
}
