import './GerenciaFiltro.css'

interface Props {
  opcoes: string[]
  selecionadas: string[]
  onChange: (selecionadas: string[]) => void
}

// Filtro de seleção múltipla em linha, acima dos dados que ele filtra
function GerenciaFiltro({ opcoes, selecionadas, onChange }: Props) {
  const alternar = (opcao: string) =>
    onChange(
      selecionadas.includes(opcao)
        ? selecionadas.filter((s) => s !== opcao)
        : [...selecionadas, opcao],
    )

  const todas = selecionadas.length === 0

  return (
    <div className="gerencia-filtro" role="group" aria-label="Filtrar por gerência">
      <span className="gerencia-filtro-rotulo">Gerência</span>

      <button
        type="button"
        className={todas ? 'ativo' : ''}
        aria-pressed={todas}
        onClick={() => onChange([])}
      >
        Todas
      </button>

      {opcoes.map((opcao) => (
        <button
          key={opcao}
          type="button"
          className={selecionadas.includes(opcao) ? 'ativo' : ''}
          aria-pressed={selecionadas.includes(opcao)}
          onClick={() => alternar(opcao)}
        >
          {opcao}
        </button>
      ))}
    </div>
  )
}

export default GerenciaFiltro
