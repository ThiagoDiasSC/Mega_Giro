import { useState, type FormEvent, type ReactNode } from 'react'
import Modal from '../Modal'
import { agrupamentos, basesClientes, tiposAcao } from '../../services/cadastros'
import type { Acao, Agrupamento, Produto, RegraAcao, Revenda, StatusAcao, TipoRegra } from '../../types/cadastros'
import { lerNumero, numeroParaTexto } from '../../utils/numero'
import { tiposRegra } from '../../utils/rotulosCadastro'
import { erroInteiroPositivo, erroPositivo } from '../../utils/validacao'
import '../Botao.css'
import '../Formulario.css'

interface Props {
  acao: Acao | null // null = nova
  produtos: Produto[]
  revendas: Revenda[]
  onSalvar: (acao: Omit<Acao, 'id'>) => Promise<void>
  onFechar: () => void
}

// Estado do formulário: tudo em texto, convertido só ao salvar
interface Rascunho {
  tipoRegra: TipoRegra | ''
  nome: string
  acao: string
  inicio: string
  fim: string
  revendas: string[]
  verba: Record<string, string>
  baseClientes: string
  status: StatusAcao
  // Combo
  produtoA: string
  produtoB: string
  valorRessarcimento: string
  temValorCombo: boolean
  valorCombo: string
  // Preço fixo
  produto: string
  precos: Record<string, string>
  limiteCaixas: string
  // Bonificações (unidade e caixa)
  produtoVendido: string
  caixasVendidas: string
  produtoBrinde: string
  quantidadeBrinde: string
  // Retorno em dinheiro
  produtosRetorno: string[]
  quantidadeMinima: string
  valorRetorno: string
}

type Erros = Partial<Record<string, string>>

function paraRascunho(a: Acao | null): Rascunho {
  const r = a?.regra
  return {
    tipoRegra: r?.tipo ?? '',
    nome: a?.nome ?? '',
    acao: a?.acao ?? '',
    inicio: a?.inicio ?? '',
    fim: a?.fim ?? '',
    revendas: a?.revendas ?? [],
    verba: Object.fromEntries(Object.entries(a?.verbaPorRevenda ?? {}).map(([k, v]) => [k, numeroParaTexto(v)])),
    baseClientes: a?.baseClientes ?? '',
    status: a?.status ?? 'ativa',
    produtoA: r?.tipo === 'combo' ? r.produtoA : '',
    produtoB: r?.tipo === 'combo' ? r.produtoB : '',
    valorRessarcimento: r?.tipo === 'combo' ? numeroParaTexto(r.valorRessarcimentoAdesao) : '',
    temValorCombo: r?.tipo === 'combo' && r.valorCombo !== null,
    valorCombo: r?.tipo === 'combo' ? numeroParaTexto(r.valorCombo) : '',
    produto: r?.tipo === 'preco-fixo' ? r.produto : '',
    precos:
      r?.tipo === 'preco-fixo'
        ? Object.fromEntries(Object.entries(r.precoPorAgrupamento).map(([k, v]) => [k, numeroParaTexto(v)]))
        : {},
    limiteCaixas: r?.tipo === 'preco-fixo' ? numeroParaTexto(r.limiteCaixasPorCliente) : '',
    produtoVendido: r?.tipo === 'bonificacao-unidade' || r?.tipo === 'bonificacao-caixa' ? r.produtoVendido : '',
    caixasVendidas:
      r?.tipo === 'bonificacao-unidade' || r?.tipo === 'bonificacao-caixa' ? numeroParaTexto(r.caixasVendidas) : '',
    produtoBrinde:
      r?.tipo === 'bonificacao-unidade' ? r.produtoBrinde : r?.tipo === 'bonificacao-caixa' ? r.produtoBonificado : '',
    quantidadeBrinde:
      r?.tipo === 'bonificacao-unidade'
        ? numeroParaTexto(r.unidadesBrinde)
        : r?.tipo === 'bonificacao-caixa'
          ? numeroParaTexto(r.caixasBonificadas)
          : '',
    produtosRetorno: r?.tipo === 'retorno-dinheiro' ? r.produtos : [],
    quantidadeMinima: r?.tipo === 'retorno-dinheiro' ? numeroParaTexto(r.quantidadeMinima) : '',
    valorRetorno: r?.tipo === 'retorno-dinheiro' ? numeroParaTexto(r.valorRetorno) : '',
  }
}

const obrigatorio = (texto: string) => (texto.trim() === '' ? 'Campo obrigatório.' : '')

function validar(r: Rascunho): Erros {
  const e: Erros = {}
  const definir = (chave: string, msg: string) => {
    if (msg) e[chave] = msg
  }

  definir('tipoRegra', r.tipoRegra ? '' : 'Escolha o tipo de regra.')
  definir('nome', obrigatorio(r.nome))
  definir('acao', obrigatorio(r.acao))
  definir('inicio', obrigatorio(r.inicio))
  definir('fim', obrigatorio(r.fim) || (r.inicio && r.fim < r.inicio ? 'O fim deve ser depois do início.' : ''))
  definir('revendas', r.revendas.length ? '' : 'Selecione ao menos uma revenda.')
  for (const sigla of r.revendas) {
    const valor = lerNumero(r.verba[sigla] ?? '')
    definir(`verba-${sigla}`, valor === null || valor < 0 ? 'Informe a verba.' : '')
  }

  switch (r.tipoRegra) {
    case 'combo':
      definir('produtoA', obrigatorio(r.produtoA))
      definir('produtoB', obrigatorio(r.produtoB) || (r.produtoA === r.produtoB ? 'Escolha um produto diferente do A.' : ''))
      definir('valorRessarcimento', obrigatorio(r.valorRessarcimento) || erroPositivo(r.valorRessarcimento))
      if (r.temValorCombo) definir('valorCombo', obrigatorio(r.valorCombo) || erroPositivo(r.valorCombo))
      break
    case 'preco-fixo':
      definir('produto', obrigatorio(r.produto))
      for (const ag of agrupamentos) definir(`preco-${ag}`, erroPositivo(r.precos[ag] ?? ''))
      definir('precos', agrupamentos.some((ag) => (r.precos[ag] ?? '').trim()) ? '' : 'Informe o preço de ao menos um agrupamento.')
      definir('limiteCaixas', erroInteiroPositivo(r.limiteCaixas))
      break
    case 'bonificacao-unidade':
    case 'bonificacao-caixa':
      definir('produtoVendido', obrigatorio(r.produtoVendido))
      definir('caixasVendidas', obrigatorio(r.caixasVendidas) || erroInteiroPositivo(r.caixasVendidas))
      definir('produtoBrinde', obrigatorio(r.produtoBrinde))
      definir('quantidadeBrinde', obrigatorio(r.quantidadeBrinde) || erroInteiroPositivo(r.quantidadeBrinde))
      break
    case 'retorno-dinheiro':
      definir('produtosRetorno', r.produtosRetorno.length ? '' : 'Selecione ao menos um produto.')
      definir('quantidadeMinima', obrigatorio(r.quantidadeMinima) || erroPositivo(r.quantidadeMinima))
      definir('valorRetorno', obrigatorio(r.valorRetorno) || erroPositivo(r.valorRetorno))
      break
  }
  return e
}

const num = (texto: string) => lerNumero(texto) ?? 0

function paraRegra(r: Rascunho): RegraAcao {
  switch (r.tipoRegra) {
    case 'combo':
      return {
        tipo: 'combo',
        produtoA: r.produtoA,
        produtoB: r.produtoB,
        valorRessarcimentoAdesao: num(r.valorRessarcimento),
        valorCombo: r.temValorCombo ? num(r.valorCombo) : null,
      }
    case 'preco-fixo':
      return {
        tipo: 'preco-fixo',
        produto: r.produto,
        precoPorAgrupamento: Object.fromEntries(
          agrupamentos.filter((ag) => (r.precos[ag] ?? '').trim()).map((ag) => [ag, num(r.precos[ag])]),
        ) as Partial<Record<Agrupamento, number>>,
        limiteCaixasPorCliente: r.limiteCaixas.trim() ? num(r.limiteCaixas) : null,
      }
    case 'bonificacao-unidade':
      return {
        tipo: 'bonificacao-unidade',
        produtoVendido: r.produtoVendido,
        caixasVendidas: num(r.caixasVendidas),
        produtoBrinde: r.produtoBrinde,
        unidadesBrinde: num(r.quantidadeBrinde),
      }
    case 'bonificacao-caixa':
      return {
        tipo: 'bonificacao-caixa',
        produtoVendido: r.produtoVendido,
        caixasVendidas: num(r.caixasVendidas),
        produtoBonificado: r.produtoBrinde,
        caixasBonificadas: num(r.quantidadeBrinde),
      }
    default:
      return {
        tipo: 'retorno-dinheiro',
        produtos: r.produtosRetorno,
        quantidadeMinima: num(r.quantidadeMinima),
        valorRetorno: num(r.valorRetorno),
      }
  }
}

// Envelope de campo: rótulo + conteúdo + mensagem de erro/ajuda
function Campo(props: { id: string; rotulo: string; erro?: string; ajuda?: string; obrigatorio?: boolean; largo?: boolean; children: ReactNode }) {
  const classe = ['campo', props.largo && 'campo-largo', props.erro && 'campo-invalido'].filter(Boolean).join(' ')
  return (
    <div className={classe}>
      <label className="campo-rotulo" htmlFor={props.id}>
        {props.rotulo}
        {props.obrigatorio && <span className="obrigatorio"> *</span>}
      </label>
      {props.children}
      {props.erro ? <span className="campo-erro">{props.erro}</span> : props.ajuda && <span className="campo-ajuda">{props.ajuda}</span>}
    </div>
  )
}

function AcaoFormulario({ acao, produtos, revendas, onSalvar, onFechar }: Props) {
  const [r, setR] = useState<Rascunho>(() => paraRascunho(acao))
  const [erros, setErros] = useState<Erros>({})
  const [salvando, setSalvando] = useState(false)
  const [erroGeral, setErroGeral] = useState('')

  function alterar<K extends keyof Rascunho>(chave: K, valor: Rascunho[K]) {
    setR((atual) => ({ ...atual, [chave]: valor }))
    setErros((atual) => ({ ...atual, [chave]: '' }))
  }

  function alternarLista(chave: 'revendas' | 'produtosRetorno', valor: string) {
    const lista = r[chave]
    alterar(chave, lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor])
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    const novosErros = validar(r)
    setErros(novosErros)
    if (Object.values(novosErros).some(Boolean)) {
      setErroGeral('Corrija os campos destacados.')
      return
    }

    setErroGeral('')
    setSalvando(true)
    try {
      await onSalvar({
        nome: r.nome.trim(),
        acao: r.acao,
        inicio: r.inicio,
        fim: r.fim,
        revendas: r.revendas,
        verbaPorRevenda: Object.fromEntries(r.revendas.map((s) => [s, num(r.verba[s] ?? '')])),
        baseClientes: r.baseClientes || null,
        status: r.status,
        regra: paraRegra(r),
      })
    } catch (err) {
      setErroGeral(err instanceof Error ? err.message : 'Não foi possível salvar.')
      setSalvando(false)
    }
  }

  const opcoesProduto = (
    <>
      <option value="">Selecione...</option>
      {produtos.map((p) => (
        <option key={p.codigo} value={p.codigo}>
          {p.codigo} – {p.descricao}
        </option>
      ))}
    </>
  )

  const selectProduto = (chave: 'produtoA' | 'produtoB' | 'produto' | 'produtoVendido' | 'produtoBrinde', rotulo: string) => (
    <Campo id={`acao-${chave}`} rotulo={rotulo} erro={erros[chave]} obrigatorio>
      <select id={`acao-${chave}`} value={r[chave]} onChange={(e) => alterar(chave, e.target.value)}>
        {opcoesProduto}
      </select>
    </Campo>
  )

  const textoNumero = (
    chave: 'valorRessarcimento' | 'valorCombo' | 'limiteCaixas' | 'caixasVendidas' | 'quantidadeBrinde' | 'quantidadeMinima' | 'valorRetorno',
    rotulo: string,
    opcoes: { obrigatorio?: boolean; ajuda?: string } = {},
  ) => (
    <Campo id={`acao-${chave}`} rotulo={rotulo} erro={erros[chave]} obrigatorio={opcoes.obrigatorio} ajuda={opcoes.ajuda}>
      <input
        id={`acao-${chave}`}
        type="text"
        inputMode="decimal"
        value={r[chave]}
        onChange={(e) => alterar(chave, e.target.value)}
      />
    </Campo>
  )

  const bonificacaoUnidade = r.tipoRegra === 'bonificacao-unidade'

  return (
    <Modal
      titulo={acao ? 'Editar ação' : 'Nova ação'}
      subtitulo="Escolha primeiro o tipo de regra; os campos seguintes mudam conforme a escolha."
      onFechar={onFechar}
      largura="grande"
      rodape={
        <>
          <button type="button" className="botao botao-secundario" onClick={onFechar} disabled={salvando}>
            Cancelar
          </button>
          <button type="submit" form="acao-formulario" className="botao botao-primario" disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </>
      }
    >
      <form id="acao-formulario" className="form" onSubmit={enviar} noValidate>
        {erroGeral && <p className="form-erro-geral">{erroGeral}</p>}

        {/* 1. Tipo de regra */}
        <section className="form-secao">
          <h3>1. Tipo de regra</h3>
          <div className={erros.tipoRegra ? 'campo campo-invalido' : 'campo'}>
            <div className="opcoes-cartao" role="radiogroup" aria-label="Tipo de regra">
              {tiposRegra.map((t) => (
                <label key={t.valor} className="opcao-cartao">
                  <input
                    type="radio"
                    name="tipoRegra"
                    value={t.valor}
                    checked={r.tipoRegra === t.valor}
                    onChange={() => alterar('tipoRegra', t.valor)}
                  />
                  <strong>{t.rotulo}</strong>
                  <span>{t.descricao}</span>
                </label>
              ))}
            </div>
            {erros.tipoRegra && <span className="campo-erro">{erros.tipoRegra}</span>}
          </div>
        </section>

        {/* 2. Campos da regra */}
        {r.tipoRegra && (
          <section className="form-secao">
            <h3>2. Regra</h3>

            {r.tipoRegra === 'combo' && (
              <div className="form-grade">
                {selectProduto('produtoA', 'Produto A')}
                {selectProduto('produtoB', 'Produto B')}
                {textoNumero('valorRessarcimento', 'Valor de ressarcimento por adesão (R$)', { obrigatorio: true })}
                <div className="campo">
                  <span className="campo-rotulo">Valor do combo</span>
                  <label className="campo-checkbox">
                    <input
                      type="checkbox"
                      checked={r.temValorCombo}
                      onChange={(e) => alterar('temValorCombo', e.target.checked)}
                    />
                    Definir um valor para o combo
                  </label>
                </div>
                {r.temValorCombo && textoNumero('valorCombo', 'Valor do combo (R$)', { obrigatorio: true })}
              </div>
            )}

            {r.tipoRegra === 'preco-fixo' && (
              <div className="form-grade">
                {selectProduto('produto', 'Produto')}
                {textoNumero('limiteCaixas', 'Limite de caixas por cliente', { ajuda: 'Opcional. Deixe em branco para não limitar.' })}
                <div className={erros.precos ? 'campo campo-largo campo-invalido' : 'campo campo-largo'}>
                  <span className="campo-rotulo">
                    Preço alvo por agrupamento de canal (R$)<span className="obrigatorio"> *</span>
                  </span>
                  <div className="form-grade form-grade-3">
                    {agrupamentos.map((ag) => (
                      <Campo key={ag} id={`acao-preco-${ag}`} rotulo={ag} erro={erros[`preco-${ag}`]}>
                        <input
                          id={`acao-preco-${ag}`}
                          type="text"
                          inputMode="decimal"
                          value={r.precos[ag] ?? ''}
                          onChange={(e) => {
                            alterar('precos', { ...r.precos, [ag]: e.target.value })
                            setErros((atual) => ({ ...atual, [`preco-${ag}`]: '' }))
                          }}
                        />
                      </Campo>
                    ))}
                  </div>
                  {erros.precos ? (
                    <span className="campo-erro">{erros.precos}</span>
                  ) : (
                    <span className="campo-ajuda">Preencha só os agrupamentos que participam.</span>
                  )}
                </div>
              </div>
            )}

            {(r.tipoRegra === 'bonificacao-unidade' || r.tipoRegra === 'bonificacao-caixa') && (
              <div className="form-grade">
                {selectProduto('produtoVendido', 'Produto vendido')}
                {textoNumero('caixasVendidas', 'Quantidade vendida (caixas)', { obrigatorio: true })}
                {selectProduto('produtoBrinde', bonificacaoUnidade ? 'Produto de brinde' : 'Produto bonificado')}
                {textoNumero(
                  'quantidadeBrinde',
                  bonificacaoUnidade ? 'Quantidade de brinde (unidades)' : 'Quantidade bonificada (caixas)',
                  { obrigatorio: true },
                )}
              </div>
            )}

            {r.tipoRegra === 'retorno-dinheiro' && (
              <div className="form-grade">
                <Campo id="acao-produtos" rotulo="Produtos" erro={erros.produtosRetorno} obrigatorio largo>
                  <div className="opcoes-marcar" id="acao-produtos">
                    {produtos.map((p) => (
                      <label key={p.codigo} className="opcao-marcar">
                        <input
                          type="checkbox"
                          checked={r.produtosRetorno.includes(p.codigo)}
                          onChange={() => alternarLista('produtosRetorno', p.codigo)}
                        />
                        {p.descricao}
                      </label>
                    ))}
                  </div>
                </Campo>
                {textoNumero('quantidadeMinima', 'Quantidade mínima (caixas)', { obrigatorio: true })}
                {textoNumero('valorRetorno', 'Valor do retorno (R$)', { obrigatorio: true })}
              </div>
            )}
          </section>
        )}

        {/* 3. Dados gerais */}
        <section className="form-secao">
          <h3>{r.tipoRegra ? '3.' : '2.'} Dados gerais</h3>
          <div className="form-grade">
            <Campo id="acao-nome" rotulo="Nome" erro={erros.nome} obrigatorio>
              <input id="acao-nome" type="text" value={r.nome} onChange={(e) => alterar('nome', e.target.value.toUpperCase())} />
            </Campo>
            <Campo id="acao-acao" rotulo="Ação" erro={erros.acao} obrigatorio>
              <select id="acao-acao" value={r.acao} onChange={(e) => alterar('acao', e.target.value)}>
                <option value="">Selecione...</option>
                {tiposAcao.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo id="acao-inicio" rotulo="Início da vigência" erro={erros.inicio} obrigatorio>
              <input id="acao-inicio" type="date" value={r.inicio} onChange={(e) => alterar('inicio', e.target.value)} />
            </Campo>
            <Campo id="acao-fim" rotulo="Fim da vigência" erro={erros.fim} obrigatorio>
              <input id="acao-fim" type="date" value={r.fim} onChange={(e) => alterar('fim', e.target.value)} />
            </Campo>
            <Campo
              id="acao-base"
              rotulo="Base de clientes"
              ajuda="Vinculada à importação mensal de clientes da ação."
            >
              <select id="acao-base" value={r.baseClientes} onChange={(e) => alterar('baseClientes', e.target.value)}>
                <option value="">Sem base vinculada</option>
                {basesClientes.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.nome}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo id="acao-status" rotulo="Status" obrigatorio>
              <select id="acao-status" value={r.status} onChange={(e) => alterar('status', e.target.value as StatusAcao)}>
                <option value="ativa">Ativa</option>
                <option value="encerrada">Encerrada</option>
              </select>
            </Campo>

            <Campo id="acao-revendas" rotulo="Revendas participantes" erro={erros.revendas} obrigatorio largo>
              <div className="opcoes-marcar" id="acao-revendas">
                {revendas.map((rv) => (
                  <label key={rv.sigla} className="opcao-marcar">
                    <input
                      type="checkbox"
                      checked={r.revendas.includes(rv.sigla)}
                      onChange={() => alternarLista('revendas', rv.sigla)}
                    />
                    {rv.sigla}
                  </label>
                ))}
              </div>
            </Campo>
          </div>
        </section>

        {r.revendas.length > 0 && (
          <section className="form-secao">
            <h3>Verba por revenda (R$)</h3>
            <div className="form-grade form-grade-3">
              {revendas
                .filter((rv) => r.revendas.includes(rv.sigla))
                .map((rv) => (
                  <Campo key={rv.sigla} id={`acao-verba-${rv.sigla}`} rotulo={rv.sigla} erro={erros[`verba-${rv.sigla}`]} obrigatorio>
                    <input
                      id={`acao-verba-${rv.sigla}`}
                      type="text"
                      inputMode="decimal"
                      value={r.verba[rv.sigla] ?? ''}
                      onChange={(e) => {
                        alterar('verba', { ...r.verba, [rv.sigla]: e.target.value })
                        setErros((atual) => ({ ...atual, [`verba-${rv.sigla}`]: '' }))
                      }}
                    />
                  </Campo>
                ))}
            </div>
          </section>
        )}
      </form>
    </Modal>
  )
}

export default AcaoFormulario
