package br.com.hibrido.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.model.Usuario;
import br.com.hibrido.repository.UsuarioRepository;

@RestController
@RequestMapping("/usuarios")
public class UsuarioController {

    @Autowired
    private PasswordEncoder encoder;

    @Autowired
    private UsuarioRepository usuarioRepository;

    // LISTAR
    @GetMapping
    public List<Usuario> listarUsuarios() {
        return usuarioRepository.findAll();
    }

    // INCLUIR
    @PostMapping
    public ResponseEntity<?> incluirUsuario(@RequestBody Usuario usuario) {
        if (usuarioRepository.existsByLogin(usuario.getLogin())) {
            return ResponseEntity.badRequest().body("Login já cadastrado.");
        }

        usuario.setSenha(encoder.encode(usuario.getSenha()));
        sincronizarPerfilETipo(usuario);

        return ResponseEntity.ok(usuarioRepository.save(usuario));
    }

    // ALTERAR
    @PutMapping("/{id}")
    public ResponseEntity<?> alterar(@PathVariable Long id, @RequestBody Usuario usuario) {
        Usuario u = usuarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        u.setLogin(usuario.getLogin());

        // Só altera a senha se uma nova senha foi digitada na tela
        if (usuario.getSenha() != null && !usuario.getSenha().isBlank()) {
            u.setSenha(encoder.encode(usuario.getSenha()));
        }

        u.setPerfil(usuario.getPerfil());
        sincronizarPerfilETipo(u);

        return ResponseEntity.ok(usuarioRepository.save(u));
    }

    // EXCLUIR
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluirUsuario(@PathVariable Long id) {
        if (id == 1L) {
            return ResponseEntity.badRequest().body("O usuário administrador principal não pode ser excluído.");
        }
        usuarioRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Garante que perfil e tipo nunca fiquem dessincronizados no banco
    private void sincronizarPerfilETipo(Usuario usuario) {
        if ("adm".equalsIgnoreCase(usuario.getPerfil())) {
            usuario.setPerfil("adm");
            usuario.setTipo(0);
        } else {
            usuario.setPerfil("usuario");
            usuario.setTipo(1);
        }
    }
}