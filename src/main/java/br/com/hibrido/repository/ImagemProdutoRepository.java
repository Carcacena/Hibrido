package br.com.hibrido.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.hibrido.model.ImagemProduto;


public interface ImagemProdutoRepository extends JpaRepository<ImagemProduto, Long> {
    Optional<ImagemProduto> findByProdutoId(Long produtoId);
}