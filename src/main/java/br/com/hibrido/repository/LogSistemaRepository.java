package br.com.hibrido.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.hibrido.model.LogSistema;


public interface LogSistemaRepository extends JpaRepository<LogSistema, Long> {

    List<LogSistema> findAllByOrderByDataHoraDesc();
}