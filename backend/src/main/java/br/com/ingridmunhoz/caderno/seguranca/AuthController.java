package br.com.ingridmunhoz.caderno.seguranca;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import java.util.Map;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;

@RestController
class AuthController {

    record LoginPedido(@NotBlank String usuario, @NotBlank String senha) {}

    private final AuthenticationManager authenticationManager;
    private final TokenService tokens;

    AuthController(AuthenticationManager authenticationManager, TokenService tokens) {
        this.authenticationManager = authenticationManager;
        this.tokens = tokens;
    }

    @PostMapping("/api/auth/login")
    ResponseEntity<Void> login(@Valid @RequestBody LoginPedido pedido) {
        try {
            var autenticado = authenticationManager.authenticate(
                    UsernamePasswordAuthenticationToken.unauthenticated(pedido.usuario(), pedido.senha()));
            return ResponseEntity.noContent()
                    .header(HttpHeaders.SET_COOKIE, tokens.cookieDeLogin(autenticado.getName()).toString())
                    .build();
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }

    @PostMapping("/api/auth/sair")
    ResponseEntity<Void> sair() {
        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, tokens.cookieDeSaida().toString())
                .build();
    }

    @GetMapping("/api/admin/eu")
    Map<String, String> eu(Authentication autenticacao) {
        return Map.of("usuario", autenticacao.getName());
    }
}
