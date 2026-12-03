package br.com.hibrido.controller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import br.com.hibrido.model.ImagemIntroducao;
import br.com.hibrido.repository.ImagemIntroducaoRepository;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/midia")
@RequiredArgsConstructor
public class MidiaIntroducaoController {

    private final ImagemIntroducaoRepository repository;

    private String obterDiretorioIntroducao() {
        String volume = System.getenv("RAILWAY_VOLUME_MOUNT_PATH");
        return (volume != null ? volume : "target/classes/static") + "/imagem_introducao/";
    }

    @PostMapping("/upload")
    public ResponseEntity<?> fazerUpload(
            @RequestParam("arquivo") MultipartFile arquivo,
            @RequestParam(value = "titulo", required = false) String titulo) {
        try {
            if (arquivo.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("erro", "O arquivo enviado está vazio."));
            }

            String diretorioDestino = obterDiretorioIntroducao();
            File diretorio = new File(diretorioDestino);
            if (!diretorio.exists()) {
                diretorio.mkdirs();
            }

            String nomeOriginal = arquivo.getOriginalFilename();
            String extensao = (nomeOriginal != null && nomeOriginal.contains("."))
                    ? nomeOriginal.substring(nomeOriginal.lastIndexOf("."))
                    : "";

            String novoNome = UUID.randomUUID().toString() + extensao;
            Files.write(Paths.get(diretorioDestino + novoNome), arquivo.getBytes());

            String urlRelativa = "/imagem_introducao/" + novoNome;

            ImagemIntroducao registro = new ImagemIntroducao();
            registro.setTitulo((titulo != null && !titulo.trim().isEmpty()) ? titulo.trim() : nomeOriginal);
            registro.setNomeArquivo(novoNome);
            registro.setCaminho(urlRelativa);
            registro.setDataCadastro(LocalDateTime.now());

            ImagemIntroducao salvo = repository.save(registro);

            return ResponseEntity.ok(Map.of(
                    "id", salvo.getId(),
                    "titulo", salvo.getTitulo(),
                    "url", salvo.getCaminho(),
                    "mensagem", "Imagem salva e registrada no banco com sucesso!"
            ));

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("erro", "Falha de gravação: " + e.getMessage()));
        }
    }

    @GetMapping("/introducao")
    public ResponseEntity<List<ImagemIntroducao>> listarImagensIntroducao() {
        return ResponseEntity.ok(repository.findAllByOrderByDataCadastroDesc());
    }

    @DeleteMapping("/introducao/{id}")
    public ResponseEntity<?> excluirImagem(@PathVariable Long id) {
        return repository.findById(id).map(img -> {
            try {
                String base = System.getenv("RAILWAY_VOLUME_MOUNT_PATH") != null
                        ? System.getenv("RAILWAY_VOLUME_MOUNT_PATH")
                        : "target/classes/static";

                Path caminhoFisico = Paths.get(base + img.getCaminho());
                Files.deleteIfExists(caminhoFisico);
                repository.delete(img);

                return ResponseEntity.ok(Map.of("mensagem", "Imagem removida com sucesso!"));
            } catch (IOException e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(Map.of("erro", "Erro ao apagar arquivo físico: " + e.getMessage()));
            }
        }).orElse(ResponseEntity.notFound().build());
    }
}