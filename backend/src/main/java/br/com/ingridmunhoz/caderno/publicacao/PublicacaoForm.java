package br.com.ingridmunhoz.caderno.publicacao;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record PublicacaoForm(
        @NotNull Tipo tipo,
        @NotNull Status status,
        @NotBlank @Size(max = 200) String titulo,
        @NotBlank @Size(max = 200)
        @Pattern(regexp = "[a-z0-9]+(-[a-z0-9]+)*", message = "use só letras minúsculas, números e hífens")
        String slug,
        @Size(max = 500) String resumo,
        @NotBlank String conteudo,
        @Size(max = 1000)
        @Pattern(regexp = "https://\\S+", message = "a capa precisa ser um endereço https")
        String capa,
        @Valid Exercicios exercicios) {
}
