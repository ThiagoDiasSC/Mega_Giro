import { useState } from 'react'
import './Botao.css'
import './BotaoResumo.css'

interface Props {
  onGerar: () => Promise<void>
}

// Botão das telas de ações que baixa o relatório de resumo em Excel
function BotaoResumo({ onGerar }: Props) {
  const [estado, setEstado] = useState<'pronto' | 'gerando' | 'erro'>('pronto')

  async function gerar() {
    setEstado('gerando')
    try {
      await onGerar()
      setEstado('pronto')
    } catch (erro) {
      console.error('Falha ao gerar o resumo em Excel', erro)
      setEstado('erro')
    }
  }

  return (
    <div className="botao-resumo">
      {estado === 'erro' && (
        <span className="botao-resumo-erro" role="alert">
          Não foi possível gerar o Excel. Tente novamente.
        </span>
      )}
      <button
        type="button"
        className="botao botao-primario"
        title="Baixar o resumo em Excel"
        onClick={gerar}
        disabled={estado === 'gerando'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
        </svg>
        {estado === 'gerando' ? 'Gerando...' : 'Resumo'}
      </button>
    </div>
  )
}

export default BotaoResumo
