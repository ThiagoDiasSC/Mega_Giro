import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import ImportacaoCard from '../components/ImportacaoCard'
import ImportacaoUpload from '../components/ImportacaoUpload'
import Paginacao from '../components/Paginacao'
import StatusBadge from '../components/StatusBadge'
import { listarHistoricoImportacoes, listarTiposImportacao } from '../services/importacoes'
import type {
  FrequenciaImportacao,
  RegistroImportacao,
  TipoImportacao,
  TipoImportacaoId,
} from '../types/importacao'
import { formatarDataHora, formatarNumero } from '../utils/formatar'
import { grupoFrequencia, statusRegistro } from '../utils/rotulosImportacao'
import '../components/Tabela.css'
import './Bonificacao.css'
import './Importacoes.css'

const ORDEM_GRUPOS: FrequenciaImportacao[] = ['diaria', 'mensal', 'eventual']
const HISTORICO_POR_PAGINA = 10

// Tipo vindo da URL (ex.: /importacoes?tipo=base-clientes, usado pela tela Clientes)
function tipoDaUrl() {
  return new URLSearchParams(window.location.search).get('tipo')
}

// O layout (blank-page, blank-body, blank-content) vem do src/index.css;
// título e cards brancos reaproveitam as classes do Controle de Bonificação.
function Importacoes() {
  const [tipos, setTipos] = useState<TipoImportacao[]>([])
  const [historico, setHistorico] = useState<RegistroImportacao[]>([])
  const [carregando, setCarregando] = useState(true)
  const [tipoAbertoId, setTipoAbertoId] = useState<string | null>(tipoDaUrl)
  const [pagina, setPagina] = useState(1)

  useEffect(() => {
    Promise.all([listarTiposImportacao(), listarHistoricoImportacoes()]).then(([t, h]) => {
      setTipos(t)
      setHistorico(h)
      setCarregando(false)
    })
  }, [])

  const nomePorTipo = useMemo(
    () => Object.fromEntries(tipos.map((t) => [t.id, t.nome])) as Record<TipoImportacaoId, string>,
    [tipos],
  )

  const tipoAberto = tipos.find((t) => t.id === tipoAbertoId) ?? null
  const historicoPagina = historico.slice((pagina - 1) * HISTORICO_POR_PAGINA, pagina * HISTORICO_POR_PAGINA)
  const totalLinhas = historico.reduce((acc, r) => acc + r.linhas, 0)

  function fecharUpload() {
    setTipoAbertoId(null)
    // Remove o ?tipo= da URL para não reabrir ao recarregar a página
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname)
  }

  function aoImportar(registro: RegistroImportacao) {
    setHistorico((atual) => [registro, ...atual])
    setTipos((atual) =>
      atual.map((t) =>
        t.id === registro.tipoId
          ? {
              ...t,
              status: 'em-dia',
              ultimaImportacao: { data: registro.data, usuario: registro.usuario, linhas: registro.linhas },
            }
          : t,
      ),
    )
    setPagina(1)
    fecharUpload()
  }

  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <div className="bonificacao-container">
            <section className="bonificacao-title">
              <h1>Importações</h1>
              <p>Gerencie as cargas de arquivos do Sistema.</p>
            </section>

            {carregando ? (
              <section className="bonificacao-content importacoes-secao">
                <p className="importacoes-carregando">Carregando importações...</p>
              </section>
            ) : (
              <>
                {ORDEM_GRUPOS.map((frequencia) => {
                  const doGrupo = tipos.filter((t) => t.frequencia === frequencia)
                  if (doGrupo.length === 0) return null
                  return (
                    <section key={frequencia} className="bonificacao-content importacoes-secao">
                      <header className="importacoes-secao-cabecalho">
                        <h2>{grupoFrequencia[frequencia]}</h2>
                        <span>{doGrupo.length} {doGrupo.length === 1 ? 'tipo' : 'tipos'}</span>
                      </header>
                      <div className="importacoes-grade">
                        {doGrupo.map((tipo) => (
                          <ImportacaoCard key={tipo.id} tipo={tipo} onSelecionar={(t) => setTipoAbertoId(t.id)} />
                        ))}
                      </div>
                    </section>
                  )
                })}

                <section className="bonificacao-content importacoes-secao">
                  <header className="importacoes-secao-cabecalho">
                    <h2>Histórico de importações</h2>
                    <span>{formatarNumero(historico.length)} registros</span>
                  </header>

                  <div className="tabela-wrapper">
                    <table className="tabela">
                      <thead>
                        <tr>
                          <th>Data</th>
                          <th>Tipo</th>
                          <th>Arquivo</th>
                          <th className="num">Linhas</th>
                          <th>Usuário</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {historicoPagina.length === 0 && (
                          <tr>
                            <td colSpan={6} className="tabela-vazia">
                              Nenhuma importação registrada.
                            </td>
                          </tr>
                        )}
                        {historicoPagina.map((registro) => {
                          const status = statusRegistro[registro.status]
                          return (
                            <tr key={registro.id}>
                              <td>{formatarDataHora(registro.data)}</td>
                              <td>{nomePorTipo[registro.tipoId]}</td>
                              <td>{registro.arquivo}</td>
                              <td className="num">{formatarNumero(registro.linhas)}</td>
                              <td>{registro.usuario}</td>
                              <td>
                                <StatusBadge variante={status.variante}>{status.texto}</StatusBadge>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={3}>Total geral</td>
                          <td className="num">{formatarNumero(totalLinhas)}</td>
                          <td colSpan={2} />
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <Paginacao
                    pagina={pagina}
                    porPagina={HISTORICO_POR_PAGINA}
                    totalItens={historico.length}
                    onMudarPagina={setPagina}
                  />
                </section>
              </>
            )}
          </div>
        </main>
      </div>

      {tipoAberto && <ImportacaoUpload tipo={tipoAberto} onFechar={fecharUpload} onImportado={aoImportar} />}
    </div>
  )
}

export default Importacoes
