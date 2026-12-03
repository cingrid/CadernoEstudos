package br.com.ingridmunhoz.caderno;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		"caderno.admin.senha-hash=$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5BWX4Z7yB8C0iH1m8tHv5WZQx6v3u",
		"caderno.jwt.segredo=segredo-so-para-teste-com-mais-de-32-caracteres"
})
class CadernoBackendApplicationTests {

	@Test
	void contextLoads() {
	}

}
