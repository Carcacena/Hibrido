package br.com.hibrido.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.hibrido.model.CarrinhoMovimento;



@Repository
public interface CarrinhoMovimentoRepository extends JpaRepository<CarrinhoMovimento, Long> {
    	
	List<CarrinhoMovimento> findByCarrinho_NumeroNotaFiscalOrderByDataMovimentoAsc(Integer numeroNotaFiscal);

	List<CarrinhoMovimento> findByCarrinho_IdOrderByDataMovimentoAsc(Long carrinhoId);

	boolean existsByCarrinho_IdAndTipoMovimento(
	        Long carrinhoId,
	        String tipoMovimento
	);
	
	void deleteByCarrinho_Id(Long carrinhoId);
	
	
}