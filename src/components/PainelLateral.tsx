import { useEffect, type ReactNode } from 'react'
import './PainelLateral.css'

interface Props {
  titulo: string
  subtitulo?: string
  onFechar: () => void
  children: ReactNode
}

// Painel que abre pela direita; fecha com Esc, no X ou clicando fora
function PainelLateral({ titulo, subtitulo, onFechar, children }: Props) {
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  return (
    <div className="painel-fundo" onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <aside className="painel" role="dialog" aria-modal="true" aria-labelledby="painel-titulo">
        <header className="painel-cabecalho">
          <div>
            <h2 id="painel-titulo">{titulo}</h2>
            {subtitulo && <p>{subtitulo}</p>}
          </div>
          <button type="button" className="painel-fechar" aria-label="Fechar" onClick={onFechar}>
            ×
          </button>
        </header>
        <div className="painel-corpo">{children}</div>
      </aside>
    </div>
  )
}

export default PainelLateral
