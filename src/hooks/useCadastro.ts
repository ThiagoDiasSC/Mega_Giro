import { useEffect, useState } from 'react'
import type { Repositorio } from '../services/cadastros'
import type { Entidade } from '../types/cadastros'

// Carrega a lista de um cadastro e mantém o estado local após salvar/excluir
export function useCadastro<T extends Entidade>(repositorio: Repositorio<T>) {
  const [itens, setItens] = useState<T[]>([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    repositorio.listar().then((dados) => {
      setItens(dados)
      setCarregando(false)
    })
  }, [repositorio])

  async function salvar(item: Omit<T, 'id'> & { id?: string }) {
    const salvo = await repositorio.salvar(item)
    setItens((atual) =>
      atual.some((i) => i.id === salvo.id) ? atual.map((i) => (i.id === salvo.id ? salvo : i)) : [...atual, salvo],
    )
    return salvo
  }

  async function excluir(id: string) {
    await repositorio.excluir(id)
    setItens((atual) => atual.filter((i) => i.id !== id))
  }

  return { itens, carregando, salvar, excluir }
}
