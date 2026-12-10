import { useState } from 'react'
import CadastroLista from './CadastroLista'
import AcaoFormulario from './AcaoFormulario'
import ConfirmarExclusao from './ConfirmarExclusao'
import StatusBadge from '../StatusBadge'
import { useCadastro } from '../../hooks/useCadastro'
import { acoesRepositorio, basesClientes, produtosRepositorio, revendasRepositorio } from '../../services/cadastros'
import type { Acao } from '../../types/cadastros'
import { formatarData, formatarMoeda } from '../../utils/formatar'
import { rotuloRegra } from '../../utils/rotulosCadastro'

const verbaTotal = (a: Acao) => Object.values(a.verbaPorRevenda).reduce((acc, v) => acc + v, 0)
const nomeBase = (id: string | null) => basesClientes.find((b) => b.id === id)?.nome ?? '—'

function AbaAcoes() {
  const cadastro = useCadastro(acoesRepositorio)
  const produtos = useCadastro(produtosRepositorio)
  const revendas = useCadastro(revendasRepositorio)
  // undefined = fechado; null = nova; item = edição
  const [editando, setEditando] = useState<Acao | null | undefined>(undefined)
  const [excluindo, setExcluindo] = useState<Acao | null>(null)

  return (
    <>
      <CadastroLista<Acao>
        itens={cadastro.itens}
        carregando={cadastro.carregando}
        placeholderBusca="Buscar por nome, ação ou tipo de regra"
        textoBusca={(a) => `${a.nome} ${a.acao} ${rotuloRegra[a.regra.tipo]}`}
        rotuloNovo="Novo"
        onNovo={() => setEditando(null)}
        onEditar={setEditando}
        onExcluir={setExcluindo}
        colunas={[
          { titulo: 'Nome', valor: (a) => a.nome },
          { titulo: 'Ação', valor: (a) => a.acao },
          { titulo: 'Tipo de regra', valor: (a) => rotuloRegra[a.regra.tipo] },
          { titulo: 'Vigência', valor: (a) => `${formatarData(a.inicio)} a ${formatarData(a.fim)}` },
          { titulo: 'Revendas', valor: (a) => a.revendas.length, num: true },
          { titulo: 'Base de clientes', valor: (a) => nomeBase(a.baseClientes) },
          { titulo: 'Verba total', valor: (a) => formatarMoeda(verbaTotal(a)), num: true },
          {
            titulo: 'Status',
            valor: (a) => (
              <StatusBadge variante={a.status === 'ativa' ? 'sucesso' : 'neutro'}>
                {a.status === 'ativa' ? 'Ativa' : 'Encerrada'}
              </StatusBadge>
            ),
          },
        ]}
        rodape={(filtradas) => (
          <>
            <td colSpan={6}>Total geral</td>
            <td className="num">{formatarMoeda(filtradas.reduce((acc, a) => acc + verbaTotal(a), 0))}</td>
            <td />
          </>
        )}
      />

      {editando !== undefined && (
        <AcaoFormulario
          acao={editando}
          produtos={produtos.itens}
          revendas={revendas.itens.filter((r) => r.status === 'ativa' || editando?.revendas.includes(r.sigla))}
          onSalvar={async (dados) => {
            await cadastro.salvar({ ...dados, ...(editando ? { id: editando.id } : {}) })
            setEditando(undefined)
          }}
          onFechar={() => setEditando(undefined)}
        />
      )}

      {excluindo && (
        <ConfirmarExclusao
          descricao={`a ação "${excluindo.nome}"`}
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

export default AbaAcoes
