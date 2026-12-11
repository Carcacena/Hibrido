package br.com.hibrido.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import br.com.hibrido.model.LixeiraGeral;
import br.com.hibrido.service.LixeiraGeralService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/lixeira-geral")
public class LixeiraGeralController {

    private final LixeiraGeralService service;

    public LixeiraGeralController(LixeiraGeralService service) {
        this.service = service;
    }

    @GetMapping
    public List<LixeiraGeral> listar(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {

        if (inicio != null && fim != null) {
            return service.listarPorPeriodo(inicio, fim);
        }
        return service.listarTodos();
    }

    @PutMapping("/{id}/restaurar")
    public ResponseEntity<?> restaurar(@PathVariable Long id) {
        try {
            service.restaurar(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluirDefinitivamente(@PathVariable Long id) {
        try {
            service.excluirDefinitivamente(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}