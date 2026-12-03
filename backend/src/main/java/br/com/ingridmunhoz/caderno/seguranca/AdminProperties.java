package br.com.ingridmunhoz.caderno.seguranca;

import jakarta.validation.constraints.NotBlank;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties("caderno.admin")
record AdminProperties(
        @NotBlank String usuario,
        @NotBlank(message = "defina ADMIN_SENHA_HASH (hash BCrypt da senha do admin)") String senhaHash) {
}
