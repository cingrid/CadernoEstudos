package br.com.ingridmunhoz.caderno.midia;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.LinkedHashMap;
import java.util.List;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.json.JsonMapper;

class BlobClientTokenTest {

    // Gerado com generateClientTokenFromReadWriteToken do @vercel/blob 2.9.0, com as mesmas entradas.
    static final String ESPERADO_DO_SDK = "vercel_blob_client_LojaTeste123_MWFhOGVlNzk3NDIyYTVkNjkzOTRiODQ3Y2NkNGEyZjc4YzMwOWNmNzIxODAwZmYzOGY5ZGQ1ZTAzMWM3MTE4MS5leUp3WVhSb2JtRnRaU0k2SW0xcFpHbGhMMlp2ZEc4dWNHNW5JaXdpWVd4c2IzZGxaRU52Ym5SbGJuUlVlWEJsY3lJNld5SnBiV0ZuWlM5d2JtY2lMQ0oyYVdSbGJ5OXRjRFFpWFN3aWJXRjRhVzExYlZOcGVtVkpia0o1ZEdWeklqb3hNRFE0TlRjMkxDSmhaR1JTWVc1a2IyMVRkV1ptYVhnaU9uUnlkV1VzSW5aaGJHbGtWVzUwYVd3aU9qRTRNREF3TURBd01EQXdNREI5";

    @Test
    void geraOMesmoTokenQueOSdkJavaScript() {
        var regras = new LinkedHashMap<String, Object>();
        regras.put("pathname", "midia/foto.png");
        regras.put("allowedContentTypes", List.of("image/png", "video/mp4"));
        regras.put("maximumSizeInBytes", 1048576L);
        regras.put("addRandomSuffix", true);
        regras.put("validUntil", 1800000000000L);

        var token = BlobClientToken.gerar(
                "vercel_blob_rw_LojaTeste123_segredoFalsoSoParaTeste", regras, JsonMapper.builder().build());

        assertEquals(ESPERADO_DO_SDK, token);
    }
}
