package br.com.hibrido.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.hibrido.model.OrigemSistema;
import java.util.Optional;
import br.com.hibrido.model.OrigemSistema;
public interface OrigemSistemaRepository extends JpaRepository<OrigemSistema, Long> {
	Optional<OrigemSistema> findByOrigemSistemaTrueAndUnidadeAtivaTrue();
    Optional<OrigemSistema> findFirstByOrigemSistemaTrue();
    boolean existsByCnpj(String cnpj);
    OrigemSistema findByCnpj(String cnpj);
}