// Relatório de resumo das ações em Excel, no formato das planilhas de controle:
//   aba "RESUMO GERAL" (uma linha por revenda) e aba "RESUMO" (uma linha por cliente).
import type { CellObject, Row } from 'write-excel-file/browser'

export interface LinhaResumo {
  revenda: string
  qtdCliente: number
  aderido: number
  meta: number
  realizado: number
  ressarcimento: number
  ressarcido: number
}

export interface ColunaCliente<T> {
  titulo: string
  largura: number
  formato?: 'numero' | 'percentual' | 'moeda' // sem formato = texto
  valor: (cliente: T) => string | number
}

interface Relatorio<T> {
  acao: string
  periodo: string // AAAA-MM
  revenda: string | null // null = todas
  resumo: LinhaResumo[]
  clientes: T[]
  colunasCliente: ColunaCliente<T>[]
}

const MESES = [
  'JANEIRO', 'FEVEREIRO', 'MARÇO', 'ABRIL', 'MAIO', 'JUNHO',
  'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO',
]

const FORMATOS = {
  inteiro: '#,##0',
  decimal: '#,##0.00',
  percentual: '0.00%',
  moeda: '"R$" #,##0.00;[Red]-"R$" #,##0.00;"R$" "-"',
}

// Mesmos tons do src/index.css (o Excel não lê variáveis CSS)
const VERDE_ESCURO = '#106b38'
const VERDE_CLARO = '#e3f1e7'
const borda = { borderColor: '#b9c0bc', borderStyle: 'thin' } as const
const cabecalho = {
  ...borda,
  backgroundColor: VERDE_ESCURO,
  textColor: '#ffffff',
  fontWeight: 'bold',
  align: 'center',
  alignVertical: 'center',
} as const

function linhaTitulo(titulo: string, colunas: number): Row {
  return [
    { ...cabecalho, value: titulo, columnSpan: colunas, fontSize: 16, height: 28 },
    ...Array<null>(colunas - 1).fill(null),
  ]
}

const linhaCabecalho = (titulos: string[]): Row => titulos.map((t) => ({ ...cabecalho, value: t, height: 20 }))

// O Excel deixaria a vírgula sobrando em inteiros com "#,##0.##"
const formatoNumero = (valor: string | number) => (Number.isInteger(valor) ? FORMATOS.inteiro : FORMATOS.decimal)

const dividir = (parte: number, total: number) => (total ? parte / total : 0)

function abaResumoGeral(titulo: string, resumo: LinhaResumo[]) {
  const titulos = [
    'REVENDA', 'QTD CLIENTE', 'ADERIDO', '% ADERIDO', 'META', 'REALIZADO',
    '% REALIZADO', 'RESSARCIMENTO', 'RESSARCIDO', 'DIF',
  ]
  const primeira = 3 // linhas 1 e 2 = título e cabeçalho
  const ultima = primeira + resumo.length - 1

  // Percentuais, dif e total vão como fórmula, já com o valor calculado
  const montar = (l: LinhaResumo, n: number, estilo: Partial<CellObject>, total: boolean): Row => {
    const numero = (coluna: string, value: number, format: string): CellObject => ({
      ...borda,
      ...estilo,
      value,
      format,
      ...(total && { formula: `SUM(${coluna}${primeira}:${coluna}${ultima})` }),
    } as CellObject)
    const calculado = (value: number, format: string, formula: string): CellObject =>
      ({ ...borda, ...estilo, value, format, formula }) as CellObject

    return [
      { ...borda, ...estilo, value: l.revenda, fontWeight: 'bold' } as CellObject,
      numero('B', l.qtdCliente, FORMATOS.inteiro),
      numero('C', l.aderido, FORMATOS.inteiro),
      calculado(dividir(l.aderido, l.qtdCliente), FORMATOS.percentual, `IF(B${n}=0,0,C${n}/B${n})`),
      numero('E', l.meta, formatoNumero(l.meta)),
      numero('F', l.realizado, formatoNumero(l.realizado)),
      calculado(dividir(l.realizado, l.meta), FORMATOS.percentual, `IF(E${n}=0,0,F${n}/E${n})`),
      numero('H', l.ressarcimento, FORMATOS.moeda),
      numero('I', l.ressarcido, FORMATOS.moeda),
      {
        ...calculado(l.ressarcimento - l.ressarcido, FORMATOS.moeda, `H${n}-I${n}`),
        ...(!total && { backgroundColor: VERDE_CLARO }),
      } as CellObject,
    ]
  }

  const soma = (campo: Exclude<keyof LinhaResumo, 'revenda'>) => resumo.reduce((t, l) => t + l[campo], 0)
  const total: LinhaResumo = {
    revenda: 'TOTAL',
    qtdCliente: soma('qtdCliente'),
    aderido: soma('aderido'),
    meta: soma('meta'),
    realizado: soma('realizado'),
    ressarcimento: soma('ressarcimento'),
    ressarcido: soma('ressarcido'),
  }

  return {
    sheet: 'RESUMO GERAL',
    data: [
      linhaTitulo(titulo, titulos.length),
      linhaCabecalho(titulos),
      ...resumo.map((l, i) => montar(l, primeira + i, {}, false)),
      montar(total, ultima + 1, { backgroundColor: VERDE_ESCURO, textColor: '#ffffff', fontWeight: 'bold' }, true),
    ],
    columns: [18, 14, 11, 13, 12, 13, 15, 18, 16, 16].map((width) => ({ width })),
    stickyRowsCount: 2,
    showGridLines: false,
    orientation: 'landscape' as const,
  }
}

function abaClientes<T>(titulo: string, clientes: T[], colunas: ColunaCliente<T>[]) {
  return {
    sheet: 'RESUMO',
    data: [
      linhaTitulo(titulo, colunas.length),
      linhaCabecalho(colunas.map((c) => c.titulo)),
      ...clientes.map((cliente): Row =>
        colunas.map((c) => ({
          ...borda,
          value: c.valor(cliente),
          ...(c.formato && {
            format: c.formato === 'numero' ? formatoNumero(c.valor(cliente)) : FORMATOS[c.formato],
          }),
        }) as CellObject),
      ),
    ],
    columns: colunas.map((c) => ({ width: c.largura })),
    stickyRowsCount: 2,
    showGridLines: false,
    orientation: 'landscape' as const,
  }
}

const paraNomeArquivo = (texto: string) => texto.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export async function baixarRelatorioResumo<T>(relatorio: Relatorio<T>) {
  const { acao, periodo, revenda, resumo, clientes, colunasCliente } = relatorio
  const [ano, mes] = periodo.split('-')
  const titulo = `${acao} - ${MESES[Number(mes) - 1]}/${ano}${revenda ? ` - ${revenda}` : ''}`

  // Carregada só no clique, para não pesar na abertura do app
  const { default: writeExcelFile } = await import('write-excel-file/browser')
  const partes = ['resumo', acao, periodo, ...(revenda ? [revenda] : [])]

  await writeExcelFile([
    abaResumoGeral(titulo, resumo),
    abaClientes(titulo, clientes, colunasCliente),
  ]).toFile(`${partes.map(paraNomeArquivo).join('-')}.xlsx`)
}
