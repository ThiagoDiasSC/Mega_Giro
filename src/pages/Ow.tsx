import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard from '../components/CanalDashboard'
import { clientesOw } from '../mocks/clientesAcoes'

function Ow() {
  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <CanalDashboard
            titulo="OW"
            descricao="Acompanhamento de metas, adesão e ressarcimento do canal OW."
            clientes={clientesOw}
          />
        </main>
      </div>
    </div>
  )
}

export default Ow
