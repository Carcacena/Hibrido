package br.com.hibrido.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.hibrido.model.ContaPagar;


public interface ContasPagarRepository
	extends JpaRepository<ContaPagar, Long> {
	

List<ContaPagar> findAllByOrderByDataVencimentoAsc();

List<ContaPagar> findByFornecedorIdOrderByDataVencimentoAsc(Long fornecedorId);

List<ContaPagar> findByNumeroNotaFiscalAndSerieOrderByNumeroParcelaAsc(Integer numeroNotaFiscal, String serie);

List<ContaPagar> findByNumeroEntrada(String numeroEntrada);
}



