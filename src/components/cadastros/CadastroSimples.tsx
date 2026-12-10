import { useState, type ReactNode } from 'react'
import CadastroLista, { type ColunaLista } from './CadastroLista'
import CadastroFormulario, { type CampoFormulario, type Erros, type Valores } from './CadastroFormulario'
import ConfirmarExclusao from './ConfirmarExclusao'
import type { Entidade } from '../../types/cadastros'

export interface EstadoCadastro<T extends Entidade> {
  itens: T[]
  carregando: boolean
  salvar: (item: Omit<T, 'id'> & { id?: string }) => Promise<T>
  excluir: (id: string) => Promise<void>
}

interface Props<T extends Entidade> {
  cadastro: EstadoCadastro<T>
  nome: string // ex.: "produto" (usado em "Novo produto", "Editar produto")
  colunas: ColunaLista<T>[]
  textoBusca: (item: T) => string
  placeholderBusca: string
  campos: (item: T | null) => CampoFormulario[]
  paraValores: (item: T | null) => Valores
  paraEntidade: (valores: Valores, item: T | null) => Omit<T, 'id'>
  validar?: (valores: Valores, item: T | null) => Erros
  descrever: (item: T) => string // ex.: 'o produto "HNK 269"'
  rodape?: (filtrados: T[]) => ReactNode
}

// Cadastro completo (lista + formulário + exclusão) para tabelas de apoio simples
function CadastroSimples<T extends Entidade>({
  cadastro,
  nome,
  colunas,
  textoBusca,
  placeholderBusca,
  campos,
  paraValores,
  paraEntidade,
  validar,
  descrever,
  rodape,
}: Props<T>) {
  // undefined = fechado; null = novo; item = edição
  const [editando, setEditando] = useState<T | null | undefined>(undefined)
  const [excluindo, setExcluindo] = useState<T | null>(null)

  return (
    <>
      <CadastroLista
        itens={cadastro.itens}
        colunas={colunas}
        textoBusca={textoBusca}
        placeholderBusca={placeholderBusca}
        rotuloNovo="Novo"
        carregando={cadastro.carregando}
        onNovo={() => setEditando(null)}
        onEditar={setEditando}
        onExcluir={setExcluindo}
        rodape={rodape}
      />

      {editando !== undefined && (
        <CadastroFormulario
          titulo={editando ? `Editar ${nome}` : `Novo ${nome}`}
          campos={campos(editando)}
          valoresIniciais={paraValores(editando)}
          validar={validar && ((valores) => validar(valores, editando))}
          onSalvar={async (valores) => {
            await cadastro.salvar({ ...paraEntidade(valores, editando),...(editando ? { id: editando.id } : {}) })
            setEditando(undefined)
          }}
          onFechar={() => setEditando(undefined)}
        />
      )}

      {excluindo && (
        <ConfirmarExclusao
          descricao={descrever(excluindo)}
          onConfirmar={async () => {
            await cadastro.excluir(excluindo.id)
            setExcluindo(null)
          }}
          onFechar={() => setExcluindo(null)}
        />
      )}
    </>
  )
}

export default CadastroSimples
