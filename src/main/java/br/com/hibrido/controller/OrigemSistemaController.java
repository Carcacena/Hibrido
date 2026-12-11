package br.com.hibrido.controller;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.model.OrigemSistema;
import br.com.hibrido.service.OrigemSistemaService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/origemsistema")
@RequiredArgsConstructor
public class OrigemSistemaController {

    private final OrigemSistemaService service;

    @GetMapping
    public ResponseEntity<List<OrigemSistema>> listar() {
        return ResponseEntity.ok(service.listarTodas());
    }

    @GetMapping("/principal")
    public ResponseEntity<?> buscarPrincipal() {
        try {
            return ResponseEntity.ok(service.buscarOrigemPrincipal());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    // Endpoint pronto para o front-end de Entradas e Saídas consultar a alíquota pela UF
    @GetMapping("/aliquota")
    public ResponseEntity<?> calcularAliquota(@RequestParam String uf) {
        try {
            String ufOrigem = service.obterUfOrigem();
            BigDecimal aliquota = service.calcularAliquotaPorUf(uf);
            return ResponseEntity.ok(Map.of(
                    "ufOrigem", ufOrigem,
                    "ufTerceiro", uf.trim().toUpperCase(),
                    "aliquota", aliquota
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

   @PostMapping
    public ResponseEntity<?> cadastrar(@RequestBody OrigemSistema dados) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(service.salvar(dados));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
     
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(@PathVariable Long id, @RequestBody OrigemSistema dados) {
        try {
            return ResponseEntity.ok(service.atualizar(id, dados));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id) {
        try {
            service.deletar(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}