package br.com.ingridmunhoz.caderno.site;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;

/** O que o painel envia. A ordem da lista é a ordem em que os itens aparecem no site. */
final class SiteForms {

    private SiteForms() {
    }

    record PosForm(
            @NotBlank @Size(max = 200) String titulo,
            @Size(max = 200) String instituicao,
            @Size(max = 200) String previsao,
            @Size(max = 100) String situacao,
            @Size(max = 1000) String descricao,
            @NotNull @Size(max = 30) List<@Valid @NotNull EtapaForm> etapas) {
    }

    record EtapaForm(@NotBlank @Size(max = 100) String tag, @Size(max = 500) String descricao) {
    }

    record ProjetoForm(
            @NotBlank @Size(max = 200) String nome,
            @Size(max = 500) String descricao,
            @Size(max = 200) String stack,
            // Um endereço do próprio site (/cursos/consumer) ou externo (https://github.com/...).
            @Size(max = 1000)
            @Pattern(regexp = "(/|https://)\\S*", message = "use um endereço do site (/...) ou https://...")
            String link) {
    }

    record CertificacaoForm(
            @NotBlank @Size(max = 200) String nome,
            @Size(max = 200) String codigo,
            @NotNull @Pattern(regexp = "#[0-9a-fA-F]{6}", message = "use uma cor no formato #rrggbb") String cor,
            boolean concluida) {
    }
}
