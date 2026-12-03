package br.com.ingridmunhoz.caderno.curso;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ModuloForm(
        @NotBlank @Size(max = 200) String titulo,
        @Size(max = 500) String descricao,
        @Size(max = 40) String duracao,
        @NotNull @Pattern(regexp = "#[0-9a-fA-F]{6}", message = "use uma cor no formato #rrggbb") String cor,
        Long publicacaoId) {
}
