// Camada de dados da tela de Clientes.
// Hoje filtra e pagina a base mock no navegador; a assinatura já é a de uma API
// paginada no servidor, para trocar sem mexer na tela:
//   buscarClientes        -> GET /clientes?busca=&revenda=&...&pagina=&porPagina=
//   obterIndicadores      -> GET /clientes/indicadores
//   obterOpcoesFiltro     -> GET /clientes/filtros
//   listarAcoesDoCliente  -> GET /clientes/{codigoInterno}/acoes?mes=AAAA-MM

import { acoesMock } from '../mocks/cadastros'
import { clientesMock } from '../mocks/clientes'
import type {
  Cliente,
  FiltrosClientes,
  IndicadoresClientes,
  OpcoesFiltroClientes,
  PaginaClientes,
  ParticipacaoAcao,
  StatusAdesao,
} from '../types/cliente'

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

const soDigitos = (texto: string) => texto.replace(/\D/g, '')

const unicos = (valores: string[]) => [...new Set(valores)].sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))

export const FILTROS_VAZIOS: FiltrosClientes = {
  busca: '',
  revendas: [],
  supervisor: '',
  vendedor: '',
  canal: '',
  agrupamento: '',
  porte: '',
  municipio: '',
  situacao: '',
}

function atendeFiltros(c: Cliente, f: FiltrosClientes, termo: string, termoDigitos: string) {
  if (f.revendas.length && !f.revendas.includes(c.revenda)) return false
  if (f.supervisor && c.supervisor !== f.supervisor) return false
  if (f.vendedor && c.vendedor !== f.vendedor) return false
  if (f.canal && c.canal !== f.canal) return false
  if (f.agrupamento && c.agrupamento !== f.agrupamento) return false
  if (f.porte && c.porte !== f.porte) return false
  if (f.municipio && c.municipio !== f.municipio) return false
  if (f.situacao && c.situacao !== f.situacao) return false
  if (!termo) return true

  return (
    normalizar(c.razaoSocial).includes(termo) ||
    normalizar(c.nomeFantasia).includes(termo) ||
    c.codigoInterno.includes(termo) ||
    c.codigoX.toLowerCase().includes(termo) ||
    (termoDigitos.length >= 3 && soDigitos(c.documento).includes(termoDigitos))
  )
}

export async function buscarClientes(
  filtros: FiltrosClientes,
  pagina: number,
  porPagina: number,
): Promise<PaginaClientes> {
  await esperar(150)
  const termo = normalizar(filtros.busca.trim())
  const termoDigitos = soDigitos(filtros.busca)
  const filtrados = clientesMock().filter((c) => atendeFiltros(c, filtros, termo, termoDigitos))
  return {
    itens: filtrados.slice((pagina - 1) * porPagina, pagina * porPagina),
    total: filtrados.length,
  }
}

export async function obterIndicadores(): Promise<IndicadoresClientes> {
  await esperar(150)
  const clientes = clientesMock()
  const porRevenda = new Map<string, number>()
  let ativos = 0
  for (const c of clientes) {
    if (c.situacao === 'ativo') ativos++
    porRevenda.set(c.revenda, (porRevenda.get(c.revenda) ?? 0) + 1)
  }
  return {
    total: clientes.length,
    ativos,
    inativos: clientes.length - ativos,
    porRevenda: [...porRevenda.entries()]
      .map(([revenda, total]) => ({ revenda, total }))
      .sort((a, b) => b.total - a.total),
  }
}

export async function obterOpcoesFiltro(): Promise<OpcoesFiltroClientes> {
  await esperar(100)
  const clientes = clientesMock()
  return {
    revendas: unicos(clientes.map((c) => c.revenda)),
    supervisores: unicos(clientes.map((c) => c.supervisor)),
    vendedores: unicos(clientes.map((c) => c.vendedor)),
    canais: unicos(clientes.map((c) => c.canal)),
    agrupamentos: unicos(clientes.map((c) => c.agrupamento)),
    portes: unicos(clientes.map((c) => c.porte)),
    municipios: unicos(clientes.map((c) => c.municipio)),
  }
}

// Simulação: o status de adesão virá do backend (base da ação × vendas do mês)
export async function listarAcoesDoCliente(cliente: Cliente): Promise<ParticipacaoAcao[]> {
  await esperar(150)
  const semente = Number(soDigitos(cliente.codigoInterno))

  return acoesMock
    .filter((a) => a.status === 'ativa')
    .map((a, i) => {
      let status: StatusAdesao
      if (!a.revendas.includes(cliente.revenda) || cliente.situacao === 'inativo') status = 'fora-da-base'
      else status = (['aderiu', 'nao-aderiu', 'fora-da-base'] as const)[(semente + i) % 3]
      return { acaoId: a.id, nome: a.nome, acao: a.acao, status }
    })
}
