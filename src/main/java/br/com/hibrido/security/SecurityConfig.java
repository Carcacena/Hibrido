package br.com.hibrido.security;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

	@Autowired
	private JwtFilter jwtFilter;

	@Bean
	CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration configuration = new CorsConfiguration();
		configuration.setAllowedOriginPatterns(List.of("http://localhost:*", "https://*.up.railway.app"));
		configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
		configuration.setAllowedHeaders(List.of("Authorization", "Content-Type", "Cache-Control"));
		configuration.setExposedHeaders(List.of("Authorization"));
		configuration.setAllowCredentials(true);

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", configuration);
		return source;
	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		return http.csrf(csrf -> csrf.disable()).cors(Customizer.withDefaults())
				.sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.authorizeHttpRequests(auth -> auth
						// 1. Pré-flight CORS e porta de entrada do Login
						.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll().requestMatchers("/auth/login")
						.permitAll()

						// 2. Arquivos estáticos visuais e pastas de imagens
						.requestMatchers("/",
								"/index.html",	 
								"/favicon.ico",
								"/error", 
								"/login/**",
								"/idiomas/**", 
								"/menu/**",
								"/fornecedores/**",
								"/clientes/**",
								"/componentes-js/**",
								"/lixeira/**",
								"/modelagem_cpf_cnpj_uf_cep/**",
								"/origemSistema/**",
								"/produto/**",
								"/imagem_introducao/**",
								"/imagem_produto/**",
								"/entradas/**",
								"/vendas/**",
								"/relatorios/**")
						.permitAll()
						// 3. Mídia: Vitrine (Introdução) e Fotos de Produtos
						.requestMatchers(HttpMethod.GET, "/api/midia/introducao").permitAll()
						.requestMatchers(HttpMethod.POST, "/api/midia/upload").hasRole("ADMIN")
						.requestMatchers("/api/midia/introducao/**").hasRole("ADMIN")

						.requestMatchers(HttpMethod.GET, "/api/midia/produto/**").authenticated()
						.requestMatchers("/api/midia/produto/**").hasRole("ADMIN")

						// 4. Rotas exclusivas de Administrador (tipo = 0 -> ROLE_ADMIN)
						.requestMatchers("/usuarios", "/usuarios/**").hasRole("ADMIN")
						.requestMatchers(HttpMethod.DELETE, "/api/produtos/**").hasRole("ADMIN")

						// 5. Segurança Total: qualquer outra rota de API exige Token JWT válido
						.anyRequest().authenticated())
				.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class).build();
	}

	@Bean
	public AuthenticationManager authenticationManager(AuthenticationConfiguration authConfig) throws Exception {
		return authConfig.getAuthenticationManager();
	}

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}
}
