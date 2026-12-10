// Base de clientes fictícia (dezenas de milhares de registros) para testar filtros e paginação.
// Os primeiros clientes são os que já aparecem na tela BL Adega; o restante é gerado
// de forma determinística (mesma base a cada carga) com nomes, canais, portes e pastas do projeto.
// Lido apenas por src/services/clientes.ts.
import type { Agrupamento } from '../types/cadastros'
import type { Cliente } from '../types/cliente'

const TOTAL_CLIENTES = 32480

// Regiões, prefixo do Código X e municípios por revenda (regiões e prefixos tirados dos clientes do BL Adega)
const REVENDAS: { sigla: string; gerente: string; regioes: string[]; prefixoX: string; municipios: string[] }[] = [
  { sigla: 'MEGAGIRO CF', gerente: 'GER MATRIZ', regioes: ['0002', '0003', '0005'], prefixoX: '481', municipios: ['NÃO INFORMADO'] },
  { sigla: 'MEGAGIRO MH', gerente: 'GER MANHUACU', regioes: ['0004', '0019'], prefixoX: '706', municipios: ['MANHUAÇU'] },
  { sigla: 'MEGAGIRO GV', gerente: 'GER GOV VALADARES', regioes: ['3001', '0129'], prefixoX: '660', municipios: ['GOVERNADOR VALADARES'] },
  { sigla: 'MEGAGIRO TO', gerente: 'GER TEOFILO OTONI', regioes: ['4001'], prefixoX: '661', municipios: ['TEÓFILO OTONI'] },
  { sigla: 'MEGAGIRO ITB', gerente: 'GER ITAOBIM', regioes: ['5001', '5003', '5004', '5022', '5030'], prefixoX: '671', municipios: ['ITAOBIM'] },
  { sigla: 'MEGAGIRO JM', gerente: 'GER JOAO MONLEVADE', regioes: ['0101'], prefixoX: '707', municipios: ['JOÃO MONLEVADE'] },
]

const CANAIS: { codigo: string; descricao: string; agrupamento: Agrupamento }[] = [
  { codigo: '03', descricao: 'BAR', agrupamento: 'MERCADO FRIO' },
  { codigo: '07', descricao: 'LANCHONETE', agrupamento: 'MERCADO FRIO' },
  { codigo: '05', descricao: 'MERCEARIA', agrupamento: 'TRADICIONAL' },
  { codigo: '09', descricao: 'SUPERMERCADO', agrupamento: 'AUTO SERVIÇO' },
  { codigo: '12', descricao: 'ADEGA', agrupamento: 'ADEGA' },
]

const PORTES = ['SEM PORTE', 'BRONZE', 'PRATA', 'OURO', 'DIAMANTE']

const PASTAS = [
  'TERCA FEIRA SEMANAL', 'QUARTA FEIRA', 'QUARTA FEIRA SEMANAL', 'QUINTA FEIRA',
  'QUINTA FEIRA SEMANAL', 'SEXTA FEIRA', 'SEXTA FEIRA SEMANAL',
]

// Palavras tiradas dos nomes de clientes que já aparecem nas telas de ações
const PREFIXOS: Record<string, string[]> = {
  BAR: ['BAR', 'BAR DO', 'BAR E CONVENIENCIA'],
  LANCHONETE: ['LANCHONETE', 'RESTAURANTE'],
  MERCEARIA: ['MERCEARIA', 'ARMAZEM', 'EMPORIO'],
  SUPERMERCADO: ['SUPERMERCADO', 'MERCADO'],
  ADEGA: ['ADEGA', 'DEPOSITO', 'DISTRIB', 'TELE CERVEJA'],
}
const SUFIXOS = [
  'CENTRAL', 'AVENIDA', 'UNIAO', 'POPULAR', 'DO PONTO', 'REPUBLICA', 'DEMOCRATA', 'VARGAS',
  'PEDRA AZUL', 'BAIXADAO', 'ROLDAN', 'DO LEO', 'DO VA', 'EXPRESSO', 'MINEIRA', 'MULTIBEBIDAS',
]

const TABELAS_PRECO = ['TABELA 01', 'TABELA 02', 'TABELA 03']
const CONDICOES_PAGAMENTO = ['À VISTA', 'BOLETO 7 DIAS', 'BOLETO 14 DIAS', 'BOLETO 21 DIAS']

// Gerador pseudoaleatório com semente (mulberry32): a base é sempre a mesma
function criarAleatorio(semente: number) {
  let a = semente
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const quatro = (n: number) => String(n).padStart(4, '0')
const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function gerarClientes(): Cliente[] {
  const rnd = criarAleatorio(20261209)
  const item = <T,>(lista: T[]) => lista[Math.floor(rnd() * lista.length)]
  const digitos = (n: number) => Array.from({ length: n }, () => Math.floor(rnd() * 10)).join('')
  const proximoNumero = new Map<string, number>()

  const montar = (
    revenda: (typeof REVENDAS)[number],
    base: Partial<Cliente> & { codigoInterno?: string },
  ): Cliente => {
    const regiao = base.codigoInterno?.slice(0, 4) ?? item(revenda.regioes)
    let numero: string
    if (base.codigoInterno) {
      numero = base.codigoInterno.slice(5)
    } else {
      const n = (proximoNumero.get(regiao) ?? 1000) + 1
      proximoNumero.set(regiao, n)
      numero = quatro(n % 10000)
    }
    const canal = CANAIS.find((c) => c.descricao === base.canal) ?? item(CANAIS)
    const ehCpf = rnd() < 0.25
    const sufixo = item(SUFIXOS)
    const razao = base.razaoSocial ?? `${item(PREFIXOS[canal.descricao])} ${sufixo}`
    const ativo = rnd() < 0.86
    const diasSemCompra = ativo ? Math.floor(rnd() * 45) : 60 + Math.floor(rnd() * 300)
    const ultima = new Date(2026, 11, 9 - diasSemCompra)
    const supervisorN = 10 + REVENDAS.indexOf(revenda) * 3 + Math.floor(rnd() * 3)

    return {
      codigoInterno: `${regiao}-${numero}`,
      codigoX: base.codigoX ?? `X${revenda.prefixoX}${letras[Math.floor(rnd() * 26)]}${letras[Math.floor(rnd() * 26)]}${numero}`,
      documento: ehCpf
        ? `${digitos(3)}.${digitos(3)}.${digitos(3)}-${digitos(2)}`
        : `${digitos(2)}.${digitos(3)}.${digitos(3)}/0001-${digitos(2)}`,
      inscricaoEstadual: ehCpf ? 'ISENTO' : `${digitos(3)}.${digitos(3)}.${digitos(3)}/${digitos(4)}`,
      razaoSocial: razao,
      nomeFantasia: base.nomeFantasia ?? razao,
      revenda: revenda.sigla,
      vendedor: `VEND ${supervisorN * 10 + Math.floor(rnd() * 8)}`,
      supervisor: `SUP ${supervisorN}`,
      gerente: revenda.gerente,
      canalCodigo: canal.codigo,
      canal: canal.descricao,
      agrupamento: canal.agrupamento,
      porte: item(PORTES),
      pasta: base.pasta ?? item(PASTAS),
      tabelaPreco: item(TABELAS_PRECO),
      condicaoPagamento: item(CONDICOES_PAGAMENTO),
      endereco: `RUA ${sufixo}, ${1 + Math.floor(rnd() * 1500)} - CENTRO`,
      municipio: item(revenda.municipios),
      telefones: rnd() < 0.5 ? [`(33) 9${digitos(4)}-${digitos(4)}`] : [`(33) 9${digitos(4)}-${digitos(4)}`, `(33) 3${digitos(3)}-${digitos(4)}`],
      email: rnd() < 0.6 ? `contato${numero}@exemplo.com.br` : '',
      latitude: Number((-18 - rnd() * 2).toFixed(6)),
      longitude: Number((-41 - rnd() * 2).toFixed(6)),
      situacao: ativo ? 'ativo' : 'inativo',
      ultimaCompra: rnd() < 0.02 ? null : ultima.toISOString().slice(0, 10),
    }
  }

  const revendaPorSigla = (sigla: string) => REVENDAS.find((r) => r.sigla === sigla) ?? REVENDAS[0]

  // Clientes que já aparecem na tela BL Adega
  const conhecidos = [
    ['X660BX0403', '3001-0403', 'F Z DE CARVALHO', 'DIST BEBIDAS ZAMBEV', 'SEXTA FEIRA SEMANAL', 'MEGAGIRO GV'],
    ['X671FQ0051', '5030-0051', 'HANDER VIANA NOVAIS', 'DISTRIB BAIXADAO', 'QUARTA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X481051333', '0005-1333', 'MARIA SANTIAGO DO CARVALHO FONSECA', 'CERVEJARIA MINEIRA01', 'SEXTA FEIRA', 'MEGAGIRO CF'],
    ['X481033166', '0003-3166', 'LEOMAT DISTRIBUIDORA DE BEBIDAS LTDA', 'LEOMAT DIST BEBIDAS', 'QUINTA FEIRA', 'MEGAGIRO CF'],
    ['X660BX0137', '3001-0137', 'ARMAZEM VARGAS LTDA', 'ARMAZEM VARGAS', 'SEXTA FEIRA SEMANAL', 'MEGAGIRO GV'],
    ['X660BH0131', '0129-0131', 'FILIPE RIBEIRO FAUSTINO', 'PAGUE LEVE FESTA', 'SEXTA FEIRA SEMANAL', 'MEGAGIRO GV'],
    ['X706190267', '0019-0267', 'EFIGENIA PIRES LOPES', 'SILVEIRA GATO', 'QUINTA FEIRA SEMANAL', 'MEGAGIRO MH'],
    ['X671EP0207', '5003-0207', 'LUCIANA MEIRA GIL BARBOSA LTDA', 'NOSSA DISTRIBUIDORA', 'TERCA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X706040308', '0004-0308', 'EMBEL EMBALAGENS E BEBIDAS LTDA ME', 'MULTIBEBIDAS', 'TERCA FEIRA SEMANAL', 'MEGAGIRO MH'],
    ['X661DP0486', '4001-0486', 'GERALDO JARBAS FERREIRA GOMES', 'DEPOSITO ROLDAN', 'QUARTA FEIRA', 'MEGAGIRO TO'],
    ['X481020983', '0002-0983', 'A A MIRANDA COMERCIAL LTDA', 'TELE CERVEJA WILMA', 'SEXTA FEIRA', 'MEGAGIRO CF'],
    ['X707AB0962', '0101-0962', 'DISTRIBUIDORA REPUBLICA', 'DISTRIB REPUBLICA', 'QUINTA FEIRA SEMANAL', 'MEGAGIRO JM'],
    ['X481031341', '0003-1341', 'CARLOS EDUARDO MARTINS DE CARVALHO - ME', 'J CARVALHO', 'QUINTA FEIRA', 'MEGAGIRO CF'],
    ['X660BX0835', '3001-0835', 'MALTA PIO COMERCIO LTDA ME', 'TELE CERV DEMOCRATA', 'QUINTA FEIRA SEMANAL', 'MEGAGIRO GV'],
    ['X671FH0168', '5022-0168', 'ALEONARDO ORNELAS DA SILVA', 'DISTRIBUIDORA DO LEO', 'TERCA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X671EK0522', '5001-0522', 'VICTOR TEIXEIRA AVELAR 11189725622', 'PEDRA AZUL', 'QUARTA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X671EP0438', '5003-0438', 'MARIANA DE SOUSA', 'EXPRESSO DISTRIBUIDO', 'TERCA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X671EK0497', '5001-0497', 'WLADIMIR JUNIOR VIEIRA RODRIGUES VEIGA', 'TELE CERV DO VA', 'QUARTA FEIRA SEMANAL', 'MEGAGIRO ITB'],
    ['X671EQ0253', '5004-0253', 'DISTRIBUIDORA RS LTDA', 'RS DISTRIBUIDORA 00', 'QUINTA FEIRA SEMANAL', 'MEGAGIRO ITB'],
  ].map(([codigoX, codigoInterno, razaoSocial, nomeFantasia, pasta, revenda]) =>
    montar(revendaPorSigla(revenda), { codigoX, codigoInterno, razaoSocial, nomeFantasia, pasta, canal: 'ADEGA' }),
  )

  const usados = new Set(conhecidos.map((c) => c.codigoInterno))
  const gerados: Cliente[] = []
  while (conhecidos.length + gerados.length < TOTAL_CLIENTES) {
    const cliente = montar(item(REVENDAS), {})
    if (usados.has(cliente.codigoInterno)) continue
    usados.add(cliente.codigoInterno)
    gerados.push(cliente)
  }

  return [...conhecidos, ...gerados]
}

let cache: Cliente[] | null = null

// Gera a base só na primeira chamada
export function clientesMock(): Cliente[] {
  cache ??= gerarClientes()
  return cache
}
