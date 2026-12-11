package br.com.hibrido.controller;


import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.model.LixeiraGeral;
import br.com.hibrido.model.LogSistema;
import br.com.hibrido.repository.FornecedorRepository;
import br.com.hibrido.service.EntradaService;
import br.com.hibrido.service.LogSistemaService;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.RequestParam;

@Getter
@Setter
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