// Dados de exemplo das telas de ações, usados também pelo Resumo das ações.
// Mock até a integração com o backend.
import type { ClienteCanal } from '../components/CanalDashboard'

export const clientesVer: ClienteCanal[] = [
  { codigo: '10231', nome: 'Mercado São Jorge', revenda: 'MEGAGIRO CF', meta: 420, realizado: 380, aderido: true, ressarcimento: 250, ressarcido: 250 },
  { codigo: '10245', nome: 'Empório Bom Preço', revenda: 'MEGAGIRO CF', meta: 300, realizado: 120, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '10302', nome: 'Bar do Zé', revenda: 'MEGAGIRO CF', meta: 260, realizado: 210, aderido: true, ressarcimento: 180, ressarcido: 0 },
  { codigo: '20118', nome: 'Conveniência Central', revenda: 'MEGAGIRO MH', meta: 350, realizado: 290, aderido: true, ressarcimento: 200, ressarcido: 200 },
  { codigo: '20140', nome: 'Lanchonete Avenida', revenda: 'MEGAGIRO MH', meta: 180, realizado: 40, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '30077', nome: 'Supermercado Ideal', revenda: 'MEGAGIRO GV', meta: 600, realizado: 510, aderido: true, ressarcimento: 420, ressarcido: 300 },
  { codigo: '30081', nome: 'Distribuidora Vale', revenda: 'MEGAGIRO GV', meta: 450, realizado: 180, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '40012', nome: 'Restaurante Sabor & Cia', revenda: 'MEGAGIRO TO', meta: 280, realizado: 260, aderido: true, ressarcimento: 150, ressarcido: 150 },
  { codigo: '40019', nome: 'Padaria Pão Quente', revenda: 'MEGAGIRO TO', meta: 160, realizado: 95, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '50033', nome: 'Atacadão Itabira', revenda: 'MEGAGIRO ITB', meta: 900, realizado: 720, aderido: true, ressarcimento: 600, ressarcido: 450 },
  { codigo: '50047', nome: 'Mercearia Dona Maria', revenda: 'MEGAGIRO ITB', meta: 220, realizado: 205, aderido: true, ressarcimento: 120, ressarcido: 120 },
  { codigo: '60005', nome: 'Choperia JM', revenda: 'MEGAGIRO JM', meta: 300, realizado: 110, aderido: false, ressarcimento: 0, ressarcido: 0 },
]

export const clientesRgb: ClienteCanal[] = [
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

export const clientesOw: ClienteCanal[] = [
  { codigo: '11020', nome: 'Adega Real', revenda: 'MEGAGIRO CF', meta: 380, realizado: 300, aderido: true, ressarcimento: 220, ressarcido: 220 },
  { codigo: '11034', nome: 'Bar Esquina', revenda: 'MEGAGIRO CF', meta: 240, realizado: 60, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '21007', nome: 'Mercado Popular', revenda: 'MEGAGIRO MH', meta: 410, realizado: 395, aderido: true, ressarcimento: 260, ressarcido: 130 },
  { codigo: '31055', nome: 'Petiscaria do Porto', revenda: 'MEGAGIRO GV', meta: 320, realizado: 140, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '31062', nome: 'Hipermercado GV', revenda: 'MEGAGIRO GV', meta: 750, realizado: 690, aderido: true, ressarcimento: 500, ressarcido: 500 },
  { codigo: '41003', nome: 'Quiosque da Praça', revenda: 'MEGAGIRO TO', meta: 150, realizado: 150, aderido: true, ressarcimento: 90, ressarcido: 90 },
  { codigo: '51010', nome: 'Distribuidora ITB', revenda: 'MEGAGIRO ITB', meta: 820, realizado: 410, aderido: true, ressarcimento: 380, ressarcido: 0 },
  { codigo: '51028', nome: 'Conveniência 24h', revenda: 'MEGAGIRO ITB', meta: 200, realizado: 175, aderido: false, ressarcimento: 0, ressarcido: 0 },
  { codigo: '61002', nome: 'Restaurante Mineiro', revenda: 'MEGAGIRO JM', meta: 260, realizado: 230, aderido: true, ressarcimento: 160, ressarcido: 160 },
  { codigo: '61014', nome: 'Boteco JM', revenda: 'MEGAGIRO JM', meta: 180, realizado: 70, aderido: false, ressarcimento: 0, ressarcido: 0 },
]

export const clientesCombos: ClienteCanal[] = [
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

export interface RevendaResumo {
  id: string
  revenda: string
  qtdClientes: number
  aderido: number
  meta: number
  realizado: number
  ressarcimento: number
}

// Dados consolidados baseados nas planilhas
export const resumoBlAdega: RevendaResumo[] = [
  { id: '1', revenda: 'MEGAGIRO CF', qtdClientes: 5, aderido: 0, meta: 1560, realizado: 130, ressarcimento: 0 },
  { id: '2', revenda: 'MEGAGIRO MH', qtdClientes: 2, aderido: 0, meta: 610, realizado: 56.292, ressarcimento: 0 },
  { id: '3', revenda: 'MEGAGIRO GV', qtdClientes: 4, aderido: 0, meta: 1280, realizado: 42, ressarcimento: 0 },
  { id: '4', revenda: 'MEGAGIRO TO', qtdClientes: 5, aderido: 0, meta: 830, realizado: 125.833, ressarcimento: 0 },
  { id: '5', revenda: 'MEGAGIRO ITB', qtdClientes: 14, aderido: 0, meta: 2520, realizado: 785, ressarcimento: 0 },
  { id: '6', revenda: 'MEGAGIRO JM', qtdClientes: 1, aderido: 0, meta: 180, realizado: 50, ressarcimento: 0 },
]
