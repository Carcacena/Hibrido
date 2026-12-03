package br.com.hibrido.controller;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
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

import br.com.hibrido.model.ImagemProduto;
import br.com.hibrido.repository.ImagemProdutoRepository;
import br.com.hibrido.repository.ProdutoRepository;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/midia/produto")
@RequiredArgsConstructor
public class MidiaProdutoController {

    private final ImagemProdutoRepository imagemProdutoRepository;
    private final ProdutoRepository produtoRepository;

    private String obterDiretorioProdutos() {
        String volume = System.getenv("RAILWAY_VOLUME_MOUNT_PATH");
        return (volume != null ? volume : "target/classes/static") + "/imagem_produto/";
    }

    @PostMapping("/{produtoId}")
    public ResponseEntity<?> uploadFotoProduto(
            @PathVariable Long produtoId,
            @RequestParam("arquivo") MultipartFile arquivo) {
        try {
            if (arquivo.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("erro", "Selecione uma imagem válida."));
            }

            var produtoOpt = produtoRepository.findById(produtoId);
            if (produtoOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("erro", "Produto não encontrado no banco."));
            }

            String diretorioDestino = obterDiretorioProdutos();
            File dir = new File(diretorioDestino);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String nomeOriginal = arquivo.getOriginalFilename();
            String ext = (nomeOriginal != null && nomeOriginal.contains("."))
                    ? nomeOriginal.substring(nomeOriginal.lastIndexOf("."))
                    : ".jpg";
            String novoNome = "prod_" + produtoId + "_" + UUID.randomUUID().toString().substring(0, 8) + ext;

            Files.write(Paths.get(diretorioDestino + novoNome), arquivo.getBytes());
            String urlRelativa = "/imagem_produto/" + novoNome;

            ImagemProduto img = imagemProdutoRepository.findByProdutoId(produtoId)
                    .orElse(new ImagemProduto());

            if (img.getCaminhoUrl() != null) {
                String base = System.getenv("RAILWAY_VOLUME_MOUNT_PATH") != null
                        ? System.getenv("RAILWAY_VOLUME_MOUNT_PATH")
                        : "target/classes/static";
                Files.deleteIfExists(Paths.get(base + img.getCaminhoUrl()));
            }

            img.setProduto(produtoOpt.get());
            img.setNomeArquivo(novoNome);
            img.setCaminhoUrl(urlRelativa);
            img.setDataCadastro(LocalDateTime.now());
            imagemProdutoRepository.save(img);

            return ResponseEntity.ok(Map.of(
                    "url", urlRelativa,
                    "mensagem", "Foto do produto salva com sucesso!"
            ));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("erro", "Erro ao gravar foto: " + e.getMessage()));
        }
    }

    @GetMapping("/{produtoId}")
    public ResponseEntity<?> buscarFotoProduto(@PathVariable Long produtoId) {
        return imagemProdutoRepository.findByProdutoId(produtoId)
                .map(img -> ResponseEntity.ok(Map.of("url", img.getCaminhoUrl())))
                .orElse(ResponseEntity.ok(Map.of("url", "")));
    }

    @DeleteMapping("/{produtoId}")
    public ResponseEntity<?> excluirFotoProduto(@PathVariable Long produtoId) {
        return imagemProdutoRepository.findByProdutoId(produtoId).map(img -> {
            try {
                String base = System.getenv("RAILWAY_VOLUME_MOUNT_PATH") != null
                        ? System.getenv("RAILWAY_VOLUME_MOUNT_PATH")
                        : "target/classes/static";
                Files.deleteIfExists(Paths.get(base + img.getCaminhoUrl()));
                imagemProdutoRepository.delete(img);
                return ResponseEntity.ok(Map.of("mensagem", "Foto do produto removida com sucesso!"));
            } catch (IOException e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body(Map.of("erro", "Erro ao apagar foto: " + e.getMessage()));
            }
        }).orElse(ResponseEntity.notFound().build());
    }
}