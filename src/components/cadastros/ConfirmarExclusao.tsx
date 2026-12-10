import { useState } from 'react'
import Modal from '../Modal'
import '../Botao.css'

interface Props {
  descricao: string // ex.: 'o produto "HNK 269"'
  onConfirmar: () => Promise<void>
  onFechar: () => void
}

function ConfirmarExclusao({ descricao, onConfirmar, onFechar }: Props) {
  const [excluindo, setExcluindo] = useState(false)

  async function confirmar() {
    setExcluindo(true)
    await onConfirmar()
  }

  return (
    <Modal
      titulo="Confirmar exclusão"
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="botao botao-secundario" onClick={onFechar} disabled={excluindo}>
            Cancelar
          </button>
          <button type="button" className="botao botao-perigo" onClick={confirmar} disabled={excluindo}>
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </button>
        </>
      }
    >
      <p className="modal-texto">
        Deseja excluir {descricao}? Esta operação não pode ser desfeita.
      </p>
    </Modal>
  )
}

export default ConfirmarExclusao
