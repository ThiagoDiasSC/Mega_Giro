import { lerNumero } from './numero'

// true se outro registro (diferente do que está sendo editado) já usa o código
export function codigoDuplicado<T extends { id: string; codigo: string }>(
  itens: T[],
  codigo: string,
  atual: T | null,
) {
  const alvo = codigo.trim().toUpperCase()
  return itens.some((i) => i.codigo.trim().toUpperCase() === alvo && i.id !== atual?.id)
}

// Mensagem de erro para inteiros maiores que zero (ou '' se válido / vazio)
export function erroInteiroPositivo(texto: string) {
  if (texto.trim() === '') return ''
  const n = lerNumero(texto)
  return n !== null && Number.isInteger(n) && n > 0 ? '' : 'Informe um número inteiro maior que zero.'
}

// Mensagem de erro para valores maiores que zero (ou '' se válido / vazio)
export function erroPositivo(texto: string) {
  if (texto.trim() === '') return ''
  const n = lerNumero(texto)
  return n !== null && n > 0 ? '' : 'Informe um valor maior que zero.'
}
