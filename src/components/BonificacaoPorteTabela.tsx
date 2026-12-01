import './BonificacaoPorteTabela.css'

export interface Metrica {
  chave: string
  titulo: string
  cor: string // variável CSS definida no src/index.css
}

// Valor em R$ e percentual (já em %, ex.: 13.2) de cada métrica
export interface LinhaPorte {
  porte: string
  valores: Record<string, { valor: number; pct: number }>
}

interface Props {
  marca: string
  metricas: Metrica[]
  linhas: LinhaPorte[]
  // Métrica base: o total das demais é calculado como % sobre ela
  metricaBase: string
}

const moeda = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const percentual = (v: number, casas = 2) =>
  `${v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`

function BonificacaoPorteTabela({ marca, metricas, linhas, metricaBase }: Props) {
  const totais = Object.fromEntries(
    metricas.map((m) => [m.chave, linhas.reduce((acc, l) => acc + (l.valores[m.chave]?.valor ?? 0), 0)]),
  )
  const totalBase = totais[metricaBase] || 1

  // A métrica base mostra a participação de cada porte (sem casas decimais)
  const pctLinha = (linha: LinhaPorte, chave: string) =>
    chave === metricaBase
      ? percentual(((linha.valores[chave]?.valor ?? 0) / totalBase) * 100, 0)
      : percentual(linha.valores[chave]?.pct ?? 0)

  const pctTotal = (chave: string) =>
    percentual((totais[chave] / totalBase) * 100, chave === metricaBase ? 0 : 2)

  return (
    <div className="porte-tabela-wrapper">
      <table className="porte-tabela">
        <thead>
          <tr>
            <th rowSpan={2} className="col-marca">
              {marca}
            </th>
            {metricas.map((m) => (
              <th key={m.chave} colSpan={2} className="th-metrica" style={{ background: `var(${m.cor})` }}>
                {m.titulo}
              </th>
            ))}
          </tr>
          <tr>
            {metricas.map((m) => [
              <th key={`${m.chave}-rs`} className="th-sub">R$</th>,
              <th key={`${m.chave}-pct`} className="th-sub">%</th>,
            ])}
          </tr>
        </thead>

        <tbody>
          <tr className="linha-grupo">
            <td className="col-porte">PORTE DE CLIENTES</td>
            <td colSpan={metricas.length * 2} />
          </tr>
          {linhas.map((linha) => (
            <tr key={linha.porte}>
              <td className="col-porte">{linha.porte}</td>
              {metricas.map((m) => [
                <td key={`${m.chave}-rs`} className="num">{moeda(linha.valores[m.chave]?.valor ?? 0)}</td>,
                <td key={`${m.chave}-pct`} className="num pct">{pctLinha(linha, m.chave)}</td>,
              ])}
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td className="col-porte">Total Geral</td>
            {metricas.map((m) => [
              <td key={`${m.chave}-rs`} className="num" style={{ background: `var(${m.cor})` }}>
                {moeda(totais[m.chave])}
              </td>,
              <td key={`${m.chave}-pct`} className="num pct" style={{ background: `var(${m.cor})` }}>
                {pctTotal(m.chave)}
              </td>,
            ])}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

export default BonificacaoPorteTabela
