import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard from '../components/CanalDashboard'
import { clientesVer } from '../mocks/clientesAcoes'

function Ver() {
  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <CanalDashboard
            titulo="VER"
            descricao="Acompanhamento de metas, adesão e ressarcimento do canal VER."
            clientes={clientesVer}
          />
        </main>
      </div>
    </div>
  )
}

export default Ver
