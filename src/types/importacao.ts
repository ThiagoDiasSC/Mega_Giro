// Tipos da tela de Importações

export type FrequenciaImportacao = 'diaria' | 'mensal' | 'eventual'

// Situação de cada tipo de importação (calculada pelo backend no futuro)
export type StatusTipoImportacao = 'em-dia' | 'atrasada' | 'nunca-importada'

// Situação de cada registro do histórico
export type StatusRegistroImportacao = 'concluida' | 'com-avisos' | 'cancelada'

export type TipoImportacaoId =
  | 'base-clientes'
  | 'vendas-combo'
  | 'vendas-ow'
  | 'vendas-rgb'
  | 'vendas-ver'
  | 'historico-rgb'
  | 'clientes-combo'
  | 'clientes-rgb'
  | 'valores-globais-rgb'
  | 'clientes-meta-ver'
  | 'sell-in-ow'
  | 'base-trade'
  | 'provisoes-verbas'
  | 'cmv'

// Tipo de dado de cada coluna: usado para validar e gerar a pré-visualização
export type TipoDadoColuna =
  | 'codigoInterno'
  | 'regiao'
  | 'numero'
  | 'codigoX'
  | 'documento'
  | 'razaoSocial'
  | 'nomeFantasia'
  | 'codigoProduto'
  | 'descricaoProduto'
  | 'marca'
  | 'embalagem'
  | 'canal'
  | 'descricaoCanal'
  | 'porte'
  | 'pasta'
  | 'revenda'
  | 'acao'
  | 'pessoa'
  | 'status'
  | 'data'
  | 'mes'
  | 'quantidade'
  | 'moeda'
  | 'percentual'
  | 'coordenada'
  | 'texto'

export interface ColunaEsperada {
  nome: string
  tipo: TipoDadoColuna
}

export interface UltimaImportacao {
  data: string // ISO 8601
  usuario: string
  linhas: number
}

export interface TipoImportacao {
  id: TipoImportacaoId
  nome: string
  acaoRelacionada: string
  frequencia: FrequenciaImportacao
  formato: string // texto de ajuda exibido no upload
  linhasIgnoradas: number // linhas de cabeçalho de totais (tabela dinâmica)
  colunas: ColunaEsperada[] // vazio = layout ainda não definido
  ultimaImportacao: UltimaImportacao | null
  status: StatusTipoImportacao
}

export interface RegistroImportacao {
  id: string
  data: string // ISO 8601
  tipoId: TipoImportacaoId
  arquivo: string
  linhas: number
  usuario: string
  status: StatusRegistroImportacao
}

export interface PeriodoDatas {
  inicio: string
  fim: string
}

export interface ResumoImportacao {
  totalLinhas: number
  periodo: PeriodoDatas | null // null = arquivo sem coluna de data
  clientesDistintos: number | null // null = arquivo sem coluna de cliente
  linhasClienteInexistente: number | null
}

// Resultado da análise do arquivo, antes de confirmar
export interface AnaliseImportacao {
  tipoId: TipoImportacaoId
  arquivo: string
  colunasFaltando: string[]
  colunasSobrando: string[]
  previa: {
    colunas: string[]
    linhas: string[][]
  }
  resumo: ResumoImportacao
}
