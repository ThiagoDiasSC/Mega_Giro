import StatusBadge from './StatusBadge'
import type { TipoImportacao } from '../types/importacao'
import { formatarDataHora, formatarNumero } from '../utils/formatar'
import { rotuloFrequencia, statusTipo } from '../utils/rotulosImportacao'
import './ImportacaoCard.css'

interface Props {
  tipo: TipoImportacao
  onSelecionar: (tipo: TipoImportacao) => void
}

// Card de um tipo de importação; ao clicar abre o upload
function ImportacaoCard({ tipo, onSelecionar }: Props) {
  const status = statusTipo[tipo.status]
  const ultima = tipo.ultimaImportacao

  return (
    <button
      type="button"
      className={`importacao-card importacao-card-${tipo.status}`}
      onClick={() => onSelecionar(tipo)}
    >
      <div className="importacao-card-topo">
        <strong>{tipo.nome}</strong>
        <StatusBadge variante={status.variante}>{status.texto}</StatusBadge>
      </div>

      <div className="importacao-card-tags">
        <span>Ação: {tipo.acaoRelacionada}</span>
        <span>{rotuloFrequencia[tipo.frequencia]}</span>
      </div>

      {ultima ? (
        <dl className="importacao-card-dados">
          <div>
            <dt>Última importação</dt>
            <dd>{formatarDataHora(ultima.data)}</dd>
          </div>
          <div>
            <dt>Importado por</dt>
            <dd>{ultima.usuario}</dd>
          </div>
          <div>
            <dt>Linhas</dt>
            <dd>{formatarNumero(ultima.linhas)}</dd>
          </div>
        </dl>
      ) : (
        <p className="importacao-card-vazio">Nenhuma importação registrada</p>
      )}

      <span className="importacao-card-acao">Importar arquivo ›</span>
    </button>
  )
}

export default ImportacaoCard
