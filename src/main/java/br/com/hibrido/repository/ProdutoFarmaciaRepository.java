package br.com.hibrido.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.hibrido.model.ProdutoFarmacia;

@Repository
public interface ProdutoFarmaciaRepository extends JpaRepository<ProdutoFarmacia, Long> {
}