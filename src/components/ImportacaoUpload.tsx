import { useRef, useState, type DragEvent } from 'react'
import Modal from './Modal'
import StatusBadge from './StatusBadge'
import { analisarArquivo, EXTENSOES_ACEITAS, importarArquivo } from '../services/importacoes'
import type { AnaliseImportacao, RegistroImportacao, TipoImportacao } from '../types/importacao'
import { formatarData, formatarNumero } from '../utils/formatar'
import { rotuloFrequencia } from '../utils/rotulosImportacao'
import './Botao.css'
import './Tabela.css'
import './ImportacaoUpload.css'

interface Props {
  tipo: TipoImportacao
  onFechar: () => void
  onImportado: (registro: RegistroImportacao) => void
}

type Etapa = 'selecao' | 'analisando' | 'previa' | 'importando'

// Modal de upload: seleção do arquivo → pré-visualização/validação → confirmação
function ImportacaoUpload({ tipo, onFechar, onImportado }: Props) {
  const [etapa, setEtapa] = useState<Etapa>('selecao')
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [analise, setAnalise] = useState<AnaliseImportacao | null>(null)
  const [erro, setErro] = useState('')
  const [arrastando, setArrastando] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function receberArquivo(novo: File | undefined) {
    if (!novo) return
    setErro('')
    setArquivo(novo)
    setEtapa('analisando')
    try {
      setAnalise(await analisarArquivo(tipo, novo))
      setEtapa('previa')
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível ler o arquivo.')
      setArquivo(null)
      setEtapa('selecao')
    }
  }

  function trocarArquivo() {
    setArquivo(null)
    setAnalise(null)
    setErro('')
    setEtapa('selecao')
    if (inputRef.current) inputRef.current.value = ''
  }

  async function confirmar() {
    if (!arquivo) return
    setEtapa('importando')
    try {
      onImportado(await importarArquivo(tipo, arquivo))
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível concluir a importação.')
      setEtapa('previa')
    }
  }

  function aoSoltar(e: DragEvent) {
    e.preventDefault()
    setArrastando(false)
    receberArquivo(e.dataTransfer.files[0])
  }

  const semLayout = tipo.colunas.length === 0
  const bloqueado = (analise?.colunasFaltando.length ?? 0) > 0

  const rodape = (
    <>
      <button type="button" className="botao botao-secundario" onClick={onFechar} disabled={etapa === 'importando'}>
        Cancelar
      </button>
      <button
        type="button"
        className="botao botao-primario"
        onClick={confirmar}
        disabled={etapa !== 'previa' || bloqueado}
      >
        {etapa === 'importando' ? 'Importando...' : 'Confirmar'}
      </button>
    </>
  )

  return (
    <Modal
      titulo={`Importar ${tipo.nome}`}
      subtitulo={`Ação: ${tipo.acaoRelacionada} · ${rotuloFrequencia[tipo.frequencia]}`}
      onFechar={onFechar}
      rodape={rodape}
      largura="grande"
    >
      <div className="upload">
        <div className="upload-formato">
          <p>{tipo.formato}</p>
          {semLayout ? (
            <p className="upload-formato-alerta">Layout de colunas ainda não definido: a validação de colunas está desativada.</p>
          ) : (
            <details>
              <summary>Colunas esperadas ({tipo.colunas.length})</summary>
              <ul className="upload-colunas">
                {tipo.colunas.map((col) => (
                  <li key={col.nome}>{col.nome}</li>
                ))}
              </ul>
            </details>
          )}
        </div>

        {etapa === 'selecao' || etapa === 'analisando' ? (
          <label
            className={arrastando ? 'upload-area upload-area-ativa' : 'upload-area'}
            onDragOver={(e) => {
              e.preventDefault()
              setArrastando(true)
            }}
            onDragLeave={() => setArrastando(false)}
            onDrop={aoSoltar}
          >
            <input
              ref={inputRef}
              type="file"
              accept={EXTENSOES_ACEITAS.join(',')}
              disabled={etapa === 'analisando'}
              onChange={(e) => receberArquivo(e.target.files?.[0])}
            />
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5" />
              <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            {etapa === 'analisando' ? (
              <strong>Lendo {arquivo?.name}...</strong>
            ) : (
              <>
                <strong>Arraste o arquivo aqui ou clique para selecionar</strong>
                <span>Formatos aceitos: {EXTENSOES_ACEITAS.join(' ou ')}</span>
              </>
            )}
          </label>
        ) : (
          <div className="upload-arquivo">
            <span>
              Arquivo: <strong>{arquivo?.name}</strong>
            </span>
            <button type="button" className="botao botao-secundario" onClick={trocarArquivo} disabled={etapa === 'importando'}>
              Trocar arquivo
            </button>
          </div>
        )}

        {erro && (
          <p className="upload-erro" role="alert">
            {erro}
          </p>
        )}

        {analise && etapa !== 'selecao' && (
          <>
            <section className="upload-resumo" aria-label="Resumo do arquivo">
              <div>
                <span>Total de linhas</span>
                <strong>{formatarNumero(analise.resumo.totalLinhas)}</strong>
              </div>
              <div>
                <span>Período das datas</span>
                <strong>
                  {analise.resumo.periodo
                    ? `${formatarData(analise.resumo.periodo.inicio)} a ${formatarData(analise.resumo.periodo.fim)}`
                    : '—'}
                </strong>
              </div>
              <div>
                <span>Clientes distintos</span>
                <strong>
                  {analise.resumo.clientesDistintos === null ? '—' : formatarNumero(analise.resumo.clientesDistintos)}
                </strong>
              </div>
              <div className={(analise.resumo.linhasClienteInexistente ?? 0) > 0 ? 'upload-resumo-aviso' : ''}>
                <span>Linhas com cliente fora da base</span>
                <strong>
                  {analise.resumo.linhasClienteInexistente === null
                    ? '—'
                    : formatarNumero(analise.resumo.linhasClienteInexistente)}
                </strong>
              </div>
            </section>

            {!semLayout && (
              <section className="upload-validacao" aria-label="Validação de colunas">
                {analise.colunasFaltando.length === 0 && analise.colunasSobrando.length === 0 && (
                  <p>
                    <StatusBadge variante="sucesso">OK</StatusBadge>
                    Todas as {tipo.colunas.length} colunas esperadas foram encontradas.
                  </p>
                )}
                {analise.colunasFaltando.length > 0 && (
                  <p>
                    <StatusBadge variante="erro">Faltando</StatusBadge>
                    {analise.colunasFaltando.join(', ')}. Corrija o arquivo para continuar.
                  </p>
                )}
                {analise.colunasSobrando.length > 0 && (
                  <p>
                    <StatusBadge variante="aviso">Sobrando</StatusBadge>
                    {analise.colunasSobrando.join(', ')}. Essas colunas serão ignoradas.
                  </p>
                )}
              </section>
            )}

            {analise.previa.colunas.length > 0 && (
              <section aria-label="Pré-visualização">
                <h3 className="upload-subtitulo">
                  Pré-visualização das primeiras linhas
                  {tipo.linhasIgnoradas > 0 && ` (${tipo.linhasIgnoradas} linhas de totais ignoradas)`}
                </h3>
                <div className="tabela-wrapper">
                  <table className="tabela">
                    <thead>
                      <tr>
                        {analise.previa.colunas.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {analise.previa.linhas.map((linha, i) => (
                        <tr key={i}>
                          {linha.map((valor, j) => (
                            <td key={j}>{valor}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </Modal>
  )
}

export default ImportacaoUpload
