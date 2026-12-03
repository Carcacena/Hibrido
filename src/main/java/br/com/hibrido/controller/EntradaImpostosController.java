package br.com.hibrido.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.dto.EntradaImpostosDTO;
import br.com.hibrido.model.EntradaImpostos;
import br.com.hibrido.service.EntradaImpostosService;


@CrossOrigin("*")
@RestController
@RequestMapping("/api/entradas/{entradaId}/impostos")
public class EntradaImpostosController {

    @Autowired
    private EntradaImpostosService entradaImpostosService;

    // 🔍 Busca os impostos já lançados dessa nota
    @GetMapping
    public ResponseEntity<?> buscar(@PathVariable Long entradaId) {
        try {
            EntradaImpostos impostos = entradaImpostosService.buscarPorEntrada(entradaId);
            return ResponseEntity.ok(impostos);
        } catch (RuntimeException e) {
            return ResponseEntity.noContent().build();
        }
    }

    // 💾 Salva ou atualiza os impostos da nota
    @PostMapping
    public ResponseEntity<?> salvar(@PathVariable Long entradaId, @RequestBody EntradaImpostosDTO dto) {
        try {
            EntradaImpostos salvo = entradaImpostosService.salvarOuAtualizar(entradaId, dto);
            return ResponseEntity.ok(salvo);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}