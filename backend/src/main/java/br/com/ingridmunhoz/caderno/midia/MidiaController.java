package br.com.ingridmunhoz.caderno.midia;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.Duration;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.json.JsonMapper;

/**
 * Faz o papel do handleUpload do SDK: o navegador pede um token e depois envia o arquivo
 * direto para o Vercel Blob, sem passar pelo servidor.
 */
@RestController
@EnableConfigurationProperties(BlobProperties.class)
class MidiaController {

    static final String GERAR_TOKEN = "blob.generate-client-token";
    static final Pattern CAMINHO_VALIDO = Pattern.compile("midia/[a-z0-9]+(-[a-z0-9]+)*\\.[a-z0-9]{2,5}");
    static final List<String> TIPOS_PERMITIDOS = List.of(
            "image/jpeg", "image/png", "image/webp", "image/gif", "image/avif",
            "audio/mpeg", "audio/mp4", "audio/x-m4a", "audio/aac", "audio/ogg", "audio/wav", "audio/webm",
            "video/mp4", "video/webm", "video/quicktime");
    static final Duration VALIDADE = Duration.ofHours(1);

    record PedidoDeToken(@NotBlank String type, @NotNull @Valid Dados payload) {
        record Dados(@NotBlank String pathname) {}
    }

    private final BlobProperties blob;
    private final JsonMapper json;

    MidiaController(BlobProperties blob, JsonMapper json) {
        this.blob = blob;
        this.json = json;
    }

    @PostMapping("/api/admin/midia/token")
    Map<String, String> token(@Valid @RequestBody PedidoDeToken pedido) {
        if (!GERAR_TOKEN.equals(pedido.type())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "tipo de pedido não suportado");
        }
        var caminho = pedido.payload().pathname();
        if (!CAMINHO_VALIDO.matcher(caminho).matches()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "nome de arquivo inválido");
        }
        if (!blob.configurado()) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "defina BLOB_READ_WRITE_TOKEN");
        }

        var regras = new LinkedHashMap<String, Object>();
        regras.put("pathname", caminho);
        regras.put("allowedContentTypes", TIPOS_PERMITIDOS);
        regras.put("maximumSizeInBytes", blob.tamanhoMaximo().toBytes());
        regras.put("addRandomSuffix", true);
        regras.put("validUntil", Instant.now().plus(VALIDADE).toEpochMilli());

        return Map.of("type", GERAR_TOKEN, "clientToken", BlobClientToken.gerar(blob.token(), regras, json));
    }
}
