// Conversão entre número e texto digitado em pt-BR ("1.234,56" ou "1234.56")

export function lerNumero(texto: string): number | null {
  const limpo = texto.trim()
  if (limpo === '') return null
  const normalizado = limpo.includes(',') ? limpo.replace(/\./g, '').replace(',', '.') : limpo
  const valor = Number(normalizado)
  return Number.isFinite(valor) ? valor : null
}

export function numeroParaTexto(valor: number | null | undefined): string {
  return valor === null || valor === undefined ? '' : String(valor).replace('.', ',')
}
