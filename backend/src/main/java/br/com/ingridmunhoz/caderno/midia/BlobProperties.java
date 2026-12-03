package br.com.ingridmunhoz.caderno.midia;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.util.unit.DataSize;

@ConfigurationProperties("caderno.blob")
record BlobProperties(String token, DataSize tamanhoMaximo) {

    boolean configurado() {
        return token != null && token.startsWith("vercel_blob_rw_");
    }
}
