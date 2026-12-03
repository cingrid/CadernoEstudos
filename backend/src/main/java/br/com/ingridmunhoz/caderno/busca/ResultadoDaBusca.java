package br.com.ingridmunhoz.caderno.busca;

import java.time.Instant;

/**
 * Um item encontrado. tipo é CURSO, AULA, POST, PROJETO ou NOTA; link é o endereço no site;
 * trecho é a parte do texto onde o termo aparece, com o termo entre « e ».
 */
public record ResultadoDaBusca(
        String tipo,
        String titulo,
        String contexto,
        String resumo,
        String trecho,
        String link,
        String capa,
        Instant data) {
}
