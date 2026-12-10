import type { TipoRegra } from '../types/cadastros'

export const tiposRegra: { valor: TipoRegra; rotulo: string; descricao: string }[] = [
  { valor: 'combo', rotulo: 'Combo', descricao: 'Produto A + Produto B, com ressarcimento por adesão.' },
  { valor: 'preco-fixo', rotulo: 'Preço fixo', descricao: 'Preço alvo de um produto por agrupamento de canal.' },
  { valor: 'bonificacao-unidade', rotulo: 'Bonificação em unidade (Nx1)', descricao: 'Comprou N caixas, ganha unidades de brinde.' },
  { valor: 'bonificacao-caixa', rotulo: 'Bonificação em caixa (Nx1)', descricao: 'Comprou N caixas, ganha caixas bonificadas.' },
  { valor: 'retorno-dinheiro', rotulo: 'Retorno em dinheiro', descricao: 'Atingiu a quantidade mínima, recebe um valor de retorno.' },
]

export const rotuloRegra = Object.fromEntries(tiposRegra.map((t) => [t.valor, t.rotulo])) as Record<TipoRegra, string>
