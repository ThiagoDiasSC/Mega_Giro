import { formatarNumero } from '../utils/formatar'
import './Paginacao.css'

interface Props {
  pagina: number // começa em 1
  porPagina: number
  totalItens: number
  onMudarPagina: (pagina: number) => void
}

// Rodapé de paginação: "1–20 de 48.312" + anterior/próxima
function Paginacao({ pagina, porPagina, totalItens, onMudarPagina }: Props) {
  const totalPaginas = Math.max(1, Math.ceil(totalItens / porPagina))
  const inicio = totalItens === 0 ? 0 : (pagina - 1) * porPagina + 1
  const fim = Math.min(pagina * porPagina, totalItens)

  return (
    <nav className="paginacao" aria-label="Paginação">
      <span className="paginacao-info">
        {formatarNumero(inicio)}–{formatarNumero(fim)} de {formatarNumero(totalItens)}
      </span>

      <div className="paginacao-botoes">
        <button type="button" disabled={pagina <= 1} onClick={() => onMudarPagina(1)} aria-label="Primeira página">
          «
        </button>
        <button type="button" disabled={pagina <= 1} onClick={() => onMudarPagina(pagina - 1)} aria-label="Página anterior">
          ‹
        </button>
        <span className="paginacao-pagina">
          Página {formatarNumero(pagina)} de {formatarNumero(totalPaginas)}
        </span>
        <button type="button" disabled={pagina >= totalPaginas} onClick={() => onMudarPagina(pagina + 1)} aria-label="Próxima página">
          ›
        </button>
        <button type="button" disabled={pagina >= totalPaginas} onClick={() => onMudarPagina(totalPaginas)} aria-label="Última página">
          »
        </button>
      </div>
    </nav>
  )
}

export default Paginacao
