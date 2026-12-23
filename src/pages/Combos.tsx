import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard from '../components/CanalDashboard'
import { clientesCombos } from '../mocks/clientesAcoes'

function Combos() {
  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <CanalDashboard
            titulo="COMBOS"
            descricao="Acompanhamento de metas, adesão e ressarcimento da ação Combos."
            clientes={clientesCombos}
          />
        </main>
      </div>
    </div>
  )
}

export default Combos