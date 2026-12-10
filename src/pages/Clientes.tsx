import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import GerenciaFiltro from '../components/GerenciaFiltro'
import Paginacao from '../components/Paginacao'
import StatusBadge from '../components/StatusBadge'
import ClienteDetalhe from '../components/ClienteDetalhe'
import {
  buscarClientes,
  FILTROS_VAZIOS,
  obterIndicadores,
  obterOpcoesFiltro,
} from '../services/clientes'
import type {
  Cliente,
  FiltrosClientes,
  IndicadoresClientes,
  OpcoesFiltroClientes,
  PaginaClientes,
} from '../types/cliente'
import { formatarData, formatarNumero } from '../utils/formatar'
import '../components/Botao.css'
import '../components/Formulario.css'
import '../components/Tabela.css'
import './Bonificacao.css'
import './Clientes.css'

const POR_PAGINA = 20
const ROTA_IMPORTAR_BASE = '/importacoes?tipo=base-clientes'

type FiltroSelect = Exclude<keyof FiltrosClientes, 'busca' | 'revendas'>

const percentual = (parte: number, total: number) =>
  total ? `${((parte / total) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%` : '0%'

// O layout (blank-page, blank-body, blank-content) vem do src/index.css;
// título e cards brancos reaproveitam o Controle de Bonificação.
function Clientes() {
  const [filtros, setFiltros] = useState<FiltrosClientes>(FILTROS_VAZIOS)
  const [buscaDigitada, setBuscaDigitada] = useState('')
  const [pagina, setPagina] = useState(1)
  const [resultado, setResultado] = useState<{ chave: string; dados: PaginaClientes } | null>(null)
  const [indicadores, setIndicadores] = useState<IndicadoresClientes | null>(null)
  const [opcoes, setOpcoes] = useState<OpcoesFiltroClientes | null>(null)
  const [selecionado, setSelecionado] = useState<Cliente | null>(null)

  const chave = JSON.stringify({ filtros, pagina })
  const carregando = resultado?.chave !== chave

  useEffect(() => {
    obterIndicadores().then(setIndicadores)
    obterOpcoesFiltro().then(setOpcoes)
  }, [])

  // Busca livre aplicada 300 ms depois de parar de digitar
  useEffect(() => {
    if (filtros.busca === buscaDigitada) return
    const id = setTimeout(() => {
      setFiltros((atual) => ({ ...atual, busca: buscaDigitada }))
      setPagina(1)
    }, 300)
    return () => clearTimeout(id)
  }, [buscaDigitada, filtros.busca])

  useEffect(() => {
    let ativo = true
    buscarClientes(filtros, pagina, POR_PAGINA).then((dados) => {
      if (ativo) setResultado({ chave: JSON.stringify({ filtros, pagina }), dados })
    })
    return () => {
      ativo = false
    }
  }, [filtros, pagina])

  function alterarFiltro<K extends keyof FiltrosClientes>(campo: K, valor: FiltrosClientes[K]) {
    setFiltros((atual) => ({ ...atual, [campo]: valor }))
    setPagina(1)
  }

  function limparFiltros() {
    setFiltros(FILTROS_VAZIOS)
    setBuscaDigitada('')
    setPagina(1)
  }

  const temFiltro = JSON.stringify(filtros) !== JSON.stringify(FILTROS_VAZIOS) || buscaDigitada !== ''

  const selects: { campo: FiltroSelect; rotulo: string; lista: string[] }[] = [
    { campo: 'supervisor', rotulo: 'Supervisor', lista: opcoes?.supervisores ?? [] },
    { campo: 'vendedor', rotulo: 'Vendedor', lista: opcoes?.vendedores ?? [] },
    { campo: 'canal', rotulo: 'Canal', lista: opcoes?.canais ?? [] },
    { campo: 'agrupamento', rotulo: 'Agrupamento', lista: opcoes?.agrupamentos ?? [] },
    { campo: 'porte', rotulo: 'Porte', lista: opcoes?.portes ?? [] },
    { campo: 'municipio', rotulo: 'Município', lista: opcoes?.municipios ?? [] },
  ]

  const dados = resultado?.dados
  const maiorRevenda = Math.max(1, ...(indicadores?.porRevenda.map((r) => r.total) ?? []))

  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <div className="bonificacao-container">
            <div className="clientes-topo">
              <section className="bonificacao-title">
                <h1>Clientes</h1>
                <p>Gerencie a base de clientes e acompanhe a participação nas ações.</p>
              </section>
              <a className="botao botao-primario" href={ROTA_IMPORTAR_BASE}>
                Importar base de clientes
              </a>
            </div>

            {/* Indicadores (estilo dos cards da Visão geral) */}
            <section className="clientes-kpis" aria-label="Indicadores">
              <article className="clientes-kpi">
                <span className="clientes-kpi-rotulo">Total de clientes</span>
                <strong>{indicadores ? formatarNumero(indicadores.total) : '—'}</strong>
                <span className="clientes-kpi-nota">na base importada</span>
              </article>
              <article className="clientes-kpi">
                <span className="clientes-kpi-rotulo">Clientes ativos</span>
                <strong>{indicadores ? formatarNumero(indicadores.ativos) : '—'}</strong>
                <span className="clientes-kpi-nota clientes-kpi-positivo">
                  {indicadores ? percentual(indicadores.ativos, indicadores.total) : ''} da base
                </span>
              </article>
              <article className="clientes-kpi">
                <span className="clientes-kpi-rotulo">Clientes inativos</span>
                <strong>{indicadores ? formatarNumero(indicadores.inativos) : '—'}</strong>
                <span className="clientes-kpi-nota">
                  {indicadores ? percentual(indicadores.inativos, indicadores.total) : ''} da base
                </span>
              </article>
              <article className="clientes-kpi clientes-kpi-revendas">
                <span className="clientes-kpi-rotulo">Clientes por revenda</span>
                <ul>
                  {indicadores?.porRevenda.map((r) => (
                    <li key={r.revenda}>
                      <span>{r.revenda}</span>
                      <div className="clientes-kpi-barra" aria-hidden="true">
                        <div style={{ width: `${(r.total / maiorRevenda) * 100}%` }} />
                      </div>
                      <b>{formatarNumero(r.total)}</b>
                    </li>
                  ))}
                </ul>
              </article>
            </section>

            <section className="bonificacao-content clientes-secao">
              {/* Filtros */}
              <div className="clientes-filtros">
                <GerenciaFiltro
                  opcoes={opcoes?.revendas ?? []}
                  selecionadas={filtros.revendas}
                  onChange={(revendas) => alterarFiltro('revendas', revendas)}
                />

                <div className="clientes-filtros-grade">
                  <div className="campo clientes-filtro-busca">
                    <label className="campo-rotulo" htmlFor="clientes-busca">
                      Busca
                    </label>
                    <input
                      id="clientes-busca"
                      type="text"
                      placeholder="Razão social, nome fantasia, código interno, Código X ou CNPJ"
                      value={buscaDigitada}
                      onChange={(e) => setBuscaDigitada(e.target.value)}
                    />
                  </div>

                  {selects.map((s) => (
                    <div key={s.campo} className="campo">
                      <label className="campo-rotulo" htmlFor={`clientes-${s.campo}`}>
                        {s.rotulo}
                      </label>
                      <select
                        id={`clientes-${s.campo}`}
                        value={filtros[s.campo]}
                        onChange={(e) => alterarFiltro(s.campo, e.target.value as FiltrosClientes[FiltroSelect])}
                      >
                        <option value="">Todos</option>
                        {s.lista.map((op) => (
                          <option key={op} value={op}>
                            {op}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}

                  <div className="campo">
                    <label className="campo-rotulo" htmlFor="clientes-situacao">
                      Situação
                    </label>
                    <select
                      id="clientes-situacao"
                      value={filtros.situacao}
                      onChange={(e) => alterarFiltro('situacao', e.target.value as FiltrosClientes['situacao'])}
                    >
                      <option value="">Todas</option>
                      <option value="ativo">Ativo</option>
                      <option value="inativo">Inativo</option>
                    </select>
                  </div>

                  <div className="clientes-filtro-limpar">
                    <button type="button" className="botao botao-secundario" onClick={limparFiltros} disabled={!temFiltro}>
                      Limpar filtros
                    </button>
                  </div>
                </div>
              </div>

              {/* Tabela paginada */}
              <div className="tabela-wrapper">
                <table className={carregando ? 'tabela clientes-tabela-carregando' : 'tabela'} aria-busy={carregando}>
                  <thead>
                    <tr>
                      <th>Código interno</th>
                      <th>Código X</th>
                      <th>Razão social</th>
                      <th>Nome fantasia</th>
                      <th>Revenda</th>
                      <th>Vendedor</th>
                      <th>Canal</th>
                      <th>Porte</th>
                      <th>Município</th>
                      <th>Situação</th>
                      <th className="num">Última compra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {!dados && (
                      <tr>
                        <td colSpan={11} className="tabela-vazia">
                          Carregando clientes...
                        </td>
                      </tr>
                    )}
                    {dados?.itens.length === 0 && (
                      <tr>
                        <td colSpan={11} className="tabela-vazia">
                          Nenhum cliente encontrado com os filtros aplicados.
                        </td>
                      </tr>
                    )}
                    {dados?.itens.map((c) => (
                      <tr
                        key={c.codigoInterno}
                        className="tabela-linha-clicavel"
                        tabIndex={0}
                        onClick={() => setSelecionado(c)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelecionado(c)
                          }
                        }}
                      >
                        <td>{c.codigoInterno}</td>
                        <td>{c.codigoX}</td>
                        <td>{c.razaoSocial}</td>
                        <td>{c.nomeFantasia}</td>
                        <td>{c.revenda}</td>
                        <td>{c.vendedor}</td>
                        <td>{c.canal}</td>
                        <td>{c.porte}</td>
                        <td>{c.municipio}</td>
                        <td>
                          <StatusBadge variante={c.situacao === 'ativo' ? 'sucesso' : 'neutro'}>
                            {c.situacao === 'ativo' ? 'Ativo' : 'Inativo'}
                          </StatusBadge>
                        </td>
                        <td className="num">{c.ultimaCompra ? formatarData(c.ultimaCompra) : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                  {dados && dados.total > 0 && (
                    <tfoot>
                      <tr>
                        <td colSpan={10}>Total de clientes filtrados</td>
                        <td className="num">{formatarNumero(dados.total)}</td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>

              <Paginacao
                pagina={pagina}
                porPagina={POR_PAGINA}
                totalItens={dados?.total ?? 0}
                onMudarPagina={setPagina}
              />
            </section>
          </div>
        </main>
      </div>

      {selecionado && <ClienteDetalhe cliente={selecionado} onFechar={() => setSelecionado(null)} />}
    </div>
  )
}

export default Clientes
