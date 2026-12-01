import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import BonificacaoAcoesTabela, { type LinhaFilial } from '../components/BonificacaoAcoesTabela'
import { useState } from 'react'
import BonificacaoGrafico, { type CorPorte } from '../components/BonificacaoGrafico'
import GerenciaFiltro from '../components/GerenciaFiltro'
import BonificacaoPorteTabela, { type LinhaPorte, type Metrica } from '../components/BonificacaoPorteTabela'
import './Bonificacao.css'

// Dados mockados (base da planilha) até a integração com o backend
const acoes = [
  'HNK 330 ULT', 'HNK 330', 'BL ADEGA', 'HNK 269', 'HNK 15X1', 'AMSTEL 1L 12X1', 'HNK 25X1',
  'COMBOS', 'AMSTEL 24X1', 'AMSTEL 600 12X1', 'AMSTEL 473', 'AMSTEL 600 20X1', 'HNK 24X1',
  'HNK 10X1', 'HNK 6X1', 'HNK 6X1 LN', 'AMS 1L 10X1', 'VER', 'HNK 473',
]

const linhas: LinhaFilial[] = [
  { filial: 'MATRIZ', valores: [55.38, 404.01, 621.34, null, 10505.28, null, 5930.4, 11145, 474.3, 3124.8, 468.16, 1450.8, 465.96, 1186.08, 2880.48, 248.16, null, null, 27729.19] },
  { filial: 'JOAO MONLEVADE', valores: [18.46, 3347.85, null, null, 6099.84, null, 677.76, 7170, 418.5, 1339.2, 2745.79, 390.6, 480.08, 677.76, 2033.28, null, null, null, 15669.97] },
  { filial: 'MANHUACU', valores: [52.31, 5485.73, null, null, 2880.48, 17.22, 5083.2, 6935, 283.65, 837, 3347.24, 279, 169.44, 169.44, 1863.84, null, null, null, 29758.69] },
  { filial: 'GOV VALADARES', valores: [5.34, 4009.86, null, null, 8133.12, 11.48, 5252.64, 5940, 437.1, 1729.8, 944.96, 837, 211.8, 677.76, 3388.8, 372.24, null, 56.48, 30572.19] },
  { filial: 'TEOFILO OTONI', valores: [null, 1562.07, null, null, 10928.88, 5.74, 6692.88, 8035, 678.9, 1450.8, 10.83, 334.8, 176.5, 508.32, 5252.64, 496.32, null, 417.93, 35095.31] },
  { filial: 'ITAOBIM', valores: [18.46, 3619.57, null, null, 7201.2, 5.74, 12538.56, 7295, 395.25, 558, 1101.76, 2622.6, 105.9, 169.44, 2541.6, 372.24, 34.44, null, 8971.75] },
  { filial: 'BALCAO INATIVOS', valores: [] },
]

const metricas: Metrica[] = [
  { chave: 'rob', titulo: 'ROB', cor: '--metrica-rob' },
  { chave: 'mbv', titulo: 'MBV | S/R$', cor: '--metrica-mbv' },
  { chave: 'bonifRevenda', titulo: 'BONIF. REVENDA', cor: '--metrica-bonif-revenda' },
  { chave: 'bonifTrade', titulo: 'BONIF. TRADE', cor: '--metrica-bonif-trade' },
  { chave: 'bonifFabrica', titulo: 'BONIF. FÁBRICA', cor: '--metrica-bonif-fabrica' },
  { chave: 'mbvCr', titulo: 'MBV | C/R$', cor: '--metrica-mbv-cr' },
  { chave: 'margem', titulo: 'MARGEM PROJETADA', cor: '--metrica-margem' },
]

// Monta a linha na ordem das métricas: [valor, %] para cada uma
const porte = (nome: string, pares: [number, number][]): LinhaPorte => ({
  porte: nome,
  valores: Object.fromEntries(metricas.map((m, i) => [m.chave, { valor: pares[i][0], pct: pares[i][1] }])),
})

const linhasPorte: LinhaPorte[] = [
  porte('BRONZE', [[286127.3, 0], [37652.39, 13.2], [4436.13, 1.55], [0, 0], [8282.16, 2.89], [44448.34, 15.5], [43778.24, 15.67]]),
  porte('DIAMANTE', [[843830.43, 0], [104016.13, 12.3], [15018.05, 1.78], [0, 0], [29399.24, 3.48], [132952.35, 15.8], [136539.28, 16.42]]),
  porte('OURO', [[501189.21, 0], [71589.43, 14.3], [8023.32, 1.6], [0, 0], [15183.49, 3.03], [83876.33, 16.7], [82396.18, 16.86]]),
  porte('PRATA', [[493227.3, 0], [58810.39, 11.9], [7743.43, 1.57], [0, 0], [17916.49, 3.63], [72870.75, 14.8], [80198.41, 16.41]]),
  porte('SEM PORTE', [[902144.83, 0], [127538.29, 14.1], [14962.27, 1.66], [114.33, 0.01], [33075.09, 3.67], [152133.79, 16.9], [146640.21, 16.81]]),
]

// Gráfico: mesmas métricas da tabela, exceto a margem projetada (como na planilha)
const metricasGrafico = metricas.filter((m) => m.chave !== 'margem')

// Do menor para o maior porte (define a ordem dos blocos e da legenda)
const ordemPortes = ['SEM PORTE', 'BRONZE', 'PRATA', 'OURO', 'DIAMANTE']

// Texto escuro nos tons claros, branco nos escuros (contraste dentro do bloco)
const coresPorte: Record<string, CorPorte> = {
  'SEM PORTE': { cor: '--porte-sem-porte', texto: '--texto-principal' },
  BRONZE: { cor: '--porte-bronze', texto: '--texto-principal' },
  PRATA: { cor: '--porte-prata', texto: '--texto-sobre-verde' },
  OURO: { cor: '--porte-ouro', texto: '--texto-sobre-verde' },
  DIAMANTE: { cor: '--porte-diamante', texto: '--texto-sobre-verde' },
}

const gerencias = linhas.map((l) => l.filial).filter((f) => f !== 'BALCAO INATIVOS')

// O layout (blank-page, blank-body, blank-content) vem do src/index.css.
function Bonificacao() {
  // TODO: aplicar o filtro aos dados quando vierem do backend (o mock não tem dados por gerência)
  const [gerenciasSelecionadas, setGerenciasSelecionadas] = useState<string[]>([])

  return (
    <div className="blank-page">
      <Header />

      <div className="blank-body">
        <Sidebar />
        <main className="blank-content">
          <div className="bonificacao-container">
            <section className="bonificacao-title">
              <h1>Controle de Bonificação</h1>
              <p>Gerencie as bonificações do Sistema.</p>
            </section>

            <section className="bonificacao-content">
              <BonificacaoAcoesTabela marca="HEINEKEN" acoes={acoes} linhas={linhas} />
            </section>

            <section className="bonificacao-content">
              {/* O filtro fica acima de tudo o que ele filtra: tabela por porte + gráfico */}
              <div className="bonificacao-filtros">
                <GerenciaFiltro
                  opcoes={gerencias}
                  selecionadas={gerenciasSelecionadas}
                  onChange={setGerenciasSelecionadas}
                />
              </div>

              <BonificacaoPorteTabela marca="HEINEKEN" metricas={metricas} linhas={linhasPorte} metricaBase="rob" />

              <div className="bonificacao-grafico">
                <BonificacaoGrafico
                  metricas={metricasGrafico}
                  linhas={linhasPorte}
                  ordemPortes={ordemPortes}
                  coresPorte={coresPorte}
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Bonificacao
