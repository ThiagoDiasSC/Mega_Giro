import { useEffect, useState } from 'react'
import PainelLateral from './PainelLateral'
import StatusBadge, { type VarianteStatus } from './StatusBadge'
import { listarAcoesDoCliente } from '../services/clientes'
import type { Cliente, ParticipacaoAcao, StatusAdesao } from '../types/cliente'
import { formatarData } from '../utils/formatar'
import './ClienteDetalhe.css'

interface Props {
  cliente: Cliente
  onFechar: () => void
}

const ADESAO: Record<StatusAdesao, { texto: string; variante: VarianteStatus }> = {
  aderiu: { texto: 'Aderiu', variante: 'sucesso' },
  'nao-aderiu': { texto: 'Não aderiu', variante: 'aviso' },
  'fora-da-base': { texto: 'Fora da base', variante: 'neutro' },
}

function Dado({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div>
      <dt>{rotulo}</dt>
      <dd>{valor || '—'}</dd>
    </div>
  )
}

// Detalhe do cliente em painel lateral
function ClienteDetalhe({ cliente, onFechar }: Props) {
  // Guarda de qual cliente são as ações, para saber se ainda está carregando
  const [acoes, setAcoes] = useState<{ de: string; lista: ParticipacaoAcao[] } | null>(null)
  const carregando = acoes?.de !== cliente.codigoInterno

  useEffect(() => {
    let ativo = true
    listarAcoesDoCliente(cliente).then((lista) => {
      if (ativo) setAcoes({ de: cliente.codigoInterno, lista })
    })
    return () => {
      ativo = false
    }
  }, [cliente])

  return (
    <PainelLateral
      titulo={cliente.nomeFantasia}
      subtitulo={`${cliente.codigoInterno} · ${cliente.codigoX} · ${cliente.revenda}`}
      onFechar={onFechar}
    >
      <div className="cliente-detalhe">
        <div className="cliente-detalhe-situacao">
          <StatusBadge variante={cliente.situacao === 'ativo' ? 'sucesso' : 'neutro'}>
            {cliente.situacao === 'ativo' ? 'Ativo' : 'Inativo'}
          </StatusBadge>
          <span>
            Última compra: {cliente.ultimaCompra ? formatarData(cliente.ultimaCompra) : 'sem compras'}
          </span>
        </div>

        <section>
          <h3>Dados cadastrais</h3>
          <dl className="cliente-detalhe-dados">
            <Dado rotulo="Razão social" valor={cliente.razaoSocial} />
            <Dado rotulo="Documento (CNPJ/CPF)" valor={cliente.documento} />
            <Dado rotulo="Inscrição estadual" valor={cliente.inscricaoEstadual} />
            <Dado rotulo="E-mail" valor={cliente.email} />
            <Dado rotulo="Endereço" valor={cliente.endereco} />
            <Dado rotulo="Município" valor={cliente.municipio} />
            <Dado rotulo="Telefones" valor={cliente.telefones.join(' · ')} />
            <Dado
              rotulo="Coordenadas"
              valor={`${cliente.latitude.toLocaleString('pt-BR', { minimumFractionDigits: 6 })}, ${cliente.longitude.toLocaleString('pt-BR', { minimumFractionDigits: 6 })}`}
            />
          </dl>
        </section>

        <section>
          <h3>Dados comerciais</h3>
          <dl className="cliente-detalhe-dados">
            <Dado rotulo="Vendedor" valor={cliente.vendedor} />
            <Dado rotulo="Supervisor" valor={cliente.supervisor} />
            <Dado rotulo="Gerente" valor={cliente.gerente} />
            <Dado rotulo="Canal" valor={`${cliente.canalCodigo} – ${cliente.canal}`} />
            <Dado rotulo="Agrupamento" valor={cliente.agrupamento} />
            <Dado rotulo="Porte" valor={cliente.porte} />
            <Dado rotulo="Pasta" valor={cliente.pasta} />
            <Dado rotulo="Tabela de preço" valor={cliente.tabelaPreco} />
            <Dado rotulo="Condição de pagamento" valor={cliente.condicaoPagamento} />
          </dl>
        </section>

        <section>
          <h3>Ações do mês</h3>
          {carregando || !acoes ? (
            <p className="cliente-detalhe-vazio">Carregando ações...</p>
          ) : acoes.lista.length === 0 ? (
            <p className="cliente-detalhe-vazio">Nenhuma ação ativa no mês.</p>
          ) : (
            <ul className="cliente-detalhe-acoes">
              {acoes.lista.map((a) => (
                <li key={a.acaoId}>
                  <div>
                    <strong>{a.nome}</strong>
                    <span>{a.acao}</span>
                  </div>
                  <StatusBadge variante={ADESAO[a.status].variante}>{ADESAO[a.status].texto}</StatusBadge>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </PainelLateral>
  )
}

export default ClienteDetalhe
