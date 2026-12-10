import { useState, type ReactNode } from 'react'
import Paginacao from '../Paginacao'
import type { Entidade } from '../../types/cadastros'
import '../Botao.css'
import '../Tabela.css'
import '../../pages/BlAdega.css'
import './CadastroLista.css'

export interface ColunaLista<T> {
  titulo: string
  valor: (item: T) => ReactNode
  num?: boolean // alinha à direita
}

interface Props<T extends Entidade> {
  itens: T[]
  colunas: ColunaLista<T>[]
  textoBusca: (item: T) => string // texto pesquisado pela busca
  placeholderBusca: string
  rotuloNovo: string
  carregando: boolean
  onNovo: () => void
  onEditar: (item: T) => void
  onExcluir: (item: T) => void
  rodape?: (filtrados: T[]) => ReactNode // células da linha de total
}

const POR_PAGINA = 15

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

// Lista de um cadastro: busca + "Novo" + tabela paginada com editar/excluir
function CadastroLista<T extends Entidade>({
  itens,
  colunas,
  textoBusca,
  placeholderBusca,
  rotuloNovo,
  carregando,
  onNovo,
  onEditar,
  onExcluir,
  rodape,
}: Props<T>) {
  const [busca, setBusca] = useState('')
  const [pagina, setPagina] = useState(1)

  const termo = normalizar(busca.trim())
  const filtrados = termo ? itens.filter((item) => normalizar(textoBusca(item)).includes(termo)) : itens
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA))
  const paginaAtual = Math.min(pagina, totalPaginas) // após excluir o último item da página
  const visiveis = filtrados.slice((paginaAtual - 1) * POR_PAGINA, paginaAtual * POR_PAGINA)

  return (
    <div className="cadastro-lista">
      <div className="cadastro-lista-barra">
        <div className="tabs-search">
          <input
            type="search"
            value={busca}
            placeholder={placeholderBusca}
            aria-label={placeholderBusca}
            onChange={(e) => {
              setBusca(e.target.value)
              setPagina(1)
            }}
          />
        </div>
        <button type="button" className="botao botao-primario" onClick={onNovo}>
          + {rotuloNovo}
        </button>
      </div>

      <div className="tabela-wrapper">
        <table className="tabela">
          <thead>
            <tr>
              {colunas.map((col) => (
                <th key={col.titulo} className={col.num ? 'num' : undefined}>
                  {col.titulo}
                </th>
              ))}
              <th className="centro">Opções</th>
            </tr>
          </thead>
          <tbody>
            {(carregando || visiveis.length === 0) && (
              <tr>
                <td colSpan={colunas.length + 1} className="tabela-vazia">
                  {carregando ? 'Carregando...' : termo ? 'Nenhum registro encontrado para a busca.' : 'Nenhum registro cadastrado.'}
                </td>
              </tr>
            )}
            {!carregando &&
              visiveis.map((item) => (
                <tr key={item.id}>
                  {colunas.map((col) => (
                    <td key={col.titulo} className={col.num ? 'num' : undefined}>
                      {col.valor(item)}
                    </td>
                  ))}
                  <td className="centro cadastro-lista-opcoes">
                    <button type="button" className="botao-link" onClick={() => onEditar(item)}>
                      Editar
                    </button>
                    <button type="button" className="botao-link botao-link-perigo" onClick={() => onExcluir(item)}>
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
          {rodape && !carregando && filtrados.length > 0 && (
            <tfoot>
              <tr>
                {rodape(filtrados)}
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      <Paginacao
        pagina={paginaAtual}
        porPagina={POR_PAGINA}
        totalItens={filtrados.length}
        onMudarPagina={setPagina}
      />
    </div>
  )
}

export default CadastroLista
