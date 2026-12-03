INSERT INTO publicacao (tipo, status, titulo, slug, resumo, conteudo, publicado_em)
VALUES (
    'POST',
    'PUBLICADO',
    'Primeiro post',
    'primeiro-post',
    'Post de exemplo para testar a API.',
    '# Primeiro post

Conteúdo de exemplo em **Markdown**.',
    now()
);

INSERT INTO publicacao (tipo, status, titulo, slug, resumo, conteudo)
VALUES (
    'AULA',
    'RASCUNHO',
    'Aula em rascunho',
    'aula-em-rascunho',
    'Aula de exemplo que ainda não foi publicada.',
    '# Aula em rascunho

Este conteúdo não pode aparecer na API pública.'
);
