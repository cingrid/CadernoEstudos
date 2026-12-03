package br.com.ingridmunhoz.caderno.curso;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;

/** O que o painel envia. A ordem da lista de módulos define o número de cada um (1, 2, 3...). */
public record CursoForm(
        @NotBlank @Size(max = 100)
        @Pattern(regexp = "[a-z0-9]+(-[a-z0-9]+)*", message = "use só letras minúsculas, números e hífens")
        String slug,
        @NotBlank @Size(max = 200) String titulo,
        @Size(max = 200) String stack,
        @Size(max = 300) String chamada,
        @Size(max = 1000) String resumo,
        String sobre,
        @Size(max = 1000)
        @Pattern(regexp = "https://\\S+", message = "a capa precisa ser um endereço https")
        String capa,
        @NotNull @Size(max = 60) List<@Valid @NotNull ModuloForm> modulos) {
}
