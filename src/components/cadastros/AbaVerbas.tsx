import CadastroSimples from './CadastroSimples'
import { useCadastro } from '../../hooks/useCadastro'
import { revendasRepositorio, tiposAcao, verbasRepositorio } from '../../services/cadastros'
import type { Verba } from '../../types/cadastros'
import { formatarMoeda } from '../../utils/formatar'
import { lerNumero, numeroParaTexto } from '../../utils/numero'

const formatarMes = (mes: string) => {
  const [ano, m] = mes.split('-')
  return `${m}/${ano}`
}

const somar = (verbas: Verba[], valor: (v: Verba) => number) => verbas.reduce((acc, v) => acc + valor(v), 0)

function AbaVerbas() {
  const cadastro = useCadastro(verbasRepositorio)
  const revendas = useCadastro(revendasRepositorio)

  return (
    <CadastroSimples<Verba>
      cadastro={cadastro}
      nome="verba"
      placeholderBusca="Buscar por ação, revenda ou mês"
      textoBusca={(v) => `${v.acao} ${v.revendaSigla} ${formatarMes(v.mes)}`}
      colunas={[
        { titulo: 'Ação', valor: (v) => v.acao },
        { titulo: 'Revenda', valor: (v) => v.revendaSigla },
        { titulo: 'Mês', valor: (v) => formatarMes(v.mes) },
        { titulo: 'Verba', valor: (v) => formatarMoeda(v.valor), num: true },
        { titulo: 'Utilizado', valor: (v) => formatarMoeda(v.utilizado), num: true },
        {
          titulo: 'Saldo',
          valor: (v) => {
            const saldo = v.valor - v.utilizado
            return <span className={saldo < 0 ? 'valor-negativo' : undefined}>{formatarMoeda(saldo)}</span>
          },
          num: true,
        },
      ]}
      rodape={(filtradas) => (
        <>
          <td colSpan={3}>Total geral</td>
          <td className="num">{formatarMoeda(somar(filtradas, (v) => v.valor))}</td>
          <td className="num">{formatarMoeda(somar(filtradas, (v) => v.utilizado))}</td>
          <td className="num">{formatarMoeda(somar(filtradas, (v) => v.valor - v.utilizado))}</td>
        </>
      )}
      campos={(verba) => [
        { chave: 'acao', rotulo: 'Ação', tipo: 'select', obrigatorio: true, opcoes: tiposAcao.map((a) => ({ valor: a, rotulo: a })) },
        {
          chave: 'revendaSigla',
          rotulo: 'Revenda',
          tipo: 'select',
          obrigatorio: true,
          opcoes: revendas.itens.map((r) => ({ valor: r.sigla, rotulo: `${r.sigla} – ${r.nome}` })),
        },
        { chave: 'mes', rotulo: 'Mês', tipo: 'mes', obrigatorio: true },
        { chave: 'valor', rotulo: 'Valor da verba (R$)', tipo: 'numero', obrigatorio: true },
        {
          chave: 'utilizado',
          rotulo: 'Valor utilizado (R$)',
          tipo: 'texto',
          somenteLeitura: true,
          ajuda: 'Calculado a partir das vendas da ação.',
        },
        {
          chave: 'saldo',
          rotulo: 'Saldo (R$)',
          tipo: 'texto',
          somenteLeitura: true,
          ajuda: verba ? 'Verba menos o valor utilizado.' : 'Calculado após salvar.',
        },
      ]}
      paraValores={(v) => ({
        acao: v?.acao ?? '',
        revendaSigla: v?.revendaSigla ?? '',
        mes: v?.mes ?? '',
        valor: numeroParaTexto(v?.valor),
        utilizado: formatarMoeda(v?.utilizado ?? 0),
        saldo: v ? formatarMoeda(v.valor - v.utilizado) : '—',
      })}
      paraEntidade={(valores, atual) => ({
        acao: valores.acao,
        revendaSigla: valores.revendaSigla,
        mes: valores.mes,
        valor: lerNumero(valores.valor) ?? 0,
        utilizado: atual?.utilizado ?? 0, // só leitura: mantém o que o backend calculou
      })}
      validar={(valores, atual) => ({
        mes: cadastro.itens.some(
          (v) =>
            v.acao === valores.acao &&
            v.revendaSigla === valores.revendaSigla &&
            v.mes === valores.mes &&
            v.id !== atual?.id,
        )
          ? 'Já existe verba para esta ação, revenda e mês.'
          : '',
      })}
      descrever={(v) => `a verba de ${v.acao} – ${v.revendaSigla} (${formatarMes(v.mes)})`}
    />
  )
}

export default AbaVerbas
