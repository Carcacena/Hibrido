package br.com.hibrido.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import br.com.hibrido.model.Carrinho;



@Repository
public interface CarrinhoRepository extends JpaRepository<Carrinho, Long> {

    List<Carrinho> findByNumeroPedidoAndStatus(String numeroPedido, Integer status);

    List<Carrinho> findByDataCriacaoBetweenOrderByDataCriacaoDesc(
        LocalDateTime inicio, LocalDateTime fim
    );

    List<Carrinho> findByNumeroPedidoOrderByIdAsc(String numeroPedido);
    @Query("SELECT c.numeroPedido, COALESCE(cb.nome, 'Consumidor Final'), SUM(c.quantidade * c.precoPraticado) " +
    	       "FROM Carrinho c " +
    	       "LEFT JOIN c.cliente cli " +
    	       "LEFT JOIN cli.cadastroBase cb " +
    	       "WHERE c.dataCriacao BETWEEN :inicio AND :fim " +
    	       "AND c.status = 1 " +
    	       "GROUP BY c.numeroPedido, cb.nome " +
    	       "ORDER BY MAX(c.dataCriacao) DESC")
    	List<Object[]> buscarVendasPorPeriodo(
    	    @Param("inicio") LocalDateTime inicio,
    	    @Param("fim") LocalDateTime fim
    	);  
    void deleteByNumeroPedido(String numeroPedido);

    // ====================================================================
    // 🔥 A SOLUÇÃO COMPLETA: Força o carregamento do Produto e Cliente
    // ====================================================================
    @Query("SELECT c FROM Carrinho c " +
           "JOIN FETCH c.produto " +
           "JOIN FETCH c.cliente " +
           "WHERE c.numeroPedido = :numeroPedido " +
           "ORDER BY c.id ASC")
    List<Carrinho> buscarPedidoComRelacionamentos(@Param("numeroPedido") String numeroPedido);
}