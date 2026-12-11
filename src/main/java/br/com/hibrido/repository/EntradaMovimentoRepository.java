package br.com.hibrido.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.hibrido.model.EntradaMovimento;

@Repository
public interface EntradaMovimentoRepository
        extends JpaRepository<EntradaMovimento, Long> {

    List<EntradaMovimento>
        findByEntrada_IdOrderByDataMovimentoAsc(Long entradaId);

    List<EntradaMovimento>
        findByEntrada_NumeroNotaOrderByDataMovimentoAsc(String numeroNota);

    boolean existsByEntrada_IdAndTipoMovimento(
        Long entradaId,
        String tipoMovimento
    );

	void deleteByEntradaId(Long id);
}