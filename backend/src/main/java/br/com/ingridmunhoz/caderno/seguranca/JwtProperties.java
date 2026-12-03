package br.com.ingridmunhoz.caderno.seguranca;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties("caderno.jwt")
record JwtProperties(
        @Size(min = 32, message = "defina JWT_SEGREDO com pelo menos 32 caracteres") String segredo,
        @NotNull Duration validade) {
}
