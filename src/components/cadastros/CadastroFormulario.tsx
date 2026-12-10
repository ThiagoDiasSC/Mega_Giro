import { useState, type FormEvent } from 'react'
import Modal from '../Modal'
import { lerNumero } from '../../utils/numero'
import '../Botao.css'
import '../Formulario.css'

export type Valores = Record<string, string>
export type Erros = Record<string, string>

export interface CampoFormulario {
  chave: string
  rotulo: string
  tipo: 'texto' | 'numero' | 'select' | 'mes'
  opcoes?: { valor: string; rotulo: string }[]
  obrigatorio?: boolean
  somenteLeitura?: boolean
  maiusculas?: boolean
  largo?: boolean
  ajuda?: string
}

interface Props {
  titulo: string
  subtitulo?: string
  campos: CampoFormulario[]
  valoresIniciais: Valores
  validar?: (valores: Valores) => Erros // regras extras (ex.: código único)
  onSalvar: (valores: Valores) => Promise<void>
  onFechar: () => void
}

// Validação básica: obrigatório e número não negativo
function validarCampos(campos: CampoFormulario[], valores: Valores): Erros {
  const erros: Erros = {}
  for (const campo of campos) {
    if (campo.somenteLeitura) continue
    const valor = (valores[campo.chave] ?? '').trim()
    if (campo.obrigatorio && valor === '') {
      erros[campo.chave] = 'Campo obrigatório.'
    } else if (campo.tipo === 'numero' && valor !== '') {
      const numero = lerNumero(valor)
      if (numero === null || numero < 0) erros[campo.chave] = 'Informe um número válido.'
    }
  }
  return erros
}

// Formulário em modal, montado a partir de uma lista de campos
function CadastroFormulario({ titulo, subtitulo, campos, valoresIniciais, validar, onSalvar, onFechar }: Props) {
  const [valores, setValores] = useState<Valores>(valoresIniciais)
  const [erros, setErros] = useState<Erros>({})
  const [salvando, setSalvando] = useState(false)
  const [erroGeral, setErroGeral] = useState('')

  function alterar(campo: CampoFormulario, valor: string) {
    setValores((atual) => ({ ...atual, [campo.chave]: campo.maiusculas ? valor.toUpperCase() : valor }))
    setErros((atual) => ({ ...atual, [campo.chave]: '' }))
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    // Erros básicos têm prioridade; regras extras só preenchem campos ainda sem erro
    const novosErros = validarCampos(campos, valores)
    for (const [chave, mensagem] of Object.entries(validar?.(valores) ?? {})) {
      if (mensagem && !novosErros[chave]) novosErros[chave] = mensagem
    }
    const temErro = Object.values(novosErros).some(Boolean)
    setErros(novosErros)
    if (temErro) return

    setSalvando(true)
    setErroGeral('')
    try {
      await onSalvar(valores)
    } catch (err) {
      setErroGeral(err instanceof Error ? err.message : 'Não foi possível salvar.')
      setSalvando(false)
    }
  }

  return (
    <Modal
      titulo={titulo}
      subtitulo={subtitulo}
      onFechar={onFechar}
      rodape={
        <>
          <button type="button" className="botao botao-secundario" onClick={onFechar} disabled={salvando}>
            Cancelar
          </button>
          <button type="submit" form="cadastro-formulario" className="botao botao-primario" disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </>
      }
    >
      <form id="cadastro-formulario" className="form" onSubmit={enviar} noValidate>
        {erroGeral && <p className="form-erro-geral">{erroGeral}</p>}

        <div className="form-grade">
          {campos.map((campo) => {
            const erro = erros[campo.chave]
            const id = `campo-${campo.chave}`
            const classe = ['campo', campo.largo && 'campo-largo', erro && 'campo-invalido'].filter(Boolean).join(' ')
            return (
              <div key={campo.chave} className={classe}>
                <label className="campo-rotulo" htmlFor={id}>
                  {campo.rotulo}
                  {campo.obrigatorio && !campo.somenteLeitura && <span className="obrigatorio"> *</span>}
                </label>

                {campo.tipo === 'select' ? (
                  <select id={id} value={valores[campo.chave] ?? ''} onChange={(e) => alterar(campo, e.target.value)}>
                    <option value="">Selecione...</option>
                    {campo.opcoes?.map((op) => (
                      <option key={op.valor} value={op.valor}>
                        {op.rotulo}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={id}
                    type={campo.tipo === 'mes' ? 'month' : 'text'}
                    inputMode={campo.tipo === 'numero' ? 'decimal' : undefined}
                    readOnly={campo.somenteLeitura}
                    value={valores[campo.chave] ?? ''}
                    onChange={(e) => alterar(campo, e.target.value)}
                    aria-invalid={Boolean(erro)}
                  />
                )}

                {erro ? (
                  <span className="campo-erro">{erro}</span>
                ) : (
                  campo.ajuda && <span className="campo-ajuda">{campo.ajuda}</span>
                )}
              </div>
            )
          })}
        </div>
      </form>
    </Modal>
  )
}

export default CadastroFormulario
