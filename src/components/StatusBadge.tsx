import './StatusBadge.css'

export type VarianteStatus = 'sucesso' | 'aviso' | 'erro' | 'neutro'

interface Props {
  variante: VarianteStatus
  children: string
}

// Etiqueta arredondada de situação (Em dia, Atrasada, Ativa, Aderiu...)
function StatusBadge({ variante, children }: Props) {
  return <span className={`status-badge status-badge-${variante}`}>{children}</span>
}

export default StatusBadge
