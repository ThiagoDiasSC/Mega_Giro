import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard from '../components/CanalDashboard'
import { clientesRgb } from '../mocks/clientesAcoes'

function Rgb() {
  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <CanalDashboard
            titulo="RGB"
            descricao="Acompanhamento de metas, adesão e ressarcimento da ação RGB."
            clientes={clientesRgb}
          />
        </main>
      </div>
    </div>
  )
}

export default Rgb
