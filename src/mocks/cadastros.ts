// Mocks da tela de Cadastros (fictícios, com nomes que já aparecem no projeto).
// Lidos apenas por src/services/cadastros.ts.
import type { Acao, Agrupamento, Canal, PastaVisita, Produto, Verba } from '../types/cadastros'

// Tipos de ação: os itens do submenu "Ações"
export const tiposAcaoMock = ['BL Adega', 'VER', 'RGB', 'OW', 'Combos']

export const agrupamentosMock: Agrupamento[] = ['MERCADO FRIO', 'TRADICIONAL', 'AUTO SERVIÇO', 'ADEGA']

export const marcasMock = ['HEINEKEN', 'AMSTEL']

export const produtosMock: Produto[] = [
  { id: 'p1', codigo: '100330', descricao: 'HNK 330 ULT', marca: 'HEINEKEN', embalagem: 'Descartável', unidadesPorCaixa: 24, caixasPorPallet: 105, fatorHl: 0.0792, ttvMedio: 118.9, cmv: 96.4 },
  { id: 'p2', codigo: '100331', descricao: 'HNK 330', marca: 'HEINEKEN', embalagem: 'Descartável', unidadesPorCaixa: 24, caixasPorPallet: 105, fatorHl: 0.0792, ttvMedio: 112.5, cmv: 91.2 },
  { id: 'p3', codigo: '100269', descricao: 'HNK 269', marca: 'HEINEKEN', embalagem: 'Descartável', unidadesPorCaixa: 12, caixasPorPallet: 180, fatorHl: 0.03228, ttvMedio: 47.8, cmv: 38.1 },
  { id: 'p4', codigo: '100473', descricao: 'HNK 473', marca: 'HEINEKEN', embalagem: 'Descartável', unidadesPorCaixa: 12, caixasPorPallet: 140, fatorHl: 0.05676, ttvMedio: 71.4, cmv: 57.3 },
  { id: 'p5', codigo: '100600', descricao: 'HNK 600', marca: 'HEINEKEN', embalagem: 'Retornável', unidadesPorCaixa: 24, caixasPorPallet: 60, fatorHl: 0.144, ttvMedio: 189.6, cmv: 152.0 },
  { id: 'p6', codigo: '200473', descricao: 'AMSTEL 473', marca: 'AMSTEL', embalagem: 'Descartável', unidadesPorCaixa: 12, caixasPorPallet: 140, fatorHl: 0.05676, ttvMedio: 52.3, cmv: 41.9 },
  { id: 'p7', codigo: '200600', descricao: 'AMSTEL 600', marca: 'AMSTEL', embalagem: 'Retornável', unidadesPorCaixa: 24, caixasPorPallet: 60, fatorHl: 0.144, ttvMedio: 139.2, cmv: 111.5 },
  { id: 'p8', codigo: '201000', descricao: 'AMSTEL 1L', marca: 'AMSTEL', embalagem: 'Retornável', unidadesPorCaixa: 12, caixasPorPallet: 60, fatorHl: 0.12, ttvMedio: 118.8, cmv: 95.0 },
]

export const canaisMock: Canal[] = [
  { id: 'c1', codigo: '03', descricao: 'BAR', agrupamento: 'MERCADO FRIO' },
  { id: 'c2', codigo: '07', descricao: 'LANCHONETE', agrupamento: 'MERCADO FRIO' },
  { id: 'c3', codigo: '05', descricao: 'MERCEARIA', agrupamento: 'TRADICIONAL' },
  { id: 'c4', codigo: '09', descricao: 'SUPERMERCADO', agrupamento: 'AUTO SERVIÇO' },
  { id: 'c5', codigo: '12', descricao: 'ADEGA', agrupamento: 'ADEGA' },
]

// Descrições das pastas que já aparecem na tela BL Adega
export const pastasMock: PastaVisita[] = [
  { id: 'ps1', codigo: '01', descricao: 'TERCA FEIRA SEMANAL' },
  { id: 'ps2', codigo: '02', descricao: 'QUARTA FEIRA' },
  { id: 'ps3', codigo: '03', descricao: 'QUARTA FEIRA SEMANAL' },
  { id: 'ps4', codigo: '04', descricao: 'QUINTA FEIRA' },
  { id: 'ps5', codigo: '05', descricao: 'QUINTA FEIRA SEMANAL' },
  { id: 'ps6', codigo: '06', descricao: 'SEXTA FEIRA' },
  { id: 'ps7', codigo: '07', descricao: 'SEXTA FEIRA SEMANAL' },
]

export const acoesMock: Acao[] = [
  {
    id: 'a1',
    nome: 'COMBO HNK 330 + AMSTEL 473',
    acao: 'Combos',
    inicio: '2026-12-01',
    fim: '2026-12-31',
    revendas: ['MEGAGIRO CF', 'MEGAGIRO MH', 'MEGAGIRO GV', 'MEGAGIRO TO', 'MEGAGIRO ITB', 'MEGAGIRO JM'],
    verbaPorRevenda: { 'MEGAGIRO CF': 11145, 'MEGAGIRO MH': 6935, 'MEGAGIRO GV': 5940, 'MEGAGIRO TO': 8035, 'MEGAGIRO ITB': 7295, 'MEGAGIRO JM': 7170 },
    baseClientes: 'clientes-combo',
    status: 'ativa',
    regra: { tipo: 'combo', produtoA: '100331', produtoB: '200473', valorRessarcimentoAdesao: 25, valorCombo: null },
  },
  {
    id: 'a2',
    nome: 'BL ADEGA',
    acao: 'BL Adega',
    inicio: '2026-12-01',
    fim: '2026-12-31',
    revendas: ['MEGAGIRO CF', 'MEGAGIRO MH', 'MEGAGIRO GV', 'MEGAGIRO TO', 'MEGAGIRO ITB', 'MEGAGIRO JM'],
    verbaPorRevenda: { 'MEGAGIRO CF': 621.34 },
    baseClientes: null,
    status: 'ativa',
    regra: { tipo: 'preco-fixo', produto: '201000', precoPorAgrupamento: { ADEGA: 109.9 }, limiteCaixasPorCliente: 50 },
  },
  {
    id: 'a3',
    nome: 'AMSTEL 600 12X1',
    acao: 'RGB',
    inicio: '2026-12-01',
    fim: '2026-12-31',
    revendas: ['MEGAGIRO CF', 'MEGAGIRO MH', 'MEGAGIRO GV', 'MEGAGIRO TO', 'MEGAGIRO ITB', 'MEGAGIRO JM'],
    verbaPorRevenda: { 'MEGAGIRO CF': 3124.8, 'MEGAGIRO MH': 837, 'MEGAGIRO GV': 1729.8, 'MEGAGIRO TO': 1450.8, 'MEGAGIRO ITB': 558, 'MEGAGIRO JM': 1339.2 },
    baseClientes: 'clientes-rgb',
    status: 'ativa',
    regra: { tipo: 'bonificacao-caixa', produtoVendido: '200600', caixasVendidas: 12, produtoBonificado: '200600', caixasBonificadas: 1 },
  },
  {
    id: 'a4',
    nome: 'HNK 6X1',
    acao: 'RGB',
    inicio: '2026-12-01',
    fim: '2026-12-31',
    revendas: ['MEGAGIRO CF', 'MEGAGIRO GV', 'MEGAGIRO TO', 'MEGAGIRO ITB'],
    verbaPorRevenda: { 'MEGAGIRO CF': 2880.48, 'MEGAGIRO GV': 3388.8, 'MEGAGIRO TO': 5252.64, 'MEGAGIRO ITB': 2541.6 },
    baseClientes: 'clientes-rgb',
    status: 'ativa',
    regra: { tipo: 'bonificacao-unidade', produtoVendido: '100600', caixasVendidas: 6, produtoBrinde: '100600', unidadesBrinde: 1 },
  },
  {
    id: 'a5',
    nome: 'VER',
    acao: 'VER',
    inicio: '2026-12-01',
    fim: '2026-12-31',
    revendas: ['MEGAGIRO GV', 'MEGAGIRO TO'],
    verbaPorRevenda: { 'MEGAGIRO GV': 56.48, 'MEGAGIRO TO': 417.93 },
    baseClientes: 'clientes-meta-ver',
    status: 'ativa',
    regra: { tipo: 'retorno-dinheiro', produtos: ['100330', '100331'], quantidadeMinima: 20, valorRetorno: 30 },
  },
  {
    id: 'a6',
    nome: 'HNK 330 ULT',
    acao: 'OW',
    inicio: '2026-11-01',
    fim: '2026-11-30',
    revendas: ['MEGAGIRO CF', 'MEGAGIRO MH', 'MEGAGIRO GV', 'MEGAGIRO ITB'],
    verbaPorRevenda: { 'MEGAGIRO CF': 55.38, 'MEGAGIRO MH': 52.31, 'MEGAGIRO GV': 5.34, 'MEGAGIRO ITB': 18.46 },
    baseClientes: null,
    status: 'encerrada',
    regra: { tipo: 'preco-fixo', produto: '100330', precoPorAgrupamento: { 'MERCADO FRIO': 112.9, TRADICIONAL: 114.9 }, limiteCaixasPorCliente: null },
  },
]

export const verbasMock: Verba[] = [
  { id: 'v1', acao: 'Combos', revendaSigla: 'MEGAGIRO CF', mes: '2026-12', valor: 15000, utilizado: 11145 },
  { id: 'v2', acao: 'Combos', revendaSigla: 'MEGAGIRO MH', mes: '2026-12', valor: 8000, utilizado: 6935 },
  { id: 'v3', acao: 'Combos', revendaSigla: 'MEGAGIRO GV', mes: '2026-12', valor: 8000, utilizado: 5940 },
  { id: 'v4', acao: 'RGB', revendaSigla: 'MEGAGIRO CF', mes: '2026-12', valor: 6000, utilizado: 3124.8 },
  { id: 'v5', acao: 'RGB', revendaSigla: 'MEGAGIRO TO', mes: '2026-12', valor: 7000, utilizado: 6703.44 },
  { id: 'v6', acao: 'RGB', revendaSigla: 'MEGAGIRO ITB', mes: '2026-12', valor: 3000, utilizado: 3099.6 },
  { id: 'v7', acao: 'VER', revendaSigla: 'MEGAGIRO TO', mes: '2026-12', valor: 500, utilizado: 417.93 },
  { id: 'v8', acao: 'BL Adega', revendaSigla: 'MEGAGIRO CF', mes: '2026-12', valor: 1000, utilizado: 621.34 },
  { id: 'v9', acao: 'OW', revendaSigla: 'MEGAGIRO CF', mes: '2026-11', valor: 100, utilizado: 55.38 },
]
