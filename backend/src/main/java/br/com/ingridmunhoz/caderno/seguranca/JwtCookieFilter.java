package br.com.ingridmunhoz.caderno.seguranca;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.WebUtils;

/**
 * Lê o JWT do cookie HttpOnly e, se for válido, marca a requisição como autenticada.
 * Não mexe no CSRF: o navegador manda o cookie sozinho, então o CSRF continua obrigatório.
 */
class JwtCookieFilter extends OncePerRequestFilter {

    private final JwtDecoder decoder;

    JwtCookieFilter(JwtDecoder decoder) {
        this.decoder = decoder;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest requisicao, HttpServletResponse resposta, FilterChain cadeia)
            throws ServletException, IOException {
        var cookie = WebUtils.getCookie(requisicao, TokenService.COOKIE);
        if (cookie != null && !cookie.getValue().isBlank()) {
            try {
                var jwt = decoder.decode(cookie.getValue());
                var autenticacao = UsernamePasswordAuthenticationToken.authenticated(jwt.getSubject(), null, List.of());
                var contexto = SecurityContextHolder.createEmptyContext();
                contexto.setAuthentication(autenticacao);
                SecurityContextHolder.setContext(contexto);
            } catch (JwtException tokenInvalido) {
                // token adulterado ou vencido: segue como anônima e as rotas protegidas respondem 401
            }
        }
        cadeia.doFilter(requisicao, resposta);
    }
}
