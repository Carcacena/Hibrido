package br.com.hibrido.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.hibrido.dto.UsuarioDTO;
import br.com.hibrido.model.Usuario;
import br.com.hibrido.repository.UsuarioRepository;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder encoder;

    // LISTAR TODOS (sem expor senha)
    public List<UsuarioDTO> listarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioDTO::new)
                .toList();
    }

    // BUSCAR POR ID
    public UsuarioDTO buscarPorId(Long id) {
        Usuario usuario = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));
        return new UsuarioDTO(usuario);
    }

    // INCLUIR
    @Transactional
    public UsuarioDTO incluir(Usuario usuario) {
        if (usuario.getLogin() == null || usuario.getLogin().isBlank()) {
            throw new IllegalArgumentException("O login é obrigatório.");
        }
        if (usuarioRepository.existsByLogin(usuario.getLogin().trim())) {
            throw new IllegalArgumentException("Já existe um usuário com este login.");
        }
        if (usuario.getSenha() == null || usuario.getSenha().isBlank()) {
            throw new IllegalArgumentException("A senha é obrigatória.");
        }

        usuario.setLogin(usuario.getLogin().trim());
        usuario.setSenha(encoder.encode(usuario.getSenha()));
        sincronizarPerfilETipo(usuario);

        Usuario salvo = usuarioRepository.save(usuario);
        return new UsuarioDTO(salvo);
    }

    // ALTERAR
    @Transactional
    public UsuarioDTO alterar(Long id, Usuario dadosNovos) {
        Usuario existente = usuarioRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuário não encontrado."));

        if (dadosNovos.getLogin() == null || dadosNovos.getLogin().isBlank()) {
            throw new IllegalArgumentException("O login é obrigatório.");
        }

        String loginLimpo = dadosNovos.getLogin().trim();
        Usuario usuarioComMesmoLogin = usuarioRepository.findByLogin(loginLimpo);
        if (usuarioComMesmoLogin != null && !usuarioComMesmoLogin.getId().equals(id)) {
            throw new IllegalArgumentException("Este login já está sendo usado por outro usuário.");
        }

        existente.setLogin(loginLimpo);

        // Só recriptografa se uma nova senha foi digitada na tela
        if (dadosNovos.getSenha() != null && !dadosNovos.getSenha().isBlank()) {
            existente.setSenha(encoder.encode(dadosNovos.getSenha()));
        }

        existente.setPerfil(dadosNovos.getPerfil());
        sincronizarPerfilETipo(existente);

        Usuario atualizado = usuarioRepository.save(existente);
        return new UsuarioDTO(atualizado);
    }

    // EXCLUIR
    @Transactional
    public void excluir(Long id) {
        if (id == 1L) {
            throw new IllegalArgumentException("O administrador principal do sistema não pode ser excluído.");
        }
        if (!usuarioRepository.existsById(id)) {
            throw new IllegalArgumentException("Usuário não encontrado.");
        }
        usuarioRepository.deleteById(id);
    }

    // Garante integridade entre perfil e tipo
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