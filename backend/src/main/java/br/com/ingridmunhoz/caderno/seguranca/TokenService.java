package br.com.ingridmunhoz.caderno.seguranca;

import java.time.Instant;
import org.springframework.http.ResponseCookie;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
class TokenService {

    static final String COOKIE = "caderno_token";
    static final String CAMINHO_DO_COOKIE = "/api/admin";

    private final JwtEncoder encoder;
    private final JwtProperties jwt;

    TokenService(JwtEncoder encoder, JwtProperties jwt) {
        this.encoder = encoder;
        this.jwt = jwt;
    }

    ResponseCookie cookieDeLogin(String usuario) {
        var agora = Instant.now();
        var claims = JwtClaimsSet.builder()
                .subject(usuario)
                .issuedAt(agora)
                .expiresAt(agora.plus(jwt.validade()))
                .build();
        var cabecalho = JwsHeader.with(MacAlgorithm.HS256).build();
        var token = encoder.encode(JwtEncoderParameters.from(cabecalho, claims)).getTokenValue();
        return cookie(token, jwt.validade().toSeconds());
    }

    ResponseCookie cookieDeSaida() {
        return cookie("", 0);
    }

    private static ResponseCookie cookie(String valor, long segundos) {
        return ResponseCookie.from(COOKIE, valor)
                .httpOnly(true)
                .secure(true)
                .sameSite("Strict")
                .path(CAMINHO_DO_COOKIE)
                .maxAge(segundos)
                .build();
    }
}
