-- Quiz e flashcards de uma aula, num JSON validado pelo back-end (ver publicacao/Exercicios.java).
ALTER TABLE publicacao ADD COLUMN exercicios TEXT;

-- O quiz agora vem só do JSON. A aula de exemplo do Módulo 1 (V4) tinha um bloco ```quiz no texto:
-- onde ela ainda existir, a pergunta vai para o JSON e o bloco vira o marcador ```exercicios,
-- que diz em que ponto do texto os exercícios aparecem.
UPDATE publicacao
SET exercicios = '{"quiz":[{"pergunta":"Dois sistemas precisam reagir ao mesmo evento “cliente atualizou endereço”. O que usar?","opcoes":["Uma fila, com os dois sistemas lendo dela","Um tópico com uma subscription para cada sistema","O cadastro chama os dois sistemas por REST"],"certa":1,"explicacao":"Isso. Cada subscription recebe a sua cópia do evento.","dica":"Ainda não. Numa fila, cada mensagem vai para um consumidor só."}],"flashcards":[]}',
    conteudo = regexp_replace(conteudo, '```quiz\n.*?\n```', '```exercicios\n```')
WHERE slug = 'consumer-01-arquitetura-orientada-a-eventos' AND conteudo LIKE '%```quiz%';
