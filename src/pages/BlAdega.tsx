import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import BotaoResumo from '../components/BotaoResumo'
import { resumoBlAdega } from '../mocks/clientesAcoes'
import { baixarRelatorioResumo, type ColunaCliente } from '../utils/relatorioResumo'
import './BlAdega.css'

interface ClienteDetalhe {
  codX: string
  codInterno: string
  nomeFantasia: string
  razaoSocial: string
  pasta: string
  revenda: string
  canal: string
  meta: number
  realizado: number
  ressarcimento: number
  dif: number
}

// Colunas da aba de clientes do relatório em Excel
const colunasRelatorio: ColunaCliente<ClienteDetalhe>[] = [
  { titulo: 'COD X', largura: 14, valor: (c) => c.codX },
  { titulo: 'COD INTERNO', largura: 15, valor: (c) => c.codInterno },
  { titulo: 'NOME FANTASIA', largura: 44, valor: (c) => c.nomeFantasia },
  { titulo: 'RAZÃO SOCIAL', largura: 26, valor: (c) => c.razaoSocial },
  { titulo: 'PASTA', largura: 24, valor: (c) => c.pasta },
  { titulo: 'REVENDA', largura: 16, valor: (c) => c.revenda },
  { titulo: 'CANAL', largura: 10, valor: (c) => c.canal },
  { titulo: 'META', largura: 10, formato: 'numero', valor: (c) => c.meta },
  { titulo: 'REAL', largura: 10, formato: 'numero', valor: (c) => c.realizado },
  { titulo: '%', largura: 10, formato: 'percentual', valor: (c) => (c.meta ? c.realizado / c.meta : 0) },
  { titulo: 'RESSARCIMENTO', largura: 18, formato: 'moeda', valor: (c) => c.ressarcimento },
  { titulo: 'DIF', largura: 14, formato: 'moeda', valor: (c) => c.dif },
]

export default function BlAdega() {
  const [periodoSelecionado, setPeriodoSelecionado] = useState<string>('2026-11')
  const [revendaSelecionada, setRevendaSelecionada] = useState<string>('TODAS')
  const [buscaCliente, setBuscaCliente] = useState<string>('')
  const [abaAtiva, setAbaAtiva] = useState<'resumo' | 'detalhado'>('resumo')

  const dadosClientes: ClienteDetalhe[] = [
    { codX: 'X660BX0403', codInterno: '3001-0403', nomeFantasia: 'F Z DE CARVALHO', razaoSocial: 'DIST BEBIDAS ZAMBEV', pasta: 'SEXTA FEIRA SEMANAL', revenda: 'MEGAGIRO GV', canal: 'Adega', meta: 490, realizado: 0, ressarcimento: 0, dif: 0 },
    { codX: 'X671FQ0051', codInterno: '5030-0051', nomeFantasia: 'HANDER VIANA NOVAIS', razaoSocial: 'DISTRIB BAIXADAO', pasta: 'QUARTA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 290, realizado: 95, ressarcimento: 0, dif: 0 },
    { codX: 'X481051333', codInterno: '0005-1333', nomeFantasia: 'MARIA SANTIAGO DO CARVALHO FONSECA', razaoSocial: 'CERVEJARIA MINEIRA01', pasta: 'SEXTA FEIRA', revenda: 'MEGAGIRO CF', canal: 'Adega', meta: 170, realizado: 0, ressarcimento: 0, dif: 0 },
    { codX: 'X481033166', codInterno: '0003-3166', nomeFantasia: 'LEOMAT DISTRIBUIDORA DE BEBIDAS LTDA', razaoSocial: 'LEOMAT DIST BEBIDAS', pasta: 'QUINTA FEIRA', revenda: 'MEGAGIRO CF', canal: 'Adega', meta: 270, realizado: 40, ressarcimento: 0, dif: 0 },
    { codX: 'X660BX0137', codInterno: '3001-0137', nomeFantasia: 'ARMAZEM VARGAS LTDA', razaoSocial: 'ARMAZEM VARGAS', pasta: 'SEXTA FEIRA SEMANAL', revenda: 'MEGAGIRO GV', canal: 'Adega', meta: 350, realizado: 30, ressarcimento: 0, dif: 0 },
    { codX: 'X660BH0131', codInterno: '0129-0131', nomeFantasia: 'FILIPE RIBEIRO FAUSTINO', razaoSocial: 'PAGUE LEVE FESTA', pasta: 'SEXTA FEIRA SEMANAL', revenda: 'MEGAGIRO GV', canal: 'Adega', meta: 210, realizado: 12, ressarcimento: 0, dif: 0 },
    { codX: 'X706190267', codInterno: '0019-0267', nomeFantasia: 'EFIGENIA PIRES LOPES', razaoSocial: 'SILVEIRA GATO', pasta: 'QUINTA FEIRA SEMANAL', revenda: 'MEGAGIRO MH', canal: 'Adega', meta: 310, realizado: 0, ressarcimento: 0, dif: 0 },
    { codX: 'X671EP0207', codInterno: '5003-0207', nomeFantasia: 'LUCIANA MEIRA GIL BARBOSA LTDA', razaoSocial: 'NOSSA DISTRIBUIDORA', pasta: 'TERCA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 180, realizado: 115, ressarcimento: 0, dif: 0 },
    { codX: 'X706040308', codInterno: '0004-0308', nomeFantasia: 'EMBEL EMBALAGENS E BEBIDAS LTDA ME', razaoSocial: 'MULTIBEBIDAS', pasta: 'TERCA FEIRA SEMANAL', revenda: 'MEGAGIRO MH', canal: 'Adega', meta: 300, realizado: 56, ressarcimento: 0, dif: 0 },
    { codX: 'X661DP0486', codInterno: '4001-0486', nomeFantasia: 'GERALDO JARBAS FERREIRA GOMES', razaoSocial: 'DEPOSITO ROLDAN', pasta: 'QUARTA FEIRA', revenda: 'MEGAGIRO TO', canal: 'Adega', meta: 190, realizado: 5, ressarcimento: 0, dif: 0 },
    { codX: 'X481020983', codInterno: '0002-0983', nomeFantasia: 'A A MIRANDA COMERCIAL LTDA', razaoSocial: 'TELE CERVEJA WILMA', pasta: 'SEXTA FEIRA', revenda: 'MEGAGIRO CF', canal: 'Adega', meta: 180, realizado: 90, ressarcimento: 0, dif: 0 },
    { codX: 'X707AB0962', codInterno: '0101-0962', nomeFantasia: 'DISTRIBUIDORA REPUBLICA', razaoSocial: 'DISTRIB REPUBLICA', pasta: 'QUINTA FEIRA SEMANAL', revenda: 'MEGAGIRO JM', canal: 'Adega', meta: 180, realizado: 50, ressarcimento: 0, dif: 0 },
    { codX: 'X481031341', codInterno: '0003-1341', nomeFantasia: 'CARLOS EDUARDO MARTINS DE CARVALHO - ME', razaoSocial: 'J CARVALHO', pasta: 'QUINTA FEIRA', revenda: 'MEGAGIRO CF', canal: 'Adega', meta: 260, realizado: 0, ressarcimento: 0, dif: 0 },
    { codX: 'X660BX0835', codInterno: '3001-0835', nomeFantasia: 'MALTA PIO COMERCIO LTDA ME', razaoSocial: 'TELE CERV DEMOCRATA', pasta: 'QUINTA FEIRA SEMANAL', revenda: 'MEGAGIRO GV', canal: 'Adega', meta: 230, realizado: 0, ressarcimento: 0, dif: 0 },
    { codX: 'X671FH0168', codInterno: '5022-0168', nomeFantasia: 'ALEONARDO ORNELAS DA SILVA', razaoSocial: 'DISTRIBUIDORA DO LEO', pasta: 'TERCA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 160, realizado: 52, ressarcimento: 0, dif: 0 },
    { codX: 'X671EK0522', codInterno: '5001-0522', nomeFantasia: 'VICTOR TEIXEIRA AVELAR 11189725622', razaoSocial: 'PEDRA AZUL', pasta: 'QUARTA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 220, realizado: 77, ressarcimento: 0, dif: 0 },
    { codX: 'X671EP0438', codInterno: '5003-0438', nomeFantasia: 'MARIANA DE SOUSA', razaoSocial: 'EXPRESSO DISTRIBUIDO', pasta: 'TERCA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 200, realizado: 101, ressarcimento: 0, dif: 0 },
    { codX: 'X671EK0497', codInterno: '5001-0497', nomeFantasia: 'WLADIMIR JUNIOR VIEIRA RODRIGUES VEIGA', razaoSocial: 'TELE CERV DO VA', pasta: 'QUARTA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 200, realizado: 42, ressarcimento: 0, dif: 0 },
    { codX: 'X671EQ0253', codInterno: '5004-0253', nomeFantasia: 'DISTRIBUIDORA RS LTDA', razaoSocial: 'RS DISTRIBUIDORA 00', pasta: 'QUINTA FEIRA SEMANAL', revenda: 'MEGAGIRO ITB', canal: 'Adega', meta: 200, realizado: 121, ressarcimento: 0, dif: 0 },
  ]

  // Totais calculados
  const totalMetaResumo = resumoBlAdega.reduce((acc, item) => acc + item.meta, 0)
  const totalRealizadoResumo = resumoBlAdega.reduce((acc, item) => acc + item.realizado, 0)
  const totalClientesResumo = resumoBlAdega.reduce((acc, item) => acc + item.qtdClientes, 0)
  const percRealizadoGeral = totalMetaResumo > 0 ? ((totalRealizadoResumo / totalMetaResumo) * 100).toFixed(2) : '0,00'

  // Filtragem dos clientes
  const clientesFiltrados = dadosClientes.filter((cliente) => {
    const matchRevenda = revendaSelecionada === 'TODAS' || cliente.revenda === revendaSelecionada
    const matchBusca =
      cliente.nomeFantasia.toLowerCase().includes(buscaCliente.toLowerCase()) ||
      cliente.codX.toLowerCase().includes(buscaCliente.toLowerCase()) ||
      cliente.codInterno.toLowerCase().includes(buscaCliente.toLowerCase())
    return matchRevenda && matchBusca
  })

  // O relatório respeita o filtro de revenda; a busca por cliente vale só para a tabela da tela
  function gerarResumo() {
    const daRevenda = (item: { revenda: string }) =>
      revendaSelecionada === 'TODAS' || item.revenda === revendaSelecionada

    return baixarRelatorioResumo({
      acao: 'BL ADEGA',
      periodo: periodoSelecionado,
      revenda: revendaSelecionada === 'TODAS' ? null : revendaSelecionada,
      resumo: resumoBlAdega.filter(daRevenda).map((r) => ({ ...r, qtdCliente: r.qtdClientes, ressarcido: 0 })),
      clientes: dadosClientes.filter(daRevenda),
      colunasCliente: colunasRelatorio,
    })
  }

  // Formatar o período selecionado para exibição dinâmica no título se desejar (ex: "NOVEMBRO/2026")
  const formatarMesAno = (valorData: string) => {
    if (!valorData) return ''
    const [ano, mes] = valorData.split('-')
    const meses: { [key: string]: string } = {
      '01': 'JANEIRO', '02': 'FEVEREIRO', '03': 'MARÇO', '04': 'ABRIL',
      '05': 'MAIO', '06': 'JUNHO', '07': 'JULHO', '08': 'AGOSTO',
      '09': 'SETEMBRO', '10': 'OUTUBRO', '11': 'NOVEMBRO', '12': 'DEZEMBRO'
    }
    return `${meses[mes] || ''}/${ano}`
  }

  return (
    <div className="blank-page">
      <Header />

      {/* Corpo: menu lateral + conteúdo */}
      <div className="blank-body">
        <Sidebar />

        <main className="blank-content bladega-content">
          <div className="bladega-container">
            
            {/* Topo: Título dinâmico e Filtros (Período + Revenda) */}
            <div className="bladega-top">
              <div className="bladega-title-area">
                <h1>BL ADEGA - {formatarMesAno(periodoSelecionado)}</h1>
                <p>Acompanhamento de metas, adesão e ressarcimento do canal Adega.</p>
              </div>

              <div className="bladega-filters">
                <div className="filter-group">
                  <label htmlFor="filtro-periodo">Período (Mês/Ano)</label>
                  <input
                    id="filtro-periodo"
                    type="month"
                    value={periodoSelecionado}
                    onChange={(e) => e.target.value && setPeriodoSelecionado(e.target.value)}
                    style={{
                      minWidth: '170px',
                      height: '38px',
                      padding: '0 12px',
                      border: '1px solid var(--borda)',
                      borderRadius: '8px',
                      backgroundColor: 'var(--fundo-card)',
                      color: 'var(--texto-principal)',
                      fontSize: '13.5px',
                      fontWeight: 500,
                      outline: 'none',
                    }}
                  />
                </div>

                <div className="filter-group">
                  <label htmlFor="filtro-revenda">Filtrar Revenda</label>
                  <select
                    id="filtro-revenda"
                    value={revendaSelecionada}
                    onChange={(e) => setRevendaSelecionada(e.target.value)}
                  >
                    <option value="TODAS">Todas as Revendas</option>
                    <option value="MEGAGIRO CF">MEGAGIRO CF</option>
                    <option value="MEGAGIRO MH">MEGAGIRO MH</option>
                    <option value="MEGAGIRO GV">MEGAGIRO GV</option>
                    <option value="MEGAGIRO TO">MEGAGIRO TO</option>
                    <option value="MEGAGIRO ITB">MEGAGIRO ITB</option>
                    <option value="MEGAGIRO JM">MEGAGIRO JM</option>
                  </select>
                </div>

                <BotaoResumo onGerar={gerarResumo} />
              </div>
            </div>

            {/* Cards de KPIs (Indicadores) */}
            <div className="bladega-kpis">
              <div className="kpi-card">
                <div className="kpi-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="8" r="4"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/></svg>
                </div>
                <div className="kpi-info">
                  <span className="kpi-label">Total Clientes Ativos</span>
                  <span className="kpi-value">{totalClientesResumo}</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div className="kpi-info">
                  <span className="kpi-label">Meta Global (Volume)</span>
                  <span className="kpi-value">{totalMetaResumo.toLocaleString('pt-BR')}</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <div className="kpi-info">
                  <span className="kpi-label">Realizado Geral</span>
                  <span className="kpi-value kpi-highlight">{totalRealizadoResumo.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</span>
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                </div>
                <div className="kpi-info">
                  <span className="kpi-label">% Atingimento</span>
                  <span className="kpi-value">{percRealizadoGeral}%</span>
                </div>
              </div>
            </div>

            {/* Bloco de Abas */}
            <div className="bladega-card">
              <div className="tabs-bar">
                <div className="tabs-buttons">
                  <button
                    type="button"
                    className={`tab-btn ${abaAtiva === 'resumo' ? 'tab-btn-active' : ''}`}
                    onClick={() => setAbaAtiva('resumo')}
                  >
                    Resumo por Revenda
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${abaAtiva === 'detalhado' ? 'tab-btn-active' : ''}`}
                    onClick={() => setAbaAtiva('detalhado')}
                  >
                    Detalhamento de Clientes
                  </button>
                </div>

                {abaAtiva === 'detalhado' && (
                  <div className="tabs-search">
                    <input
                      type="text"
                      placeholder="Buscar por cliente ou código..."
                      value={buscaCliente}
                      onChange={(e) => setBuscaCliente(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {/* Tabela 1: Resumo por Revenda */}
              {abaAtiva === 'resumo' && (
                <div className="table-responsive">
                  <table className="bladega-table">
                    <thead>
                      <tr>
                        <th>REVENDA</th>
                        <th className="text-center">QTD CLIENTE</th>
                        <th className="text-center">ADERIDO</th>
                        <th className="text-center">% ADERIDO</th>
                        <th className="text-right">META</th>
                        <th className="text-right">REALIZADO</th>
                        <th className="text-center">% REALIZADO</th>
                        <th className="text-right">RESSARCIMENTO</th>
                        <th className="text-right">RESSARCIDO</th>
                        <th className="text-center col-dif">DIF</th>
                      </tr>
                    </thead>
                    <tbody>
                      {resumoBlAdega.map((item) => {
                        const percRealizado = item.meta > 0 ? ((item.realizado / item.meta) * 100).toFixed(2) : '0,00'
                        return (
                          <tr key={item.id}>
                            <td className="font-semibold">{item.revenda}</td>
                            <td className="text-center">{item.qtdClientes}</td>
                            <td className="text-center">{item.aderido}</td>
                            <td className="text-center">0,00%</td>
                            <td className="text-right font-mono">{item.meta.toLocaleString('pt-BR')}</td>
                            <td className="text-right font-mono">{item.realizado.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</td>
                            <td className="text-center">
                              <span className="badge-perc">{percRealizado}%</span>
                            </td>
                            <td className="text-right font-mono">R$ -</td>
                            <td className="text-right font-mono">R$ -</td>
                            <td className="text-center col-dif font-mono">R$ -</td>
                          </tr>
                        )
                      })}
                    </tbody>
                    <tfoot>
                      <tr className="table-total-row">
                        <td>TOTAL</td>
                        <td className="text-center">{totalClientesResumo}</td>
                        <td className="text-center">0</td>
                        <td className="text-center">0,00%</td>
                        <td className="text-right font-mono">{totalMetaResumo.toLocaleString('pt-BR')}</td>
                        <td className="text-right font-mono">{totalRealizadoResumo.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</td>
                        <td className="text-center">{percRealizadoGeral}%</td>
                        <td className="text-right font-mono">R$ -</td>
                        <td className="text-right font-mono">R$ -</td>
                        <td className="text-center col-dif-total font-mono">R$ -</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              )}

              {/* Tabela 2: Detalhamento de Clientes */}
              {abaAtiva === 'detalhado' && (
                <div className="table-responsive">
                  <table className="bladega-table bladega-table-compact">
                    <thead>
                      <tr>
                        <th>COD X</th>
                        <th>COD INTERN</th>
                        <th>NOME FANTASIA</th>
                        <th>RAZÃO SOCIAL</th>
                        <th>PASTA</th>
                        <th>REVENDA</th>
                        <th>CANAL</th>
                        <th className="text-right">META</th>
                        <th className="text-right">REAL</th>
                        <th className="text-center">%</th>
                        <th className="text-right">VALOR LIBERAL</th>
                        <th className="text-right">RESSARCIMENT</th>
                        <th className="text-center col-dif">DIF</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clientesFiltrados.length > 0 ? (
                        clientesFiltrados.map((cli, idx) => {
                          const perc = cli.meta > 0 ? ((cli.realizado / cli.meta) * 100).toFixed(0) : '0'
                          return (
                            <tr key={idx}>
                              <td className="font-mono">{cli.codX}</td>
                              <td className="font-mono">{cli.codInterno}</td>
                              <td className="font-semibold">{cli.nomeFantasia}</td>
                              <td>{cli.razaoSocial}</td>
                              <td>{cli.pasta}</td>
                              <td>{cli.revenda}</td>
                              <td>{cli.canal}</td>
                              <td className="text-right font-mono">{cli.meta.toLocaleString('pt-BR')}</td>
                              <td className="text-right font-mono">{cli.realizado.toLocaleString('pt-BR')}</td>
                              <td className="text-center">
                                <span className="badge-perc">{perc}%</span>
                              </td>
                              <td className="text-right font-mono">R$ -</td>
                              <td className="text-right font-mono">R$ -</td>
                              <td className="text-center col-dif font-mono">R$ -</td>
                            </tr>
                          )
                        })
                      ) : (
                        <tr>
                          <td colSpan={13} className="empty-state">
                            Nenhum cliente encontrado com os filtros informados.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

            </div>

          </div>
        </main>
      </div>
    </div>
  )
}