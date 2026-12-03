package br.com.hibrido.controller;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.hibrido.dto.LoginDTO;
import br.com.hibrido.model.Usuario;
import br.com.hibrido.repository.UsuarioRepository;
import br.com.hibrido.security.JwtService;

@RestController
@RequestMapping("/auth")
public class LoginController {

    private static final Logger logger = LoggerFactory.getLogger(LoginController.class);

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public LoginController(UsuarioRepository usuarioRepository, PasswordEncoder encoder, JwtService jwtService) {
        this.usuarioRepository = usuarioRepository;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginDTO login) {
        logger.info("Tentativa de login para o usuário: {}", login.getLogin());

        if (login.getLogin() == null || login.getSenha() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Collections.singletonMap("error", "Login e senha são obrigatórios."));
        }

        Usuario user = usuarioRepository.findByLogin(login.getLogin().trim());

        if (user == null || !encoder.matches(login.getSenha(), user.getSenha())) {
            logger.warn("Falha de autenticação para o usuário '{}'.", login.getLogin());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Collections.singletonMap("error", "Usuário ou senha inválidos."));
        }

        String token = jwtService.gerarToken(user);
        logger.info("Login bem-sucedido para '{}' (perfil: {}, tipo: {}).", user.getLogin(), user.getPerfil(), user.getTipo());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("usuarioId", user.getId());
        response.put("login", user.getLogin());
        response.put("perfil", user.getPerfil());
        response.put("tipo", user.getTipo());

        return ResponseEntity.ok(response);
    }
}