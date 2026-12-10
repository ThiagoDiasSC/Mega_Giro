import { useState, type ComponentType } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import AbaAcoes from '../components/cadastros/AbaAcoes'
import AbaProdutos from '../components/cadastros/AbaProdutos'
import AbaRevendas from '../components/cadastros/AbaRevendas'
import AbaCanais from '../components/cadastros/AbaCanais'
import AbaPastas from '../components/cadastros/AbaPastas'
import AbaVerbas from '../components/cadastros/AbaVerbas'
import './Bonificacao.css'
import './BlAdega.css'
import './Cadastros.css'

const ABAS: { id: string; rotulo: string; Componente: ComponentType }[] = [
  { id: 'acoes', rotulo: 'Ações', Componente: AbaAcoes },
  { id: 'produtos', rotulo: 'Produtos / SKUs', Componente: AbaProdutos },
  { id: 'revendas', rotulo: 'Revendas', Componente: AbaRevendas },
  { id: 'canais', rotulo: 'Canais', Componente: AbaCanais },
  { id: 'pastas', rotulo: 'Pastas de visita', Componente: AbaPastas },
  { id: 'verbas', rotulo: 'Verbas', Componente: AbaVerbas },
]

// Aba vinda da URL (ex.: /cadastros?aba=produtos)
function abaDaUrl() {
  const aba = new URLSearchParams(window.location.search).get('aba')
  return ABAS.some((a) => a.id === aba) ? (aba as string) : ABAS[0].id
}

// O layout (blank-page, blank-body, blank-content) vem do src/index.css;
// título e card reaproveitam o Controle de Bonificação e as abas, a tela BL Adega.
function Cadastros() {
  const [abaAtiva, setAbaAtiva] = useState(abaDaUrl)
  const { Componente } = ABAS.find((a) => a.id === abaAtiva) ?? ABAS[0]

  function trocarAba(id: string) {
    setAbaAtiva(id)
    window.history.replaceState(null, '', `${window.location.pathname}?aba=${id}`)
  }

  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <div className="bonificacao-container">
            <section className="bonificacao-title">
              <h1>Cadastros</h1>
              <p>Gerencie as tabelas de apoio do Sistema.</p>
            </section>

            <section className="bonificacao-content cadastros-card">
              <div className="tabs-bar">
                <div className="tabs-buttons" role="tablist" aria-label="Cadastros">
                  {ABAS.map((aba) => (
                    <button
                      key={aba.id}
                      type="button"
                      role="tab"
                      aria-selected={abaAtiva === aba.id}
                      className={`tab-btn ${abaAtiva === aba.id ? 'tab-btn-active' : ''}`}
                      onClick={() => trocarAba(aba.id)}
                    >
                      {aba.rotulo}
                    </button>
                  ))}
                </div>
              </div>

              <div role="tabpanel">
                <Componente key={abaAtiva} />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Cadastros
