import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import CanalDashboard, { type ClienteCanal } from '../components/CanalDashboard'

const clientesCombos: ClienteCanal[] = [
  { codigo: '13020', nome: 'Adega Central', revenda: 'MEGAGIRO CF', meta: 450, realizado: 390, aderido: true, ressarcimento: 280, ressarcido: 280 },
  { codigo: '13034', nome: 'Bar do Centro', revenda: 'MEGAGIRO CF', meta: 280, realizado: 160, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '23007', nome: 'Mercado Avenida', revenda: 'MEGAGIRO MH', meta: 520, realizado: 480, aderido: true, ressarcimento: 350, ressarcido: 200 },
  { codigo: '33055', nome: 'Restaurante Mineiro', revenda: 'MEGAGIRO GV', meta: 380, realizado: 250, aderido: true, ressarcimento: 220, ressarcido: 220 },
  { codigo: '33062', nome: 'Supermercado Popular', revenda: 'MEGAGIRO GV', meta: 800, realizado: 720, aderido: true, ressarcimento: 500, ressarcido: 500 },
  { codigo: '43003', nome: 'Distribuidora do Bairro', revenda: 'MEGAGIRO TO', meta: 200, realizado: 180, aderido: true, ressarcimento: 120, ressarcido: 120 },
  { codigo: '53010', nome: 'Empório ITB', revenda: 'MEGAGIRO ITB', meta: 750, realizado: 430, aderido: true, ressarcimento: 400, ressarcido: 0 },
  { codigo: '53028', nome: 'Conveniência Central', revenda: 'MEGAGIRO ITB', meta: 300, realizado: 210, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '63002', nome: 'Bar e Restaurante JM', revenda: 'MEGAGIRO JM', meta: 420, realizado: 350, aderido: true, ressarcimento: 280, ressarcido: 280 },
  { codigo: '63014', nome: 'Lanchonete do Vale', revenda: 'MEGAGIRO JM', meta: 220, realizado: 90, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '63015', nome: 'Lanchonete do Teuzin', revenda: 'MEGAGIRO JM', meta: 200, realizado: 110, aderido: true, ressarcimento: 0, ressarcido: 0 },
]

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