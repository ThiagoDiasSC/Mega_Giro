import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard, { type ClienteCanal } from '../components/CanalDashboard'
import './BlankPage.css'

const clientesRgb: ClienteCanal[] = [
  { codigo: '12020', nome: 'Mercado Central', revenda: 'MEGAGIRO CF', meta: 420, realizado: 380, aderido: true, ressarcimento: 250, ressarcido: 250 },
  { codigo: '12034', nome: 'Empório Avenida', revenda: 'MEGAGIRO CF', meta: 300, realizado: 180, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '22007', nome: 'Bar do Mercado', revenda: 'MEGAGIRO MH', meta: 500, realizado: 420, aderido: true, ressarcimento: 300, ressarcido: 200 },
  { codigo: '32055', nome: 'Distribuidora RGB', revenda: 'MEGAGIRO GV', meta: 650, realizado: 520, aderido: true, ressarcimento: 400, ressarcido: 400 },
  { codigo: '32062', nome: 'Supermercado União', revenda: 'MEGAGIRO GV', meta: 380, realizado: 250, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '42003', nome: 'Adega do Ponto', revenda: 'MEGAGIRO TO', meta: 240, realizado: 200, aderido: true, ressarcimento: 150, ressarcido: 150 },
  { codigo: '52010', nome: 'Mercearia ITB', revenda: 'MEGAGIRO ITB', meta: 700, realizado: 550, aderido: true, ressarcimento: 350, ressarcido: 250 },
  { codigo: '52028', nome: 'Bar e Conveniência', revenda: 'MEGAGIRO ITB', meta: 280, realizado: 120, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '62002', nome: 'Restaurante RGB', revenda: 'MEGAGIRO JM', meta: 360, realizado: 310, aderido: true, ressarcimento: 200, ressarcido: 200 },
  { codigo: '62014', nome: 'Lanchonete Popular', revenda: 'MEGAGIRO JM', meta: 220, realizado: 100, aderido: false, ressarcimento: 0, ressarcido: 0 },
]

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