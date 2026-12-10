// Revendas já usadas no projeto (siglas das telas de ações, nomes do Controle de Bonificação).
// Códigos e cidades são fictícios. Mock até a integração com o backend.
import type { Revenda } from '../types/cadastros'

export const revendasMock: Revenda[] = [
  { id: 'rv1', codigo: '01', sigla: 'MEGAGIRO CF', nome: 'MATRIZ', cidade: '', status: 'ativa' },
  { id: 'rv2', codigo: '02', sigla: 'MEGAGIRO MH', nome: 'MANHUACU', cidade: 'MANHUAÇU', status: 'ativa' },
  { id: 'rv3', codigo: '03', sigla: 'MEGAGIRO GV', nome: 'GOV VALADARES', cidade: 'GOVERNADOR VALADARES', status: 'ativa' },
  { id: 'rv4', codigo: '04', sigla: 'MEGAGIRO TO', nome: 'TEOFILO OTONI', cidade: 'TEÓFILO OTONI', status: 'ativa' },
  { id: 'rv5', codigo: '05', sigla: 'MEGAGIRO ITB', nome: 'ITAOBIM', cidade: 'ITAOBIM', status: 'ativa' },
  { id: 'rv6', codigo: '06', sigla: 'MEGAGIRO JM', nome: 'JOAO MONLEVADE', cidade: 'JOÃO MONLEVADE', status: 'ativa' },
]
