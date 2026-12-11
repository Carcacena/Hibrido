package br.com.hibrido.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.model.LogSistema;
import br.com.hibrido.repository.LogSistemaRepository;

@Service
public class LogSistemaService {

    private final LogSistemaRepository repository;

    public LogSistemaService(LogSistemaRepository repository) {
        this.repository = repository;
    }

    public void registrar(
            String usuario,
            String acao,
            String detalhe,
            boolean sucesso) {

        LogSistema log = new LogSistema();

        log.setDataHora(LocalDateTime.now());
        log.setUsuario(usuario);
        log.setAcao(acao);
        log.setDetalhe(detalhe);
        log.setSucesso(sucesso);

        repository.save(log);
        System.out.println(">>> LOG SISTEMA GRAVADO NO REPOSITORY");
    }

    public List<LogSistema> listarTodos() {
        return repository.findAllByOrderByDataHoraDesc();
    }

    @Transactional
    public void excluirEmLote(List<Long> ids) {
        if (ids != null && !ids.isEmpty()) {
            repository.deleteAllById(ids);
        }
    }

    @Transactional
    public void esvaziarLixeira() {
        repository.deleteAll();
    }
}