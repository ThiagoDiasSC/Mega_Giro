// Camada de dados da tela de Cadastros.
// Hoje guarda tudo em memória a partir dos mocks (perde ao recarregar a página).
// Para integrar, troque o corpo de criarRepositorio por chamadas de API:
//   listar  -> GET    /cadastros/{recurso}
//   salvar  -> POST   /cadastros/{recurso}  (sem id) | PUT /cadastros/{recurso}/{id}
//   excluir -> DELETE /cadastros/{recurso}/{id}

import {
  acoesMock,
  agrupamentosMock,
  canaisMock,
  marcasMock,
  pastasMock,
  produtosMock,
  tiposAcaoMock,
  verbasMock,
} from '../mocks/cadastros'
import { tiposImportacaoMock } from '../mocks/importacoes'
import { revendasMock } from '../mocks/revendas'
import type { Acao, Canal, Entidade, PastaVisita, Produto, Revenda, Verba } from '../types/cadastros'

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export interface Repositorio<T extends Entidade> {
  listar: () => Promise<T[]>
  salvar: (item: Omit<T, 'id'> & { id?: string }) => Promise<T>
  excluir: (id: string) => Promise<void>
}

function criarRepositorio<T extends Entidade>(iniciais: T[]): Repositorio<T> {
  let dados = structuredClone(iniciais)

  return {
    async listar() {
      await esperar(120)
      return structuredClone(dados)
    },
    async salvar(item) {
      await esperar(200)
      const salvo = { ...item, id: item.id ?? crypto.randomUUID() } as T
      const existe = dados.some((d) => d.id === salvo.id)
      dados = existe ? dados.map((d) => (d.id === salvo.id ? salvo : d)) : [...dados, salvo]
      return structuredClone(salvo)
    },
    async excluir(id) {
      await esperar(200)
      dados = dados.filter((d) => d.id !== id)
    },
  }
}

export const acoesRepositorio = criarRepositorio<Acao>(acoesMock)
export const produtosRepositorio = criarRepositorio<Produto>(produtosMock)
export const revendasRepositorio = criarRepositorio<Revenda>(revendasMock)
export const canaisRepositorio = criarRepositorio<Canal>(canaisMock)
export const pastasRepositorio = criarRepositorio<PastaVisita>(pastasMock)
export const verbasRepositorio = criarRepositorio<Verba>(verbasMock)

// Listas fixas usadas nos formulários
// TODO(API): virão de endpoints próprios
export const tiposAcao = tiposAcaoMock
export const agrupamentos = agrupamentosMock
export const marcas = marcasMock

// Bases de clientes das ações = importações mensais de clientes
export const basesClientes = tiposImportacaoMock
  .filter((t) => t.id === 'clientes-combo' || t.id === 'clientes-rgb' || t.id === 'clientes-meta-ver')
  .map((t) => ({ id: t.id, nome: t.nome }))
