// Tipos da tela de Clientes
import type { Agrupamento } from './cadastros'

export type SituacaoCliente = 'ativo' | 'inativo'

export type StatusAdesao = 'aderiu' | 'nao-aderiu' | 'fora-da-base'

export interface Cliente {
  codigoInterno: string // RRRR-NNNN
  codigoX: string // código do cliente no fornecedor
  documento: string // CNPJ ou CPF
  inscricaoEstadual: string
  razaoSocial: string
  nomeFantasia: string
  revenda: string // sigla
  vendedor: string
  supervisor: string
  gerente: string
  canalCodigo: string
  canal: string // descrição
  agrupamento: Agrupamento
  porte: string
  pasta: string
  tabelaPreco: string
  condicaoPagamento: string
  endereco: string
  municipio: string
  telefones: string[]
  email: string
  latitude: number
  longitude: number
  situacao: SituacaoCliente // definida pela carteira do supervisor
  ultimaCompra: string | null // AAAA-MM-DD
}

// Participação do cliente nas ações do mês
export interface ParticipacaoAcao {
  acaoId: string
  nome: string
  acao: string
  status: StatusAdesao
}

export interface FiltrosClientes {
  busca: string // razão social, nome fantasia, código interno, Código X ou CNPJ
  revendas: string[] // vazio = todas
  supervisor: string
  vendedor: string
  canal: string
  agrupamento: string
  porte: string
  municipio: string
  situacao: '' | SituacaoCliente
}

export interface PaginaClientes {
  itens: Cliente[]
  total: number
}

export interface IndicadoresClientes {
  total: number
  ativos: number
  inativos: number
  porRevenda: { revenda: string; total: number }[]
}

export interface OpcoesFiltroClientes {
  revendas: string[]
  supervisores: string[]
  vendedores: string[]
  canais: string[]
  agrupamentos: string[]
  portes: string[]
  municipios: string[]
}
