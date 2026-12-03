package br.com.ingridmunhoz.caderno.midia;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import tools.jackson.databind.json.JsonMapper;

/**
 * Gera o "client token" do Vercel Blob, como faz generateClientTokenFromReadWriteToken
 * no SDK JavaScript (@vercel/blob): um JSON com as regras do upload, em Base64,
 * assinado com HMAC-SHA256 usando o token de leitura e escrita como chave.
 */
final class BlobClientToken {

    private BlobClientToken() {
    }

    static String gerar(String tokenLeituraEscrita, Map<String, Object> regras, JsonMapper json) {
        // formato do token: vercel_blob_rw_<idDaLoja>_<segredo>
        var partes = tokenLeituraEscrita.split("_");
        if (partes.length < 5) {
            throw new IllegalArgumentException("BLOB_READ_WRITE_TOKEN inválido");
        }
        var idDaLoja = partes[3];
        var base64 = Base64.getEncoder();
        var payload = base64.encodeToString(json.writeValueAsBytes(regras));
        var assinatura = HexFormat.of().formatHex(hmacSha256(tokenLeituraEscrita, payload));
        var assinado = base64.encodeToString((assinatura + "." + payload).getBytes(StandardCharsets.UTF_8));
        return "vercel_blob_client_" + idDaLoja + "_" + assinado;
    }

    private static byte[] hmacSha256(String chave, String dados) {
        try {
            var mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(chave.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            return mac.doFinal(dados.getBytes(StandardCharsets.UTF_8));
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException("HMAC-SHA256 indisponível", e);
        }
    }
}
