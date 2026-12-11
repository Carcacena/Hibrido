package br.com.hibrido.controller;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.dto.EntradaRequestDTO;
import br.com.hibrido.model.Entrada;
import br.com.hibrido.model.Fornecedor;
import br.com.hibrido.repository.FornecedorRepository;
import br.com.hibrido.service.EntradaService;
import br.com.hibrido.service.LogSistemaService;
import jakarta.persistence.Entity;
import jakarta.validation.Valid;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
//@Entity
@Getter
@Setter
@NoArgsConstructor

@CrossOrigin("*")
@RestController
@RequestMapping("/api/entradas")
public class EntradaController {

    @Autowired
    private EntradaService entradaService;

	@Autowired
	private LogSistemaService logSistemaService;

    @Autowired
    private FornecedorRepository fornecedorRepository;

    // 🚀 Ajustado para bater com seu JS (Caso mude a rota na função carregarFornecedores para /api/entradas/fornecedores)
    @GetMapping("/fornecedores")
    public ResponseEntity<List<Fornecedor>> listarFornecedoresParaEntrada() {
        return ResponseEntity.ok(fornecedorRepository.findAll());
    }
    @PostMapping
    public ResponseEntity<?> criarEntrada(
            @Valid @RequestBody EntradaRequestDTO entradaRequestDTO,
            Authentication authentication) {

        try {
            Entrada novaEntrada = entradaService.registrarEntrada(entradaRequestDTO);

            logSistemaService.registrar(
                    authentication.getName(),
                    "ENTRADA",
                    "Entrada registrada - NF " + entradaRequestDTO.getNumeroNota(),
                    true
            );

            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                    "id", novaEntrada.getId(),
                    "numeroNota", novaEntrada.getNumeroNota(),
                    "mensagem", "Entrada registrada com sucesso!"
            ));

        } catch (RuntimeException e) {

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erro interno ao processar a entrada de estoque.");
        }
    }
    
    @PutMapping("/devolver-nota/{numeroNota}")
    public ResponseEntity<?> devolverNota(
            @PathVariable String numeroNota,
            Authentication authentication) {

        try {

            Entrada entradaDevolvida = entradaService.devolverNota(numeroNota);

            logSistemaService.registrar(
                    authentication.getName(),
                    "DEVOLUCAO_ENTRADA",
                    "Devolução da entrada - NF " + numeroNota,
                    true
            );

            return ResponseEntity.ok(entradaDevolvida);

        } catch (RuntimeException e) {

            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        }
    }
    
    

    @GetMapping("/ativas-resumo")
    public ResponseEntity<?> listarNotasAtivasParaEstorno() {
        try {
            var resumo = entradaService.listarNotasAtivasResumo();
            return ResponseEntity.ok(resumo);
        } catch (Exception e) {
            System.out.println("Erro na API Java: " + e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    // ==========================================
    // ✨ NOVOS ENDPOINTS: CONEXÃO COM O PAINEL GERENCIAL FLUTUANTE
    // ==========================================

    // 🔍 1. Rota que filtra as Notas por Data no Painel
    @GetMapping("/filtrar")
    public ResponseEntity<?> filtrarEntradasPorPeriodo(
            @RequestParam("inicio") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam("fim") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fim) {
        try {
            return ResponseEntity.ok(entradaService.buscarEntradasPorPeriodo(inicio, fim));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erro ao filtrar notas: " + e.getMessage());
        }
    }

    // 📋 2. Rota que preenche a tabela de itens do Painel quando clica na nota
    @GetMapping("/{id}/itens") // Rota final: /api/entradas/{id}/itens
    public ResponseEntity<?> obterItensDaEntrada(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(entradaService.buscarItensDaEntrada(id));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Erro no Java: " + e.getMessage());
        }
    }
   
    // ↩️ 3. Rota de estorno por ID seguro disparado de dentro do Painel Gerencial
    @PostMapping("/estornar/{id}")
    public ResponseEntity<?> estornarNotaPorId(
            @PathVariable Long id,
            Authentication authentication) {

        try {

            Entrada entradaEstornada = entradaService.estornarEntrada(id);

            logSistemaService.registrar(
                    authentication.getName(),
                    "DEVOLUCAO_ENTRADA",
                    "Devolução da entrada - NF " + entradaEstornada.getNumeroNota(),
                    true
            );

            return ResponseEntity.ok(entradaEstornada);

        } catch (Exception e) {

            return ResponseEntity.badRequest()
                    .body("Erro ao processar estorno: " + e.getMessage());
        }
    }
	public LogSistemaService getLogSistemaService() {
		return logSistemaService;
	}

	public void setLogSistemaService(LogSistemaService logSistemaService) {
		this.logSistemaService = logSistemaService;
	}
	
	 // 🗑 4. Rota para enviar nota de entrada DEVOLVIDA (Status 2) para a Lixeira Geral
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluirEntradaDevolvida(
            @PathVariable Long id,
            Authentication authentication) {

        try {
            entradaService.excluirEntradaDevolvida(id);

            if (authentication != null) {
                logSistemaService.registrar(
                        authentication.getName(),
                        "EXCLUSAO_ENTRADA_LIXEIRA",
                        "Nota de entrada devolvida enviada para a lixeira - ID " + id,
                        true
                );
            }

            return ResponseEntity.noContent().build();

        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body("Erro ao enviar entrada para a lixeira: " + e.getMessage());
        }
    }
	
	
	
	

}