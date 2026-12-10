// Camada de dados da tela de Importações.
// Hoje tudo é simulado com os mocks; para integrar, troque o corpo de cada
// função por chamadas de API mantendo as mesmas assinaturas.

import {
  analiseSimuladaMock,
  historicoImportacoesMock,
  tiposImportacaoMock,
  valorAmostra,
} from '../mocks/importacoes'
import type {
  AnaliseImportacao,
  RegistroImportacao,
  TipoImportacao,
} from '../types/importacao'

const USUARIO_ATUAL = 'Mateus Henrique' // TODO: virá da sessão do usuário logado

export const EXTENSOES_ACEITAS = ['.xlsx', '.csv']

const esperar = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function extensaoValida(nomeArquivo: string) {
  const nome = nomeArquivo.toLowerCase()
  return EXTENSOES_ACEITAS.some((ext) => nome.endsWith(ext))
}

// TODO(API): GET /importacoes/tipos
export async function listarTiposImportacao(): Promise<TipoImportacao[]> {
  await esperar(150)
  return structuredClone(tiposImportacaoMock)
}

// TODO(API): GET /importacoes/historico
export async function listarHistoricoImportacoes(): Promise<RegistroImportacao[]> {
  await esperar(150)
  return structuredClone(historicoImportacoesMock)
}

// Lê o arquivo e devolve pré-visualização, validação de colunas e resumo.
// TODO(API): POST /importacoes/{tipo}/analise (multipart). Hoje o arquivo não é lido:
// o resultado vem do mock, apenas para a parte visual.
export async function analisarArquivo(tipo: TipoImportacao, arquivo: File): Promise<AnaliseImportacao> {
  if (!extensaoValida(arquivo.name)) {
    throw new Error(`Formato não aceito. Envie um arquivo ${EXTENSOES_ACEITAS.join(' ou ')}.`)
  }

  await esperar(600)

  const simulado = analiseSimuladaMock[tipo.id]
  const faltando = simulado.colunasFaltando ?? []
  const colunasArquivo = tipo.colunas.filter((col) => !faltando.includes(col.nome))

  return {
    tipoId: tipo.id,
    arquivo: arquivo.name,
    colunasFaltando: faltando,
    colunasSobrando: simulado.colunasSobrando ?? [],
    previa: {
      colunas: [...colunasArquivo.map((col) => col.nome), ...(simulado.colunasSobrando ?? [])],
      linhas: Array.from({ length: 5 }, (_, i) => [
        ...colunasArquivo.map((col) => valorAmostra(col.tipo, i)),
        ...(simulado.colunasSobrando ?? []).map(() => '—'),
      ]),
    },
    resumo: {
      totalLinhas: simulado.totalLinhas,
      periodo: simulado.periodo,
      clientesDistintos: simulado.clientesDistintos,
      linhasClienteInexistente: simulado.linhasClienteInexistente,
    },
  }
}

// Grava a importação depois que o usuário confirma.
// TODO(API): POST /importacoes/{tipo} (multipart). Hoje só devolve o registro simulado.
export async function importarArquivo(tipo: TipoImportacao, arquivo: File): Promise<RegistroImportacao> {
  await esperar(500)

  const simulado = analiseSimuladaMock[tipo.id]
  const temAvisos =
    (simulado.colunasFaltando?.length ?? 0) > 0 ||
    (simulado.colunasSobrando?.length ?? 0) > 0 ||
    (simulado.linhasClienteInexistente ?? 0) > 0

  return {
    id: crypto.randomUUID(),
    data: new Date().toISOString(),
    tipoId: tipo.id,
    arquivo: arquivo.name,
    linhas: simulado.totalLinhas,
    usuario: USUARIO_ATUAL,
    status: temAvisos ? 'com-avisos' : 'concluida',
  }
}
