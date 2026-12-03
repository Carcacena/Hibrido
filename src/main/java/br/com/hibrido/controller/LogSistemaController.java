package br.com.hibrido.controller;


import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.model.LogSistema;
import br.com.hibrido.service.LogSistemaService;

@RestController
@RequestMapping("/api/logs")
public class LogSistemaController {

    private final LogSistemaService logSistemaService;

    public LogSistemaController(LogSistemaService logSistemaService) {
        this.logSistemaService = logSistemaService;
    }

    @GetMapping
    public ResponseEntity<List<LogSistema>> listarLogs() {
        return ResponseEntity.ok(logSistemaService.listarTodos());
    }

    @DeleteMapping("/lote")
    public ResponseEntity<Void> excluirEmLote(@RequestBody List<Long> ids) {
        logSistemaService.excluirEmLote(ids);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/esvaziar")
    public ResponseEntity<Void> esvaziarLixeira() {
        logSistemaService.esvaziarLixeira();
        return ResponseEntity.noContent().build();
    }
}