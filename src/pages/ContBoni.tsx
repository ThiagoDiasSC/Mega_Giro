import { useMemo, useState } from 'react'
import Sidebar from '../components/Sidebar'
import './home.css'
import './ContBoni.css'

interface AcaoLinha {
  revenda: string
  valores: Record<string, number>
  isTotal?: boolean
  isMuted?: boolean
}

interface MetricaPct {
  valor: number
  pct: number
}

interface LinhaIndicadores {
  nome: string
  rob: MetricaPct
  mbvSem: MetricaPct
  bonifRevenda: MetricaPct
  bonifTrade: MetricaPct
  bonifFabrica: MetricaPct
  mbvCom: MetricaPct
  margemProjetada: MetricaPct
  isTotal?: boolean
}

const ACOES_COLUNAS = [
  { key: 'HNK_330_ULT', label: 'HNK 330 ULT' },
  { key: 'HNK_330', label: 'HNK 330' },
  { key: 'BL_ADEGA', label: 'BL ADEGA' },
  { key: 'HNK_269', label: 'HNK 269' },
  { key: 'HNK_15X1', label: 'HNK 15X1' },
  { key: 'AMSTEL_1L_12X1', label: 'AMSTEL 1L 12X1' },
  { key: 'HNK_25X1', label: 'HNK 25X1' },
  { key: 'COMBOS', label: 'COMBOS' },
  { key: 'AMSTEL_24X1', label: 'AMSTEL 24X1' },
  { key: 'AMSTEL_600_12X1', label: 'AMSTEL 600 12X1' },
  { key: 'AMSTEL_473', label: 'AMSTEL 473' },
  { key: 'AMSTEL_600_20X1', label: 'AMSTEL 600 20X1' },
  { key: 'HNK_24X1', label: 'HNK 24X1' },
  { key: 'HNK_10X1', label: 'HNK 10X1' },
  { key: 'HNK_6X1', label: 'HNK 6X1' },
  { key: 'HNK_6X1_LN', label: 'HNK 6X1 LN' },
  { key: 'AMS_1L_10X1', label: 'AMS 1L 10X1' },
  { key: 'VER', label: 'VER' },
  { key: 'HNK_473', label: 'HNK 473' },
]

const ACOES_DADOS: Omit<AcaoLinha, 'isTotal' | 'isMuted'>[] = [
  {
    revenda: 'MATRIZ',
    valores: {
      HNK_330_ULT: 55.38,
      HNK_330: 404.01,
      BL_ADEGA: 621.34,
      HNK_269: 0,
      HNK_15X1: 10505.28,
      AMSTEL_1L_12X1: 0,
      HNK_25X1: 5930.4,
      COMBOS: 11145,
      AMSTEL_24X1: 474.3,
      AMSTEL_600_12X1: 3124.8,
      AMSTEL_473: 468.16,
      AMSTEL_600_20X1: 1450.8,
      HNK_24X1: 465.96,
      HNK_10X1: 1186.08,
      HNK_6X1: 2880.48,
      HNK_6X1_LN: 248.16,
      AMS_1L_10X1: 0,
      VER: 0,
      HNK_473: 27729.19,
    },
  },
  {
    revenda: 'JOAO MONLEVADE',
    valores: {
      HNK_330_ULT: 18.46,
      HNK_330: 3347.85,
      BL_ADEGA: 0,
      HNK_269: 0,
      HNK_15X1: 6099.84,
      AMSTEL_1L_12X1: 0,
      HNK_25X1: 677.76,
      COMBOS: 7170,
      AMSTEL_24X1: 418.5,
      AMSTEL_600_12X1: 1339.2,
      AMSTEL_473: 2745.79,
      AMSTEL_600_20X1: 390.6,
      HNK_24X1: 480.08,
      HNK_10X1: 677.76,
      HNK_6X1: 2033.28,
      HNK_6X1_LN: 0,
      AMS_1L_10X1: 0,
      VER: 0,
      HNK_473: 15669.97,
    },
  },
  {
    revenda: 'MANHUACU',
    valores: {
      HNK_330_ULT: 52.31,
      HNK_330: 5485.73,
      BL_ADEGA: 0,
      HNK_269: 0,
      HNK_15X1: 2880.48,
      AMSTEL_1L_12X1: 17.22,
      HNK_25X1: 5083.2,
      COMBOS: 6935,
      AMSTEL_24X1: 283.65,
      AMSTEL_600_12X1: 837,
      AMSTEL_473: 3347.24,
      AMSTEL_600_20X1: 279,
      HNK_24X1: 169.44,
      HNK_10X1: 169.44,
      HNK_6X1: 1863.84,
      HNK_6X1_LN: 0,
      AMS_1L_10X1: 0,
      VER: 0,
      HNK_473: 29758.69,
    },
  },
  {
    revenda: 'GOV VALADARES',
    valores: {
      HNK_330_ULT: 5.34,
      HNK_330: 4009.86,
      BL_ADEGA: 0,
      HNK_269: 0,
      HNK_15X1: 8133.12,
      AMSTEL_1L_12X1: 11.48,
      HNK_25X1: 5252.64,
      COMBOS: 5940,
      AMSTEL_24X1: 437.1,
      AMSTEL_600_12X1: 1729.8,
      AMSTEL_473: 944.96,
      AMSTEL_600_20X1: 837,
      HNK_24X1: 211.8,
      HNK_10X1: 677.76,
      HNK_6X1: 3388.8,
      HNK_6X1_LN: 372.24,
      AMS_1L_10X1: 0,
      VER: 56.48,
      HNK_473: 30572.19,
    },
  },
  {
    revenda: 'TEOFILO OTONI',
    valores: {
      HNK_330_ULT: 0,
      HNK_330: 1562.07,
      BL_ADEGA: 0,
      HNK_269: 0,
      HNK_15X1: 10928.88,
      AMSTEL_1L_12X1: 5.74,
      HNK_25X1: 6692.88,
      COMBOS: 8035,
      AMSTEL_24X1: 678.9,
      AMSTEL_600_12X1: 1450.8,
      AMSTEL_473: 10.83,
      AMSTEL_600_20X1: 334.8,
      HNK_24X1: 176.5,
      HNK_10X1: 508.32,
      HNK_6X1: 5252.64,
      HNK_6X1_LN: 496.32,
      AMS_1L_10X1: 0,
      VER: 417.93,
      HNK_473: 35095.31,
    },
  },
  {
    revenda: 'ITAOBIM',
    valores: {
      HNK_330_ULT: 18.46,
      HNK_330: 3619.57,
      BL_ADEGA: 0,
      HNK_269: 0,
      HNK_15X1: 7201.2,
      AMSTEL_1L_12X1: 5.74,
      HNK_25X1: 12538.56,
      COMBOS: 7295,
      AMSTEL_24X1: 395.25,
      AMSTEL_600_12X1: 558,
      AMSTEL_473: 1101.76,
      AMSTEL_600_20X1: 2622.6,
      HNK_24X1: 105.9,
      HNK_10X1: 169.44,
      HNK_6X1: 2541.6,
      HNK_6X1_LN: 372.24,
      AMS_1L_10X1: 34.44,
      VER: 0,
      HNK_473: 8971.75,
    },
  },
]

const GERENCIAS_FILTRO = [
  '-',
  'GERENCIA',
  'GOV VALADARES',
  'ITAOBIM',
  'JOAO MONLEVADE',
  'MANHUACU',
  'MATRIZ',
  'TEOFILO OTONI',
  '1214,784',
  '1937,088',
  '2095,776',
]

const PORTES_FILTRO = [
  'BRONZE',
  'DIAMANTE',
  'OURO',
  'PORTE',
  'PRATA',
  'SEM PORTE',
  'TOP 50',
  '0',
  '(vazio)',
]

const DADOS_PORTE_BASE: LinhaIndicadores[] = [
  {
    nome: 'BRONZE',
    rob: { valor: 1144509.2, pct: 9 },
    mbvSem: { valor: 150609.57, pct: 13.2 },
    bonifRevenda: { valor: 17744.5, pct: 1.55 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 33128.63, pct: 2.89 },
    mbvCom: { valor: 177793.36, pct: 15.5 },
    margemProjetada: { valor: 175112.97, pct: 15.67 },
  },
  {
    nome: 'DIAMANTE',
    rob: { valor: 3375321.7, pct: 28 },
    mbvSem: { valor: 416064.52, pct: 12.3 },
    bonifRevenda: { valor: 60072.21, pct: 1.78 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 117596.94, pct: 3.48 },
    mbvCom: { valor: 531809.38, pct: 15.8 },
    margemProjetada: { valor: 546157.12, pct: 16.42 },
  },
  {
    nome: 'OURO',
    rob: { valor: 2004756.82, pct: 17 },
    mbvSem: { valor: 286357.74, pct: 14.3 },
    bonifRevenda: { valor: 32093.27, pct: 1.6 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 60733.97, pct: 3.03 },
    mbvCom: { valor: 335505.33, pct: 16.7 },
    margemProjetada: { valor: 329584.74, pct: 16.86 },
  },
  {
    nome: 'PRATA',
    rob: { valor: 1972909.22, pct: 16 },
    mbvSem: { valor: 235241.56, pct: 11.9 },
    bonifRevenda: { valor: 30973.71, pct: 1.57 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 71665.97, pct: 3.63 },
    mbvCom: { valor: 291482.99, pct: 14.8 },
    margemProjetada: { valor: 320793.63, pct: 16.41 },
  },
  {
    nome: 'SEM PORTE',
    rob: { valor: 3608579.32, pct: 30 },
    mbvSem: { valor: 510153.17, pct: 14.1 },
    bonifRevenda: { valor: 59849.09, pct: 1.66 },
    bonifTrade: { valor: 457.33, pct: 0.01 },
    bonifFabrica: { valor: 132300.37, pct: 3.67 },
    mbvCom: { valor: 608535.17, pct: 16.9 },
    margemProjetada: { valor: 586560.86, pct: 16.81 },
  },
]

const TOTAL_PORTE_BASE: LinhaIndicadores = {
  nome: 'Total Geral',
  rob: { valor: 12106076.26, pct: 100 },
  mbvSem: { valor: 1598426.57, pct: 13.2 },
  bonifRevenda: { valor: 200732.77, pct: 1.66 },
  bonifTrade: { valor: 457.33, pct: 0 },
  bonifFabrica: { valor: 415425.88, pct: 3.43 },
  mbvCom: { valor: 1945126.24, pct: 16.07 },
  margemProjetada: { valor: 1958209.33, pct: 16.18 },
  isTotal: true,
}

const DADOS_REVENDA_BASE: LinhaIndicadores[] = [
  {
    nome: 'MATRIZ',
    rob: { valor: 2661134.49, pct: 21.98 },
    mbvSem: { valor: 373467.27, pct: 14.03 },
    bonifRevenda: { valor: 40452.73, pct: 1.52 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 83527.54, pct: 3.14 },
    mbvCom: { valor: 440156.61, pct: 16.54 },
    margemProjetada: { valor: 419838.44, pct: 15.78 },
  },
  {
    nome: 'JOAO MONLEVADE',
    rob: { valor: 1269895.96, pct: 10.49 },
    mbvSem: { valor: 156203.58, pct: 12.3 },
    bonifRevenda: { valor: 8878.62, pct: 0.7 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 66567.85, pct: 5.24 },
    mbvCom: { valor: 197272.67, pct: 15.53 },
    margemProjetada: { valor: 200566.74, pct: 15.79 },
  },
  {
    nome: 'MANHUACU',
    rob: { valor: 1676932.49, pct: 13.85 },
    mbvSem: { valor: 171382.59, pct: 10.22 },
    bonifRevenda: { valor: 18750.1, pct: 1.12 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 79272.88, pct: 4.73 },
    mbvCom: { valor: 228544.82, pct: 13.63 },
    margemProjetada: { valor: 256718.9, pct: 15.31 },
  },
  {
    nome: 'GOV VALADARES',
    rob: { valor: 2394842.58, pct: 19.78 },
    mbvSem: { valor: 326222.46, pct: 13.62 },
    bonifRevenda: { valor: 56714.92, pct: 2.37 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 76153.89, pct: 3.18 },
    mbvCom: { valor: 388803.03, pct: 16.24 },
    margemProjetada: { valor: 384429.76, pct: 16.05 },
  },
  {
    nome: 'TEOFILO OTONI',
    rob: { valor: 2263463.31, pct: 18.7 },
    mbvSem: { valor: 309510.31, pct: 13.67 },
    bonifRevenda: { valor: 48081.86, pct: 2.12 },
    bonifTrade: { valor: 457.33, pct: 0.02 },
    bonifFabrica: { valor: 63902.74, pct: 2.82 },
    mbvCom: { valor: 381157.23, pct: 16.84 },
    margemProjetada: { valor: 377827.78, pct: 16.69 },
  },
  {
    nome: 'ITAOBIM',
    rob: { valor: 1840118.91, pct: 15.2 },
    mbvSem: { valor: 261698, pct: 14.22 },
    bonifRevenda: { valor: 27854.53, pct: 1.51 },
    bonifTrade: { valor: 0, pct: 0 },
    bonifFabrica: { valor: 46000.98, pct: 2.5 },
    mbvCom: { valor: 309249.51, pct: 16.81 },
    margemProjetada: { valor: 318863.25, pct: 17.33 },
  },
]

const TOTAL_REVENDA_BASE: LinhaIndicadores = {
  nome: 'Total Geral',
  rob: { valor: 12106387.74, pct: 100 },
  mbvSem: { valor: 1598484.2, pct: 13.2 },
  bonifRevenda: { valor: 200732.77, pct: 1.66 },
  bonifTrade: { valor: 457.33, pct: 0 },
  bonifFabrica: { valor: 415425.88, pct: 3.43 },
  mbvCom: { valor: 1945183.87, pct: 16.07 },
  margemProjetada: { valor: 1958244.86, pct: 16.18 },
  isTotal: true,
}

const CORES_PORTE: Record<string, string> = {
  BRONZE: '#9b7653',
  DIAMANTE: '#0b6e14',
  OURO: '#e6c300',
  PRATA: '#a6a8ab',
  'SEM PORTE': '#c40000',
}

const CORES_REVENDA: Record<string, string> = {
  MATRIZ: '#9b7653',
  'JOAO MONLEVADE': '#0b6e14',
  MANHUACU: '#00a2e8',
  'GOV VALADARES': '#6a3d9a',
  'TEOFILO OTONI': '#c40000',
  ITAOBIM: '#e6c300',
}

const CATEGORIAS_GRAFICO: {
  key: keyof Pick<
    LinhaIndicadores,
    'rob' | 'mbvSem' | 'bonifRevenda' | 'bonifTrade' | 'bonifFabrica' | 'mbvCom'
  >
  label: string
}[] = [
  { key: 'rob', label: 'ROB' },
  { key: 'mbvSem', label: 'MBV | S/R$' },
  { key: 'bonifRevenda', label: 'BONIF. REVENDA' },
  { key: 'bonifTrade', label: 'BONIF. TRADE' },
  { key: 'bonifFabrica', label: 'BONIF. FÁBRICA' },
  { key: 'mbvCom', label: 'MBV | C/R$' },
]

function formatMoeda(valor: number, mostrarZeroComoTraco = false): string {
  if (mostrarZeroComoTraco && Math.abs(valor) < 0.005) return '-'
  return valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function formatMoedaCurta(valor: number): string {
  if (Math.abs(valor) < 0.005) return 'R$ 0,00'
  return `R$ ${valor.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function formatPct(pct: number, inteiroSeExato = false): string {
  if (inteiroSeExato && Number.isInteger(pct)) return `${pct}%`
  return `${pct.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`
}

interface GraficoEmpilhadoProps {
  linhas: LinhaIndicadores[]
  cores: Record<string, string>
  modo: 'porte' | 'revenda'
}

function GraficoEmpilhado100({ linhas, cores, modo }: GraficoEmpilhadoProps) {
  const larguraSvg = 1040
  const alturaSvg = 390
  const margemEsq = 54
  const margemDir = 24
  const margemTopo = 18
  const margemBase = 48
  const areaLargura = larguraSvg - margemEsq - margemDir
  const areaAltura = alturaSvg - margemTopo - margemBase
  const espacoColuna = areaLargura / CATEGORIAS_GRAFICO.length
  const larguraBarra = Math.min(126, espacoColuna * 0.62)

  return (
    <div className="contboni-chart-box">
      <div className="contboni-chart-canvas">
        <svg
          viewBox={`0 0 ${larguraSvg} ${alturaSvg}`}
          className="contboni-chart-svg"
          role="img"
          aria-label={
            modo === 'porte'
              ? 'Gráfico empilhado de indicadores por porte de cliente'
              : 'Gráfico empilhado de indicadores por revenda'
          }
        >
          <defs>
            <radialGradient id={`bgGrad-${modo}`} cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#8d8f92" />
              <stop offset="100%" stopColor="#58595b" />
            </radialGradient>
          </defs>

          <rect
            x={0}
            y={0}
            width={larguraSvg}
            height={alturaSvg}
            fill={`url(#bgGrad-${modo})`}
          />

          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((tick) => {
            const y = margemTopo + areaAltura - (tick / 100) * areaAltura
            return (
              <g key={tick}>
                <line
                  x1={margemEsq}
                  y1={y}
                  x2={larguraSvg - margemDir}
                  y2={y}
                  stroke={tick === 0 ? '#d9d9d9' : 'rgba(255,255,255,0.14)'}
                  strokeWidth={tick === 0 ? 1.5 : 1}
                />
                <text
                  x={margemEsq - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#f2f2f2"
                  fontSize="11"
                  fontWeight="600"
                >
                  {tick}%
                </text>
              </g>
            )
          })}

          {CATEGORIAS_GRAFICO.map((cat, idxCol) => {
            const totalColuna = linhas.reduce(
              (acc, item) => acc + Math.max(0, item[cat.key].valor),
              0
            )
            const centroX = margemEsq + espacoColuna * idxCol + espacoColuna / 2
            const xBarra = centroX - larguraBarra / 2

            let acumuladoPct = 0

            return (
              <g key={cat.key}>
                {totalColuna > 0 &&
                  linhas.map((item) => {
                    const val = Math.max(0, item[cat.key].valor)
                    const pct = (val / totalColuna) * 100
                    if (pct <= 0) return null

                    const yTop =
                      margemTopo +
                      areaAltura -
                      ((acumuladoPct + pct) / 100) * areaAltura
                    const hSeg = (pct / 100) * areaAltura
                    acumuladoPct += pct

                    const cor = cores[item.nome] ?? '#64748b'
                    const mostrarRotulo = hSeg >= 16

                    return (
                      <g key={`${cat.key}-${item.nome}`}>
                        <rect
                          x={xBarra}
                          y={yTop}
                          width={larguraBarra}
                          height={hSeg}
                          fill={cor}
                          stroke="#2b2d30"
                          strokeWidth="1.2"
                        >
                          <title>
                            {`${item.nome} — ${cat.label}: ${formatMoedaCurta(
                              val
                            )} (${pct.toFixed(1).replace('.', ',')}%)`}
                          </title>
                        </rect>
                        {mostrarRotulo && (
                          <text
                            x={centroX}
                            y={yTop + hSeg / 2 + 4}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="10.5"
                            fontWeight="700"
                            style={{
                              textShadow: '0 1px 2px rgba(0,0,0,0.75)',
                              pointerEvents: 'none',
                            }}
                          >
                            {formatMoedaCurta(val)}
                          </text>
                        )}
                      </g>
                    )
                  })}

                <text
                  x={centroX}
                  y={margemTopo + areaAltura + 22}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11.5"
                  fontWeight="700"
                >
                  {cat.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="contboni-chart-legend">
        {linhas.map((item) => (
          <div key={item.nome} className="contboni-legend-item">
            <span
              className="contboni-legend-swatch"
              style={{ backgroundColor: cores[item.nome] ?? '#64748b' }}
            />
            <span>{item.nome}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ContBoni() {
  const [gerenciaSelecionada, setGerenciaSelecionada] = useState<string | null>(
    null
  )
  const [porteSelecionado, setPorteSelecionado] = useState<string | null>(null)

  const linhasAcoes: AcaoLinha[] = useMemo(() => {
    const baseComTotal: AcaoLinha[] = ACOES_DADOS.map((item): AcaoLinha => {
      const somaRevenda = ACOES_COLUNAS.reduce(
        (acc, col) => acc + (item.valores[col.key] ?? 0),
        0
      )
      return {
        ...item,
        valores: {
          ...item.valores,
          TOTAL: somaRevenda,
        },
      }
    })

    const totaisColunas: Record<string, number> = {}
    for (const col of ACOES_COLUNAS) {
      totaisColunas[col.key] = baseComTotal.reduce(
        (acc, linha) => acc + (linha.valores[col.key] ?? 0),
        0
      )
    }
    totaisColunas.TOTAL = baseComTotal.reduce(
      (acc, linha) => acc + (linha.valores.TOTAL ?? 0),
      0
    )

    const zerosColunas: Record<string, number> = {}
    for (const col of ACOES_COLUNAS) zerosColunas[col.key] = 0
    zerosColunas.TOTAL = 0

    return [
      ...baseComTotal,
      {
        revenda: 'BALCAO INATIVOS',
        valores: zerosColunas,
        isMuted: true,
      },
      {
        revenda: 'Total Geral',
        valores: totaisColunas,
        isTotal: true,
      },
    ]
  }, [])

  const dadosPorteFiltrados = useMemo(() => {
    if (
      !gerenciaSelecionada ||
      gerenciaSelecionada === '-' ||
      gerenciaSelecionada === 'GERENCIA'
    ) {
      return { linhas: DADOS_PORTE_BASE, total: TOTAL_PORTE_BASE }
    }

    const revendaRef = DADOS_REVENDA_BASE.find(
      (r) => r.nome === gerenciaSelecionada
    )
    const fator = revendaRef
      ? revendaRef.rob.valor / TOTAL_REVENDA_BASE.rob.valor
      : 0.25

    const escalar = (m: MetricaPct, novoPct: number): MetricaPct => ({
      valor: Number((m.valor * fator).toFixed(2)),
      pct: novoPct,
    })

    const linhas = DADOS_PORTE_BASE.map((l) => ({
      ...l,
      rob: escalar(l.rob, l.rob.pct),
      mbvSem: escalar(l.mbvSem, l.mbvSem.pct),
      bonifRevenda: escalar(l.bonifRevenda, l.bonifRevenda.pct),
      bonifTrade: escalar(l.bonifTrade, l.bonifTrade.pct),
      bonifFabrica: escalar(l.bonifFabrica, l.bonifFabrica.pct),
      mbvCom: escalar(l.mbvCom, l.mbvCom.pct),
      margemProjetada: escalar(l.margemProjetada, l.margemProjetada.pct),
    }))

    const somaRob = linhas.reduce((acc, l) => acc + l.rob.valor, 0)
    const somaMbvSem = linhas.reduce((acc, l) => acc + l.mbvSem.valor, 0)
    const somaBonifRev = linhas.reduce(
      (acc, l) => acc + l.bonifRevenda.valor,
      0
    )
    const somaBonifTrade = linhas.reduce(
      (acc, l) => acc + l.bonifTrade.valor,
      0
    )
    const somaBonifFab = linhas.reduce(
      (acc, l) => acc + l.bonifFabrica.valor,
      0
    )
    const somaMbvCom = linhas.reduce((acc, l) => acc + l.mbvCom.valor, 0)
    const somaMargem = linhas.reduce(
      (acc, l) => acc + l.margemProjetada.valor,
      0
    )

    const total: LinhaIndicadores = {
      nome: 'Total Geral',
      rob: { valor: somaRob, pct: 100 },
      mbvSem: {
        valor: somaMbvSem,
        pct: somaRob > 0 ? Number(((somaMbvSem / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifRevenda: {
        valor: somaBonifRev,
        pct: somaRob > 0 ? Number(((somaBonifRev / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifTrade: {
        valor: somaBonifTrade,
        pct:
          somaRob > 0 ? Number(((somaBonifTrade / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifFabrica: {
        valor: somaBonifFab,
        pct: somaRob > 0 ? Number(((somaBonifFab / somaRob) * 100).toFixed(2)) : 0,
      },
      mbvCom: {
        valor: somaMbvCom,
        pct: somaRob > 0 ? Number(((somaMbvCom / somaRob) * 100).toFixed(2)) : 0,
      },
      margemProjetada: {
        valor: somaMargem,
        pct: somaRob > 0 ? Number(((somaMargem / somaRob) * 100).toFixed(2)) : 0,
      },
      isTotal: true,
    }

    return { linhas, total }
  }, [gerenciaSelecionada])

  const dadosRevendaFiltrados = useMemo(() => {
    if (!porteSelecionado || porteSelecionado === 'PORTE') {
      return { linhas: DADOS_REVENDA_BASE, total: TOTAL_REVENDA_BASE }
    }

    const porteRef = DADOS_PORTE_BASE.find((p) => p.nome === porteSelecionado)
    const fator = porteRef
      ? porteRef.rob.valor / TOTAL_PORTE_BASE.rob.valor
      : 0.2

    const linhas = DADOS_REVENDA_BASE.map((l) => {
      const robVal = Number((l.rob.valor * fator).toFixed(2))
      const mbvSemVal = Number((l.mbvSem.valor * fator).toFixed(2))
      const bonifRevVal = Number((l.bonifRevenda.valor * fator).toFixed(2))
      const bonifTradeVal = Number((l.bonifTrade.valor * fator).toFixed(2))
      const bonifFabVal = Number((l.bonifFabrica.valor * fator).toFixed(2))
      const mbvComVal = Number((l.mbvCom.valor * fator).toFixed(2))
      const margemVal = Number((l.margemProjetada.valor * fator).toFixed(2))

      return {
        ...l,
        rob: { valor: robVal, pct: l.rob.pct },
        mbvSem: {
          valor: mbvSemVal,
          pct: robVal > 0 ? Number(((mbvSemVal / robVal) * 100).toFixed(2)) : 0,
        },
        bonifRevenda: {
          valor: bonifRevVal,
          pct:
            robVal > 0 ? Number(((bonifRevVal / robVal) * 100).toFixed(2)) : 0,
        },
        bonifTrade: {
          valor: bonifTradeVal,
          pct:
            robVal > 0
              ? Number(((bonifTradeVal / robVal) * 100).toFixed(2))
              : 0,
        },
        bonifFabrica: {
          valor: bonifFabVal,
          pct:
            robVal > 0 ? Number(((bonifFabVal / robVal) * 100).toFixed(2)) : 0,
        },
        mbvCom: {
          valor: mbvComVal,
          pct: robVal > 0 ? Number(((mbvComVal / robVal) * 100).toFixed(2)) : 0,
        },
        margemProjetada: {
          valor: margemVal,
          pct: robVal > 0 ? Number(((margemVal / robVal) * 100).toFixed(2)) : 0,
        },
      }
    })

    const somaRob = linhas.reduce((acc, l) => acc + l.rob.valor, 0)
    const somaMbvSem = linhas.reduce((acc, l) => acc + l.mbvSem.valor, 0)
    const somaBonifRev = linhas.reduce(
      (acc, l) => acc + l.bonifRevenda.valor,
      0
    )
    const somaBonifTrade = linhas.reduce(
      (acc, l) => acc + l.bonifTrade.valor,
      0
    )
    const somaBonifFab = linhas.reduce(
      (acc, l) => acc + l.bonifFabrica.valor,
      0
    )
    const somaMbvCom = linhas.reduce((acc, l) => acc + l.mbvCom.valor, 0)
    const somaMargem = linhas.reduce(
      (acc, l) => acc + l.margemProjetada.valor,
      0
    )

    const total: LinhaIndicadores = {
      nome: 'Total Geral',
      rob: { valor: somaRob, pct: 100 },
      mbvSem: {
        valor: somaMbvSem,
        pct: somaRob > 0 ? Number(((somaMbvSem / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifRevenda: {
        valor: somaBonifRev,
        pct: somaRob > 0 ? Number(((somaBonifRev / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifTrade: {
        valor: somaBonifTrade,
        pct:
          somaRob > 0 ? Number(((somaBonifTrade / somaRob) * 100).toFixed(2)) : 0,
      },
      bonifFabrica: {
        valor: somaBonifFab,
        pct: somaRob > 0 ? Number(((somaBonifFab / somaRob) * 100).toFixed(2)) : 0,
      },
      mbvCom: {
        valor: somaMbvCom,
        pct: somaRob > 0 ? Number(((somaMbvCom / somaRob) * 100).toFixed(2)) : 0,
      },
      margemProjetada: {
        valor: somaMargem,
        pct: somaRob > 0 ? Number(((somaMargem / somaRob) * 100).toFixed(2)) : 0,
      },
      isTotal: true,
    }

    return { linhas, total }
  }, [porteSelecionado])

  const renderTabelaIndicadores = (
    tituloPrimeiraColuna: string,
    linhas: LinhaIndicadores[],
    total: LinhaIndicadores,
    pctInteiroNoRob = false
  ) => (
    <div className="contboni-table-scroll">
      <table className="contboni-kpi-table">
        <thead>
          <tr>
            <th className="kpi-brand-cell" rowSpan={2}>
              HEINEKEN
            </th>
            <th className="kpi-hdr-rob" colSpan={2}>
              ROB
            </th>
            <th className="kpi-hdr-mbv-sem" colSpan={2}>
              MBV | S/R$
            </th>
            <th className="kpi-hdr-bonif-rev" colSpan={2}>
              BONIF. REVENDA
            </th>
            <th className="kpi-hdr-bonif-trade" colSpan={2}>
              BONIF. TRADE
            </th>
            <th className="kpi-hdr-bonif-fab" colSpan={2}>
              BONIF. FÁBRICA
            </th>
            <th className="kpi-hdr-mbv-com" colSpan={2}>
              MBV | C/R$
            </th>
            <th className="kpi-hdr-margem" colSpan={2}>
              MARGEM PROJETADA
            </th>
          </tr>
          <tr className="kpi-subhdr-row">
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
            <th>R$</th>
            <th>%</th>
          </tr>
          <tr className="kpi-dim-row">
            <th className="kpi-dim-label">{tituloPrimeiraColuna}</th>
            <th colSpan={14} />
          </tr>
        </thead>
        <tbody>
          {linhas.map((linha) => (
            <tr key={linha.nome} className="kpi-data-row">
              <td className="kpi-dim-cell">{linha.nome}</td>
              <td className="kpi-val-cell">R$ {formatMoeda(linha.rob.valor)}</td>
              <td className="kpi-pct-cell">
                {formatPct(linha.rob.pct, pctInteiroNoRob)}
              </td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.mbvSem.valor)}
              </td>
              <td className="kpi-pct-cell">{formatPct(linha.mbvSem.pct)}</td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.bonifRevenda.valor)}
              </td>
              <td className="kpi-pct-cell">
                {formatPct(linha.bonifRevenda.pct)}
              </td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.bonifTrade.valor)}
              </td>
              <td className="kpi-pct-cell">
                {formatPct(linha.bonifTrade.pct)}
              </td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.bonifFabrica.valor)}
              </td>
              <td className="kpi-pct-cell">
                {formatPct(linha.bonifFabrica.pct)}
              </td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.mbvCom.valor)}
              </td>
              <td className="kpi-pct-cell">{formatPct(linha.mbvCom.pct)}</td>
              <td className="kpi-val-cell">
                R$ {formatMoeda(linha.margemProjetada.valor)}
              </td>
              <td className="kpi-pct-cell">
                {formatPct(linha.margemProjetada.pct)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="kpi-total-row">
            <td className="kpi-total-label">{total.nome}</td>
            <td className="kpi-total-cell kpi-total-rob">
              R$ {formatMoeda(total.rob.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-rob">
              {formatPct(total.rob.pct, pctInteiroNoRob)}
            </td>
            <td className="kpi-total-cell kpi-total-mbv-sem">
              R$ {formatMoeda(total.mbvSem.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-mbv-sem">
              {formatPct(total.mbvSem.pct)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-rev">
              R$ {formatMoeda(total.bonifRevenda.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-rev">
              {formatPct(total.bonifRevenda.pct)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-trade">
              R$ {formatMoeda(total.bonifTrade.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-trade">
              {formatPct(total.bonifTrade.pct)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-fab">
              R$ {formatMoeda(total.bonifFabrica.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-bonif-fab">
              {formatPct(total.bonifFabrica.pct)}
            </td>
            <td className="kpi-total-cell kpi-total-mbv-com">
              R$ {formatMoeda(total.mbvCom.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-mbv-com">
              {formatPct(total.mbvCom.pct)}
            </td>
            <td className="kpi-total-cell kpi-total-margem">
              R$ {formatMoeda(total.margemProjetada.valor)}
            </td>
            <td className="kpi-total-cell kpi-total-margem">
              {formatPct(total.margemProjetada.pct)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )

  return (
    <div className="home-page contboni-page">
      {/* Cabeçalho verde idêntico ao da Home */}
      <header className="home-header">
        <svg
          className="home-header-logo"
          viewBox="0 0 400 180"
          xmlns="http://w3.org"
          role="img"
          aria-label="Mega Giro — Distribuidor Autorizado"
        >
          <g fill="currentColor">
            <text
              x="10"
              y="85"
              fontFamily="'Arial Black', Impact, sans-serif"
              fontWeight="900"
              fontSize="70"
              letterSpacing="-2"
            >
              MEGA
            </text>
            <text
              x="180"
              y="135"
              fontFamily="'Arial Black', Impact, sans-serif"
              fontWeight="900"
              fontSize="70"
              letterSpacing="-2"
            >
              GIRO
            </text>
            <text
              x="185"
              y="162"
              fontFamily="'Segoe UI', Arial, sans-serif"
              fontWeight="700"
              fontSize="19"
              letterSpacing="0.5"
            >
              Distribuidor Autorizado
            </text>
            <path
              d="M 330 60 C 310 30, 200 40, 100 100 C 60 124, 50 145, 65 152 C 75 157, 120 145, 170 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* TODO: trocar pelo nome do usuário logado */}
        <span className="home-header-user">Thiago Dias Oliveira</span>
      </header>

      <div className="home-body contboni-body">
        <Sidebar />

        <main className="home-content contboni-content">
          {/* 1. Resumo de Ações (Imagem 1) */}
          <section className="contboni-section" aria-label="Resumo de Ações">
            <div className="contboni-table-scroll">
              <table className="contboni-acoes-table">
                <thead>
                  <tr>
                    <th className="acoes-brand-cell sticky-col" rowSpan={2}>
                      HEINEKEN
                    </th>
                    {ACOES_COLUNAS.map((col) => (
                      <th key={`acao-${col.key}`} className="acoes-top-hdr">
                        AÇÃO
                      </th>
                    ))}
                    <th className="acoes-spacer-col" rowSpan={2 + linhasAcoes.length} />
                    <th className="acoes-total-top-hdr">AÇÃO</th>
                  </tr>
                  <tr>
                    {ACOES_COLUNAS.map((col) => (
                      <th key={`sub-${col.key}`} className="acoes-sub-hdr">
                        {col.label}
                      </th>
                    ))}
                    <th className="acoes-total-sub-hdr">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {linhasAcoes.map((linha) => {
                    const rowClass = linha.isTotal
                      ? 'acoes-total-row'
                      : linha.isMuted
                      ? 'acoes-muted-row'
                      : 'acoes-data-row'

                    const stickyClass = linha.isTotal
                      ? 'sticky-col acoes-total-revenda'
                      : linha.isMuted
                      ? 'sticky-col acoes-muted-revenda'
                      : 'sticky-col acoes-revenda-cell'

                    return (
                      <tr key={linha.revenda} className={rowClass}>
                        <td className={stickyClass}>{linha.revenda}</td>
                        {ACOES_COLUNAS.map((col) => {
                          const val = linha.valores[col.key] ?? 0
                          const vazio = Math.abs(val) < 0.005
                          return (
                            <td
                              key={`${linha.revenda}-${col.key}`}
                              className={
                                linha.isTotal
                                  ? 'acoes-total-cell'
                                  : vazio
                                  ? 'acoes-cell acoes-empty-cell'
                                  : 'acoes-cell'
                              }
                            >
                              <span className="acoes-prefix">R$</span>
                              <span className="acoes-number">
                                {formatMoeda(val, true)}
                              </span>
                            </td>
                          )
                        })}
                        <td
                          className={
                            linha.isTotal
                              ? 'acoes-total-grand-cell'
                              : 'acoes-total-col-cell'
                          }
                        >
                          <span className="acoes-prefix">R$</span>
                          <span className="acoes-number">
                            {formatMoeda(linha.valores.TOTAL ?? 0, true)}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Indicadores + Gráfico por Porte de Clientes (Imagem 2) */}
          <section
            className="contboni-section"
            aria-label="Indicadores e Gráfico por Porte de Clientes"
          >
            {renderTabelaIndicadores(
              'PORTE DE CLIENTES',
              dadosPorteFiltrados.linhas,
              dadosPorteFiltrados.total,
              true
            )}

            <div className="contboni-chart-layout">
              <GraficoEmpilhado100
                linhas={dadosPorteFiltrados.linhas}
                cores={CORES_PORTE}
                modo="porte"
              />

              <aside className="contboni-slicer" aria-label="Filtro GERENCIA">
                <div className="contboni-slicer-header">
                  <span>GERENCIA</span>
                  <div className="contboni-slicer-actions">
                    <button
                      type="button"
                      className="contboni-slicer-btn"
                      onClick={() => setGerenciaSelecionada(null)}
                      title="Limpar filtro"
                    >
                      ⑂
                    </button>
                  </div>
                </div>
                <div className="contboni-slicer-list">
                  {GERENCIAS_FILTRO.map((item) => {
                    const ativo = gerenciaSelecionada === item
                    return (
                      <button
                        key={item}
                        type="button"
                        className={`contboni-slicer-item ${
                          ativo ? 'is-active' : ''
                        }`}
                        onClick={() =>
                          setGerenciaSelecionada((prev) =>
                            prev === item ? null : item
                          )
                        }
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </aside>
            </div>
          </section>

          {/* 3. Indicadores + Gráfico por Revenda (Imagem 3) */}
          <section
            className="contboni-section"
            aria-label="Indicadores e Gráfico por Revenda"
          >
            {renderTabelaIndicadores(
              'REVENDA',
              dadosRevendaFiltrados.linhas,
              dadosRevendaFiltrados.total,
              false
            )}

            <div className="contboni-chart-layout">
              <GraficoEmpilhado100
                linhas={dadosRevendaFiltrados.linhas}
                cores={CORES_REVENDA}
                modo="revenda"
              />

              <aside className="contboni-slicer" aria-label="Filtro PORTE">
                <div className="contboni-slicer-header">
                  <span>PORTE</span>
                  <div className="contboni-slicer-actions">
                    <button
                      type="button"
                      className="contboni-slicer-btn"
                      onClick={() => setPorteSelecionado(null)}
                      title="Limpar filtro"
                    >
                      ⑂
                    </button>
                  </div>
                </div>
                <div className="contboni-slicer-list">
                  {PORTES_FILTRO.map((item) => {
                    const ativo = porteSelecionado === item
                    return (
                      <button
                        key={item}
                        type="button"
                        className={`contboni-slicer-item ${
                          ativo ? 'is-active' : ''
                        }`}
                        onClick={() =>
                          setPorteSelecionado((prev) =>
                            prev === item ? null : item
                          )
                        }
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </aside>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default ContBoni
