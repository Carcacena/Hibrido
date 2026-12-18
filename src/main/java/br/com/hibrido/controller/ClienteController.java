package br.com.hibrido.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.model.Cliente;
import br.com.hibrido.repository.ClienteRepository;
import br.com.hibrido.service.ClienteService;


@RestController
@RequestMapping("/api/clientes") // ⚡ ADICIONADO O /api AQUI!
public class ClienteController {

	@Autowired
    private ClienteService clienteService;
	
	
    @Autowired
    private ClienteRepository clienteRepository;

    // 🟢 CADASTRAR NOVO CLIENTE (POST)
    @PostMapping
    public ResponseEntity<Cliente> cadastrar(@RequestBody Cliente cliente) {
        // Salva o cliente vindo direto do JSON do front-end
        return ResponseEntity.ok(clienteRepository.save(cliente));
    }

    // 📦 LISTAR TODOS OS CLIENTES (GET)
    @GetMapping
    public ResponseEntity<List<Cliente>> listar() {
        return ResponseEntity.ok(clienteRepository.findAll());
    }

  
    // 🔵 ATUALIZAR CLIENTE EXISTENTE (PUT)
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @RequestBody Cliente clienteDados) {
        try {
            clienteDados.setId(id);
            Cliente clienteAtualizado = clienteService.salvar(clienteDados);
            return ResponseEntity.ok(clienteAtualizado);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    // 🔴 EXCLUIR CLIENTE DO BANCO (DELETE)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        Cliente cliente = clienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));

        clienteRepository.delete(cliente);
        return ResponseEntity.noContent().build();
    }
}