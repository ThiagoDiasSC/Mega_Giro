// Mocks da tela de Importações. Substituir por chamadas de API
// (ver src/services/importacoes.ts, único ponto que lê este arquivo).

import type {
  ColunaEsperada,
  RegistroImportacao,
  ResumoImportacao,
  TipoImportacao,
  TipoImportacaoId,
} from '../types/importacao'

const USUARIO = 'Mateus Henrique'

const FORMATO_VENDAS =
  'Arquivo .xlsx ou .csv exportado da tabela dinâmica do sistema de vendas. As 2 primeiras linhas (totais) são ignoradas.'
const FORMATO_PLANILHA = 'Arquivo .xlsx ou .csv com cabeçalho na primeira linha.'

const c = (nome: string, tipo: ColunaEsperada['tipo']): ColunaEsperada => ({ nome, tipo })

export const tiposImportacaoMock: TipoImportacao[] = [
  // ===== Diárias =====
  {
    id: 'base-clientes',
    nome: 'Base de Clientes',
    acaoRelacionada: 'Todas',
    frequencia: 'diaria',
    formato: 'Arquivo .csv separado por ";" e codificação latin1. O código interno é montado com Regiao + "-" + Numero (4 dígitos cada).',
    linhasIgnoradas: 0,
    colunas: [
      c('Regiao', 'regiao'),
      c('Numero', 'numero'),
      c('CNPJ/CPF', 'documento'),
      c('Sigla', 'nomeFantasia'),
      c('Razao Social', 'razaoSocial'),
      c('Vend(1)', 'pessoa'),
      c('Superv(1)', 'pessoa'),
      c('Gerente(1)', 'pessoa'),
      c('Canal', 'canal'),
      c('Desc.Canal', 'descricaoCanal'),
      c('Codigo Companhia', 'codigoX'),
      c('Status', 'status'),
      c('Porte', 'porte'),
      c('Desc.Pasta(1)', 'pasta'),
      c('Endereco', 'texto'),
      c('Municipio', 'texto'),
      c('Telefone 1', 'texto'),
      c('Telefone 2', 'texto'),
      c('Dt.Ult.Compra', 'data'),
      c('Latitude', 'coordenada'),
      c('Longitude', 'coordenada'),
    ],
    ultimaImportacao: { data: '2026-12-09T07:40:00', usuario: USUARIO, linhas: 48312 },
    status: 'em-dia',
  },
  {
    id: 'vendas-combo',
    nome: 'Vendas – Combo',
    acaoRelacionada: 'Combos',
    frequencia: 'diaria',
    formato: FORMATO_VENDAS,
    linhasIgnoradas: 2,
    colunas: [
      c('CodCliente', 'codigoInterno'),
      c('CodProduto', 'codigoProduto'),
      c('Descrição', 'descricaoProduto'),
      c('Marca', 'marca'),
      c('Embalagem', 'embalagem'),
      c('Origem do pedido', 'texto'),
      c('Dia', 'data'),
      c('QtdVenda', 'quantidade'),
      c('ValorVenda', 'moeda'),
    ],
    ultimaImportacao: { data: '2026-12-09T08:05:00', usuario: USUARIO, linhas: 3184 },
    status: 'em-dia',
  },
  {
    id: 'vendas-ow',
    nome: 'Vendas – OW',
    acaoRelacionada: 'OW',
    frequencia: 'diaria',
    formato: FORMATO_VENDAS,
    linhasIgnoradas: 2,
    colunas: [
      c('CodCliente', 'codigoInterno'),
      c('Razão Social', 'razaoSocial'),
      c('CodProduto', 'codigoProduto'),
      c('Descrição', 'descricaoProduto'),
      c('Canal', 'descricaoCanal'),
      c('Data', 'data'),
      c('ValorVenda', 'moeda'),
      c('Desconto Financeiro', 'moeda'),
      c('QtdVenda', 'quantidade'),
      c('Bonificação Revenda', 'moeda'),
      c('Bonificação Fábrica', 'moeda'),
    ],
    ultimaImportacao: { data: '2026-12-05T08:12:00', usuario: USUARIO, linhas: 2950 },
    status: 'atrasada',
  },
  {
    id: 'vendas-rgb',
    nome: 'Vendas – RGB',
    acaoRelacionada: 'RGB',
    frequencia: 'diaria',
    formato: FORMATO_VENDAS,
    linhasIgnoradas: 2,
    colunas: [
      c('CodCliente', 'codigoInterno'),
      c('Razão Social', 'razaoSocial'),
      c('CodProduto', 'codigoProduto'),
      c('Marca', 'marca'),
      c('Motivo Bonificação', 'texto'),
      c('Descrição Bonificação', 'texto'),
      c('Data', 'data'),
      c('QtdVenda s/ Bonificação (cx)', 'quantidade'),
      c('QtdVenda s/ Bonificação (un)', 'quantidade'),
      c('Bonificação Fábrica (un)', 'quantidade'),
      c('Bonificação Revenda (un)', 'quantidade'),
      c('Bonificação Revenda', 'moeda'),
      c('Bonificação Fábrica', 'moeda'),
      c('Desconto Financeiro', 'moeda'),
      c('ValorVenda', 'moeda'),
    ],
    ultimaImportacao: { data: '2026-12-09T08:20:00', usuario: USUARIO, linhas: 4127 },
    status: 'em-dia',
  },
  {
    id: 'vendas-ver',
    nome: 'Vendas – VER',
    acaoRelacionada: 'VER',
    frequencia: 'diaria',
    formato: FORMATO_VENDAS,
    linhasIgnoradas: 2,
    colunas: [
      c('CodCliente', 'codigoInterno'),
      c('CodProduto', 'codigoProduto'),
      c('Descrição', 'descricaoProduto'),
      c('Motivo Bonificação', 'texto'),
      c('Mês', 'mes'),
      c('QtdVenda s/ Bonificação', 'quantidade'),
      c('Bonificação Fábrica (un)', 'quantidade'),
    ],
    ultimaImportacao: { data: '2026-12-09T08:31:00', usuario: USUARIO, linhas: 1876 },
    status: 'em-dia',
  },

  // ===== Mensais =====
  {
    id: 'historico-rgb',
    nome: 'Histórico RGB',
    acaoRelacionada: 'RGB',
    frequencia: 'mensal',
    formato: FORMATO_VENDAS,
    linhasIgnoradas: 2,
    colunas: [
      c('CodCliente', 'codigoInterno'),
      c('Vendedor', 'pessoa'),
      c('CodProduto', 'codigoProduto'),
      c('Descrição', 'descricaoProduto'),
      c('Qtd Mês 1', 'quantidade'),
      c('Qtd Mês 2', 'quantidade'),
      c('Qtd Mês 3', 'quantidade'),
      c('Qtd Mês 4', 'quantidade'),
    ],
    ultimaImportacao: { data: '2026-12-02T10:15:00', usuario: USUARIO, linhas: 9640 },
    status: 'em-dia',
  },
  {
    id: 'clientes-combo',
    nome: 'Clientes da ação Combo',
    acaoRelacionada: 'Combos',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [c('Combo', 'acao'), c('Código X', 'codigoX')],
    ultimaImportacao: { data: '2026-12-01T09:02:00', usuario: USUARIO, linhas: 1420 },
    status: 'em-dia',
  },
  {
    id: 'clientes-rgb',
    nome: 'Clientes da ação RGB',
    acaoRelacionada: 'RGB',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [c('SKU/Mecânica', 'acao'), c('Código X', 'codigoX')],
    ultimaImportacao: { data: '2026-11-03T09:40:00', usuario: USUARIO, linhas: 2215 },
    status: 'atrasada',
  },
  {
    id: 'valores-globais-rgb',
    nome: 'Valores globais RGB',
    acaoRelacionada: 'RGB',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [c('Revenda', 'revenda'), c('Ação', 'acao'), c('Verba', 'moeda')],
    ultimaImportacao: { data: '2026-12-01T09:10:00', usuario: USUARIO, linhas: 36 },
    status: 'em-dia',
  },
  {
    id: 'clientes-meta-ver',
    nome: 'Clientes e Meta VER',
    acaoRelacionada: 'VER',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [c('Código X', 'codigoX'), c('Meta Volume', 'quantidade')],
    ultimaImportacao: null,
    status: 'nunca-importada',
  },
  {
    id: 'sell-in-ow',
    nome: 'Sell In OW',
    acaoRelacionada: 'OW',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA + ' A verba por revenda é calculada a partir de R$/HL × volume planejado.',
    linhasIgnoradas: 0,
    colunas: [
      c('CodProduto', 'codigoProduto'),
      c('Descrição', 'descricaoProduto'),
      c('R$/HL', 'moeda'),
      c('Volume Planejado (HL)', 'quantidade'),
    ],
    ultimaImportacao: { data: '2026-12-01T09:25:00', usuario: USUARIO, linhas: 18 },
    status: 'em-dia',
  },
  {
    id: 'base-trade',
    nome: 'Base Trade',
    acaoRelacionada: 'Controle de Bonificação',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [], // layout ainda não definido
    ultimaImportacao: { data: '2026-11-04T11:00:00', usuario: USUARIO, linhas: 512 },
    status: 'atrasada',
  },
  {
    id: 'provisoes-verbas',
    nome: 'Provisões e Verbas',
    acaoRelacionada: 'Controle de Bonificação',
    frequencia: 'mensal',
    formato: FORMATO_PLANILHA,
    linhasIgnoradas: 0,
    colunas: [], // layout ainda não definido
    ultimaImportacao: null,
    status: 'nunca-importada',
  },

  // ===== Eventual =====
  {
    id: 'cmv',
    nome: 'CMV',
    acaoRelacionada: 'Todas',
    frequencia: 'eventual',
    formato: FORMATO_PLANILHA + ' Importe sempre que o preço de fábrica mudar.',
    linhasIgnoradas: 0,
    colunas: [
      c('Código', 'codigoProduto'),
      c('Material', 'descricaoProduto'),
      c('Marca', 'marca'),
      c('Embalagem', 'embalagem'),
      c('Qtd por caixa', 'quantidade'),
      c('TTV médio', 'moeda'),
      c('Markup %', 'percentual'),
      c('CMV', 'moeda'),
    ],
    ultimaImportacao: { data: '2026-10-14T15:30:00', usuario: USUARIO, linhas: 64 },
    status: 'em-dia',
  },
]

// Histórico de importações (mais recente primeiro)
export const historicoImportacoesMock: RegistroImportacao[] = [
  { id: 'h25', data: '2026-12-09T08:31:00', tipoId: 'vendas-ver', arquivo: 'vendas_ver_09-12.xlsx', linhas: 1876, usuario: USUARIO, status: 'concluida' },
  { id: 'h24', data: '2026-12-09T08:20:00', tipoId: 'vendas-rgb', arquivo: 'vendas_rgb_09-12.xlsx', linhas: 4127, usuario: USUARIO, status: 'com-avisos' },
  { id: 'h23', data: '2026-12-09T08:05:00', tipoId: 'vendas-combo', arquivo: 'vendas_combo_09-12.xlsx', linhas: 3184, usuario: USUARIO, status: 'concluida' },
  { id: 'h22', data: '2026-12-09T07:40:00', tipoId: 'base-clientes', arquivo: 'base_clientes_09-12.csv', linhas: 48312, usuario: USUARIO, status: 'concluida' },
  { id: 'h21', data: '2026-12-08T08:28:00', tipoId: 'vendas-ver', arquivo: 'vendas_ver_08-12.xlsx', linhas: 1810, usuario: USUARIO, status: 'concluida' },
  { id: 'h20', data: '2026-12-08T08:17:00', tipoId: 'vendas-rgb', arquivo: 'vendas_rgb_08-12.xlsx', linhas: 4033, usuario: USUARIO, status: 'concluida' },
  { id: 'h19', data: '2026-12-08T08:02:00', tipoId: 'vendas-combo', arquivo: 'vendas_combo_08-12.xlsx', linhas: 3090, usuario: USUARIO, status: 'concluida' },
  { id: 'h18', data: '2026-12-08T07:44:00', tipoId: 'base-clientes', arquivo: 'base_clientes_08-12.csv', linhas: 48297, usuario: USUARIO, status: 'concluida' },
  { id: 'h17', data: '2026-12-05T08:12:00', tipoId: 'vendas-ow', arquivo: 'vendas_ow_05-12.xlsx', linhas: 2950, usuario: USUARIO, status: 'concluida' },
  { id: 'h16', data: '2026-12-05T08:09:00', tipoId: 'vendas-ow', arquivo: 'vendas_ow_05-12 (1).xlsx', linhas: 0, usuario: USUARIO, status: 'cancelada' },
  { id: 'h15', data: '2026-12-02T10:15:00', tipoId: 'historico-rgb', arquivo: 'historico_rgb_nov.xlsx', linhas: 9640, usuario: USUARIO, status: 'concluida' },
  { id: 'h14', data: '2026-12-01T09:25:00', tipoId: 'sell-in-ow', arquivo: 'sell_in_ow_dez.xlsx', linhas: 18, usuario: USUARIO, status: 'concluida' },
  { id: 'h13', data: '2026-12-01T09:10:00', tipoId: 'valores-globais-rgb', arquivo: 'valores_globais_rgb_dez.xlsx', linhas: 36, usuario: USUARIO, status: 'concluida' },
  { id: 'h12', data: '2026-12-01T09:02:00', tipoId: 'clientes-combo', arquivo: 'clientes_combo_dez.xlsx', linhas: 1420, usuario: USUARIO, status: 'com-avisos' },
  { id: 'h11', data: '2026-11-04T11:00:00', tipoId: 'base-trade', arquivo: 'base_trade_nov.xlsx', linhas: 512, usuario: USUARIO, status: 'concluida' },
  { id: 'h10', data: '2026-11-03T09:40:00', tipoId: 'clientes-rgb', arquivo: 'clientes_rgb_nov.xlsx', linhas: 2215, usuario: USUARIO, status: 'concluida' },
  { id: 'h09', data: '2026-11-03T09:31:00', tipoId: 'historico-rgb', arquivo: 'historico_rgb_out.xlsx', linhas: 9512, usuario: USUARIO, status: 'concluida' },
  { id: 'h08', data: '2026-11-01T09:20:00', tipoId: 'sell-in-ow', arquivo: 'sell_in_ow_nov.xlsx', linhas: 18, usuario: USUARIO, status: 'concluida' },
  { id: 'h07', data: '2026-11-01T09:12:00', tipoId: 'valores-globais-rgb', arquivo: 'valores_globais_rgb_nov.xlsx', linhas: 36, usuario: USUARIO, status: 'concluida' },
  { id: 'h06', data: '2026-11-01T09:05:00', tipoId: 'clientes-combo', arquivo: 'clientes_combo_nov.xlsx', linhas: 1388, usuario: USUARIO, status: 'concluida' },
  { id: 'h05', data: '2026-10-14T15:30:00', tipoId: 'cmv', arquivo: 'cmv_out.xlsx', linhas: 64, usuario: USUARIO, status: 'concluida' },
  { id: 'h04', data: '2026-10-06T10:45:00', tipoId: 'base-trade', arquivo: 'base_trade_out.xlsx', linhas: 498, usuario: USUARIO, status: 'concluida' },
  { id: 'h03', data: '2026-10-02T09:50:00', tipoId: 'clientes-rgb', arquivo: 'clientes_rgb_out.xlsx', linhas: 2180, usuario: USUARIO, status: 'concluida' },
  { id: 'h02', data: '2026-10-01T09:15:00', tipoId: 'sell-in-ow', arquivo: 'sell_in_ow_out.xlsx', linhas: 17, usuario: USUARIO, status: 'concluida' },
  { id: 'h01', data: '2026-10-01T09:08:00', tipoId: 'clientes-combo', arquivo: 'clientes_combo_out.xlsx', linhas: 1302, usuario: USUARIO, status: 'concluida' },
]

// ===== Amostras usadas na pré-visualização simulada =====
// Clientes e produtos que já aparecem nas telas de ações e no Controle de Bonificação.

const clientesAmostra = [
  { codInterno: '3001-0403', codX: 'X660BX0403', razao: 'DIST BEBIDAS ZAMBEV', fantasia: 'F Z DE CARVALHO', revenda: 'MEGAGIRO GV', pasta: 'SEXTA FEIRA SEMANAL' },
  { codInterno: '5030-0051', codX: 'X671FQ0051', razao: 'DISTRIB BAIXADAO', fantasia: 'HANDER VIANA NOVAIS', revenda: 'MEGAGIRO ITB', pasta: 'QUARTA FEIRA SEMANAL' },
  { codInterno: '0003-3166', codX: 'X481033166', razao: 'LEOMAT DIST BEBIDAS', fantasia: 'LEOMAT DISTRIBUIDORA DE BEBIDAS LTDA', revenda: 'MEGAGIRO CF', pasta: 'QUINTA FEIRA' },
  { codInterno: '0019-0267', codX: 'X706190267', razao: 'SILVEIRA GATO', fantasia: 'EFIGENIA PIRES LOPES', revenda: 'MEGAGIRO MH', pasta: 'QUINTA FEIRA SEMANAL' },
  { codInterno: '4001-0486', codX: 'X661DP0486', razao: 'DEPOSITO ROLDAN', fantasia: 'GERALDO JARBAS FERREIRA GOMES', revenda: 'MEGAGIRO TO', pasta: 'QUARTA FEIRA' },
  { codInterno: '0101-0962', codX: 'X707AB0962', razao: 'DISTRIB REPUBLICA', fantasia: 'DISTRIBUIDORA REPUBLICA', revenda: 'MEGAGIRO JM', pasta: 'QUINTA FEIRA SEMANAL' },
]

const produtosAmostra = [
  { codigo: '100330', descricao: 'HNK 330 ULT', marca: 'HEINEKEN', embalagem: 'Descartável' },
  { codigo: '100269', descricao: 'HNK 269', marca: 'HEINEKEN', embalagem: 'Descartável' },
  { codigo: '200600', descricao: 'AMSTEL 600', marca: 'AMSTEL', embalagem: 'Retornável' },
  { codigo: '200473', descricao: 'AMSTEL 473', marca: 'AMSTEL', embalagem: 'Descartável' },
  { codigo: '100473', descricao: 'HNK 473', marca: 'HEINEKEN', embalagem: 'Descartável' },
  { codigo: '201000', descricao: 'AMSTEL 1L', marca: 'AMSTEL', embalagem: 'Retornável' },
]

const acoesAmostra = ['COMBOS', 'RGB', 'VER', 'OW', 'BL ADEGA', 'HNK 330 ULT']
const portesAmostra = ['BRONZE', 'PRATA', 'OURO', 'DIAMANTE', 'SEM PORTE']
const canaisAmostra = [
  { codigo: '12', descricao: 'ADEGA' },
  { codigo: '03', descricao: 'BAR' },
  { codigo: '05', descricao: 'MERCEARIA' },
  { codigo: '07', descricao: 'LANCHONETE' },
]

const dois = (n: number) => String(n).padStart(2, '0')

// Gera o valor de exemplo de uma coluna para a linha i da pré-visualização
export function valorAmostra(tipo: ColunaEsperada['tipo'], i: number): string {
  const cli = clientesAmostra[i % clientesAmostra.length]
  const prod = produtosAmostra[i % produtosAmostra.length]
  const canal = canaisAmostra[i % canaisAmostra.length]

  switch (tipo) {
    case 'codigoInterno': return cli.codInterno
    case 'regiao': return cli.codInterno.slice(0, 4)
    case 'numero': return cli.codInterno.slice(5)
    case 'codigoX': return cli.codX
    case 'documento': return `${dois(10 + i)}.${100 + i}.${200 + i}/0001-${dois(30 + i)}`
    case 'razaoSocial': return cli.razao
    case 'nomeFantasia': return cli.fantasia
    case 'codigoProduto': return prod.codigo
    case 'descricaoProduto': return prod.descricao
    case 'marca': return prod.marca
    case 'embalagem': return prod.embalagem
    case 'canal': return canal.codigo
    case 'descricaoCanal': return canal.descricao
    case 'porte': return portesAmostra[i % portesAmostra.length]
    case 'pasta': return cli.pasta
    case 'revenda': return cli.revenda
    case 'acao': return acoesAmostra[i % acoesAmostra.length]
    case 'pessoa': return String(101 + i)
    case 'status': return i % 4 === 3 ? 'INATIVO' : 'ATIVO'
    case 'data': return `${dois(1 + i)}/12/2026`
    case 'mes': return '2026-12'
    case 'quantidade': return String((i + 1) * 12)
    case 'moeda': return ((i + 1) * 187.45).toLocaleString('pt-BR', { minimumFractionDigits: 2 })
    case 'percentual': return `${(18 + i * 1.5).toLocaleString('pt-BR')}%`
    case 'coordenada': return (-19.5 - i * 0.137).toFixed(6)
    case 'texto': return '—'
  }
}

// Resultado simulado da leitura de cada tipo. Alguns tipos trazem
// colunas faltando/sobrando de propósito, para exibir os avisos na tela.
export const analiseSimuladaMock: Record<
  TipoImportacaoId,
  ResumoImportacao & { colunasFaltando?: string[]; colunasSobrando?: string[] }
> = {
  'base-clientes': { totalLinhas: 48327, periodo: null, clientesDistintos: 48327, linhasClienteInexistente: 0 },
  'vendas-combo': { totalLinhas: 3211, periodo: { inicio: '2026-12-01', fim: '2026-12-09' }, clientesDistintos: 1104, linhasClienteInexistente: 3 },
  'vendas-ow': { totalLinhas: 3062, periodo: { inicio: '2026-12-01', fim: '2026-12-09' }, clientesDistintos: 987, linhasClienteInexistente: 0, colunasFaltando: ['Desconto Financeiro'] },
  'vendas-rgb': { totalLinhas: 4198, periodo: { inicio: '2026-12-01', fim: '2026-12-09' }, clientesDistintos: 1532, linhasClienteInexistente: 7 },
  'vendas-ver': { totalLinhas: 1903, periodo: { inicio: '2026-12-01', fim: '2026-12-31' }, clientesDistintos: 640, linhasClienteInexistente: 0 },
  'historico-rgb': { totalLinhas: 9702, periodo: { inicio: '2026-08-01', fim: '2026-11-30' }, clientesDistintos: 2210, linhasClienteInexistente: 12 },
  'clientes-combo': { totalLinhas: 1436, periodo: null, clientesDistintos: 1402, linhasClienteInexistente: 9, colunasSobrando: ['Observação'] },
  'clientes-rgb': { totalLinhas: 2240, periodo: null, clientesDistintos: 2198, linhasClienteInexistente: 4 },
  'valores-globais-rgb': { totalLinhas: 36, periodo: null, clientesDistintos: null, linhasClienteInexistente: null },
  'clientes-meta-ver': { totalLinhas: 655, periodo: null, clientesDistintos: 655, linhasClienteInexistente: 2 },
  'sell-in-ow': { totalLinhas: 18, periodo: null, clientesDistintos: null, linhasClienteInexistente: null },
  'base-trade': { totalLinhas: 520, periodo: null, clientesDistintos: null, linhasClienteInexistente: null },
  'provisoes-verbas': { totalLinhas: 48, periodo: null, clientesDistintos: null, linhasClienteInexistente: null },
  cmv: { totalLinhas: 64, periodo: null, clientesDistintos: null, linhasClienteInexistente: null },
}
