// Cada item de uma lista editável ganha uma chave local, para o React não confundir as linhas ao reordenar.
let proximaChave = 1
export const comChave = (item) => ({ ...item, chave: proximaChave++ })

// Antes de salvar, a chave local sai: ela não existe no back-end.
export function semChave(item) {
  const copia = { ...item }
  delete copia.chave
  return copia
}
