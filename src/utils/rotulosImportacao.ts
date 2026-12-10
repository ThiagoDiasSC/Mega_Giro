// Textos e variantes de cor dos estados da tela de Importações
import type { VarianteStatus } from '../components/StatusBadge'
import type {
  FrequenciaImportacao,
  StatusRegistroImportacao,
  StatusTipoImportacao,
} from '../types/importacao'

export const rotuloFrequencia: Record<FrequenciaImportacao, string> = {
  diaria: 'Diária',
  mensal: 'Mensal',
  eventual: 'Eventual',
}

export const grupoFrequencia: Record<FrequenciaImportacao, string> = {
  diaria: 'Diárias',
  mensal: 'Mensais',
  eventual: 'Eventuais',
}

export const statusTipo: Record<StatusTipoImportacao, { texto: string; variante: VarianteStatus }> = {
  'em-dia': { texto: 'Em dia', variante: 'sucesso' },
  atrasada: { texto: 'Atrasada', variante: 'aviso' },
  'nunca-importada': { texto: 'Nunca importada', variante: 'neutro' },
}

export const statusRegistro: Record<StatusRegistroImportacao, { texto: string; variante: VarianteStatus }> = {
  concluida: { texto: 'Concluída', variante: 'sucesso' },
  'com-avisos': { texto: 'Com avisos', variante: 'aviso' },
  cancelada: { texto: 'Cancelada', variante: 'neutro' },
}
