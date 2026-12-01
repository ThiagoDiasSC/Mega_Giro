import './BonificacaoAcoesTabela.css'

// Valor de bonificação por ação; null = sem valor (exibido como "-")
type Valor = number | null

export interface LinhaFilial {
  filial: string
  valores: Valor[]
}

interface Props {
  marca: string
  acoes: string[]
  linhas: LinhaFilial[]
}

const formatar = (v: number) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const somar = (valores: Valor[]) => valores.reduce<number>((acc, v) => acc + (v ?? 0), 0)

// Célula no formato da planilha: "R$" à esquerda e valor à direita
function CelulaMoeda({ valor, className }: { valor: Valor; className?: string }) {
  const vazio = valor === null || valor === 0
  return (
    <td className={className}>
      <div className="moeda">
        <span>R$</span>
        <span>{vazio ? '-' : formatar(valor)}</span>
      </div>
    </td>
  )
}

function BonificacaoAcoesTabela({ marca, acoes, linhas }: Props) {
  const totaisPorAcao = acoes.map((_, i) => somar(linhas.map((l) => l.valores[i] ?? null)))
  const totalGeral = somar(totaisPorAcao)

  return (
    <div className="acoes-tabela-wrapper">
      <table className="acoes-tabela">
        <thead>
          <tr>
            <th rowSpan={2} className="col-marca">
              {marca}
            </th>
            {acoes.map((acao) => (
              <th key={`acao-${acao}`} className="th-acao">
                AÇÃO
              </th>
            ))}
            <th className="th-acao th-total">AÇÃO</th>
          </tr>
          <tr>
            {acoes.map((acao) => (
              <th key={acao} className="th-sku">
                {acao}
              </th>
            ))}
            <th className="th-sku th-total">TOTAL</th>
          </tr>
        </thead>

        <tbody>
          {linhas.map((linha) => {
            const total = somar(linha.valores)
            return (
              <tr key={linha.filial}>
                <td className="col-filial">{linha.filial}</td>
                {acoes.map((acao, i) => (
                  <CelulaMoeda key={acao} valor={linha.valores[i] ?? null} />
                ))}
                <CelulaMoeda valor={total} className="td-total" />
              </tr>
            )
          })}
        </tbody>

        <tfoot>
          <tr>
            <td className="col-filial">Total Geral</td>
            {acoes.map((acao, i) => (
              <CelulaMoeda key={acao} valor={totaisPorAcao[i]} />
            ))}
            <CelulaMoeda valor={totalGeral} className="td-total" />
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default BonificacaoAcoesTabela
