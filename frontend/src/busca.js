// O trecho vem do texto em Markdown: tira as marcas para ficar só a leitura.
export const limparTrecho = (trecho) => (trecho ?? '')
  .replace(/!\[[^\]]*\]\([^)]*\)?/g, ' ') // imagem, áudio e vídeo
  .replace(/\[([^\]]*)\]\([^)]*\)?/g, '$1') // link vira só o texto
  .replace(/```\w*/g, ' ')
  .replace(/(^|\s)#{1,6}\s/g, '$1')
  .replace(/\(\s*[xX]?\s*\)\s/g, '') // opções do quiz
  .replace(/^(certo|errado):\s*/gim, '')
  .replace(/[*_`>[\]]/g, '')
  .replace(/\s+/g, ' ')
  .trim()

// O termo encontrado vem entre « e »: as partes ímpares são o termo.
export const partesDoTrecho = (trecho) => limparTrecho(trecho).split(/[«»]/)
