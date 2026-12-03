package br.com.hibrido.security;

import java.util.Date;
import java.util.HexFormat;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import br.com.hibrido.model.Usuario;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration:86400000}")
    private long expiration;

    private SecretKey getSigningKey() {
        byte[] keyBytes = HexFormat.of().parseHex(this.secret.trim());
        return Keys.hmacShaKeyFor(keyBytes);
    }

    // Gera o token carregando login, perfil e tipo (0=adm, 1=usuario)
    public String gerarToken(Usuario usuario) {
        return Jwts.builder()
                .subject(usuario.getLogin())
                .claim("id", usuario.getId())
                .claim("perfil", usuario.getPerfil())
                .claim("tipo", usuario.getTipo())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(getSigningKey())
                .compact();
    }

    public String extrairUsername(String token) {
        return extrairTodasClaims(token).getSubject();
    }

    public Integer extrairTipo(String token) {
        return extrairTodasClaims(token).get("tipo", Integer.class);
    }

    public boolean validarToken(String token, UserDetails userDetails) {
        final String username = extrairUsername(token);
        return username.equals(userDetails.getUsername()) && !isTokenExpirado(token);
    }

    private boolean isTokenExpirado(String token) {
        return extrairTodasClaims(token).getExpiration().before(new Date());
    }

    private Claims extrairTodasClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}