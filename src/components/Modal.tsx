import { useEffect, type ReactNode } from 'react'
import './Modal.css'

interface Props {
  titulo: string
  subtitulo?: string
  onFechar: () => void
  rodape?: ReactNode
  largura?: 'media' | 'grande'
  children: ReactNode
}

// Janela sobreposta; fecha com Esc, no X ou clicando fora
function Modal({ titulo, subtitulo, onFechar, rodape, largura = 'media', children }: Props) {
  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  return (
    <div className="modal-fundo" onMouseDown={(e) => e.target === e.currentTarget && onFechar()}>
      <div className={`modal modal-${largura}`} role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <header className="modal-cabecalho">
          <div>
            <h2 id="modal-titulo">{titulo}</h2>
            {subtitulo && <p>{subtitulo}</p>}
          </div>
          <button type="button" className="modal-fechar" aria-label="Fechar" onClick={onFechar}>
            ×
          </button>
        </header>

        <div className="modal-corpo">{children}</div>

        {rodape && <footer className="modal-rodape">{rodape}</footer>}
      </div>
    </div>
  )
}

export default Modal
