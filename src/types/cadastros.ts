// Tipos da tela de Cadastros

// Toda entidade cadastrável tem um id (gerado pelo backend no futuro)
export interface Entidade {
  id: string
}

export type SituacaoCadastro = 'ativa' | 'inativa'

// ===== Revendas =====
export interface Revenda extends Entidade {
  codigo: string
  sigla: string
  nome: string
  cidade: string
  status: SituacaoCadastro
}

// ===== Canais =====
export type Agrupamento = 'MERCADO FRIO' | 'TRADICIONAL' | 'AUTO SERVIÇO' | 'ADEGA'

export interface Canal extends Entidade {
  codigo: string
  descricao: string
  agrupamento: Agrupamento
}

// ===== Pastas de visita =====
export interface PastaVisita extends Entidade {
  codigo: string
  descricao: string // dia e frequência, ex.: "SEXTA FEIRA SEMANAL"
}

// ===== Produtos / SKUs =====
export type Embalagem = 'Retornável' | 'Descartável'

export interface Produto extends Entidade {
  codigo: string
  descricao: string
  marca: string
  embalagem: Embalagem
  unidadesPorCaixa: number
  caixasPorPallet: number
  fatorHl: number // HL por caixa
  ttvMedio: number
  cmv: number
}

// ===== Verbas =====
export interface Verba extends Entidade {
  acao: string // tipo de ação (BL Adega, VER, RGB, OW, Combos)
  revendaSigla: string
  mes: string // AAAA-MM
  valor: number
  utilizado: number // calculado pelo backend, só leitura
}

// ===== Ações =====
export type StatusAcao = 'ativa' | 'encerrada'

export type TipoRegra =
  | 'combo'
  | 'preco-fixo'
  | 'bonificacao-unidade'
  | 'bonificacao-caixa'
  | 'retorno-dinheiro'

export interface RegraCombo {
  tipo: 'combo'
  produtoA: string // código do produto
  produtoB: string
  valorRessarcimentoAdesao: number
  valorCombo: number | null // null = sem valor definido para o combo
}

export interface RegraPrecoFixo {
  tipo: 'preco-fixo'
  produto: string
  precoPorAgrupamento: Partial<Record<Agrupamento, number>>
  limiteCaixasPorCliente: number | null
}

export interface RegraBonificacaoUnidade {
  tipo: 'bonificacao-unidade'
  produtoVendido: string
  caixasVendidas: number
  produtoBrinde: string
  unidadesBrinde: number
}

export interface RegraBonificacaoCaixa {
  tipo: 'bonificacao-caixa'
  produtoVendido: string
  caixasVendidas: number
  produtoBonificado: string
  caixasBonificadas: number
}

export interface RegraRetornoDinheiro {
  tipo: 'retorno-dinheiro'
  produtos: string[]
  quantidadeMinima: number
  valorRetorno: number
}

export type RegraAcao =
  | RegraCombo
  | RegraPrecoFixo
  | RegraBonificacaoUnidade
  | RegraBonificacaoCaixa
  | RegraRetornoDinheiro

export interface Acao extends Entidade {
  nome: string
  acao: string // tipo de ação (BL Adega, VER, RGB, OW, Combos)
  inicio: string // AAAA-MM-DD
  fim: string // AAAA-MM-DD
  revendas: string[] // siglas das revendas participantes
  verbaPorRevenda: Record<string, number> // sigla -> valor
  baseClientes: string | null // id do tipo de importação mensal com a base da ação
  status: StatusAcao
  regra: RegraAcao
}
