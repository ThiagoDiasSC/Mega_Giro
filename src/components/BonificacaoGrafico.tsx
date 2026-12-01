import { useEffect, useRef, useState } from 'react'
import type { LinhaPorte, Metrica } from './BonificacaoPorteTabela'
import './BonificacaoGrafico.css'

// Cor de preenchimento e cor do texto que vai dentro dela (variáveis do src/index.css)
export interface CorPorte {
  cor: string
  texto: string
}

interface Props {
  metricas: Metrica[]
  linhas: LinhaPorte[]
  // Ordem dos portes no gráfico (do menor para o maior nível)
  ordemPortes: string[]
  coresPorte: Record<string, CorPorte>
}

const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const pct = (v: number) =>
  `${v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`

// Largura mínima (px) para o percentual caber dentro do bloco com folga
const LARGURA_MIN_ROTULO = 46

interface Destaque {
  metrica: string
  porte: string
}

// Largura atual da área das barras, para decidir quais rótulos cabem
function useLargura<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [largura, setLargura] = useState(0)

  useEffect(() => {
    if (!ref.current) return
    const obs = new ResizeObserver(([entrada]) => setLargura(entrada.contentRect.width))
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return [ref, largura] as const
}

// Barras segmentadas 100%: uma por métrica, dividida pela participação de cada porte
function BonificacaoGrafico({ metricas, linhas, ordemPortes, coresPorte }: Props) {
  const [destaque, setDestaque] = useState<Destaque | null>(null)
  const [refBarras, largura] = useLargura<HTMLDivElement>()

  const portes = ordemPortes
    .map((nome) => linhas.find((l) => l.porte === nome))
    .filter((l): l is LinhaPorte => Boolean(l))

  return (
    <figure className="grafico" aria-label="Participação de cada porte de cliente por métrica">
      <header className="grafico-topo">
        <div>
          <h2>Participação por porte de cliente</h2>
          <p>Cada barra soma 100% da métrica. Passe o mouse para ver o valor em R$.</p>
        </div>

        <ul className="grafico-legenda">
          {portes.map((l) => (
            <li key={l.porte}>
              <i style={{ background: `var(${coresPorte[l.porte].cor})` }} />
              {l.porte}
            </li>
          ))}
        </ul>
      </header>

      <div className="grafico-linhas">
        {metricas.map((metrica, indice) => {
          const total = portes.reduce((acc, l) => acc + (l.valores[metrica.chave]?.valor ?? 0), 0)
          let acumulado = 0

          return (
            <div key={metrica.chave} className="grafico-linha">
              <span className="grafico-metrica">{metrica.titulo}</span>

              <div className="grafico-barra" ref={indice === 0 ? refBarras : undefined}>
                {total > 0 &&
                  portes.map((linha) => {
                    const valor = linha.valores[metrica.chave]?.valor ?? 0
                    if (valor <= 0) return null

                    const share = (valor / total) * 100
                    const inicio = acumulado
                    acumulado += share
                    const cabeRotulo = (share / 100) * largura >= LARGURA_MIN_ROTULO
                    const ativo = destaque?.metrica === metrica.chave && destaque.porte === linha.porte
                    const cores = coresPorte[linha.porte]

                    return (
                      <div
                        key={linha.porte}
                        className={`grafico-bloco${ativo ? ' ativo' : ''}${destaque && !ativo ? ' esmaecido' : ''}`}
                        style={{
                          flexGrow: share,
                          background: `var(${cores.cor})`,
                          color: `var(${cores.texto})`,
                        }}
                        tabIndex={0}
                        aria-label={`${metrica.titulo}, ${linha.porte}: ${moeda(valor)}, ${pct(share)}`}
                        onMouseEnter={() => setDestaque({ metrica: metrica.chave, porte: linha.porte })}
                        onMouseLeave={() => setDestaque(null)}
                        onFocus={() => setDestaque({ metrica: metrica.chave, porte: linha.porte })}
                        onBlur={() => setDestaque(null)}
                      >
                        {cabeRotulo && pct(share)}

                        {ativo && (
                          <div
                            className="grafico-tooltip"
                            data-lado={inicio + share / 2 > 80 ? 'direita' : 'esquerda'}
                            role="tooltip"
                          >
                            <span className="grafico-tooltip-titulo">
                              <i style={{ background: `var(${cores.cor})` }} />
                              {linha.porte}
                            </span>
                            <strong>{moeda(valor)}</strong>
                            <span>{pct(share)} de {metrica.titulo}</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
              </div>

              <span className="grafico-total">{moeda(total)}</span>
            </div>
          )
        })}
      </div>
    </figure>
  )
}

export default BonificacaoGrafico
