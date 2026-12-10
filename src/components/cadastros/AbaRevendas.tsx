import CadastroSimples from './CadastroSimples'
import StatusBadge from '../StatusBadge'
import { useCadastro } from '../../hooks/useCadastro'
import { revendasRepositorio } from '../../services/cadastros'
import type { Revenda, SituacaoCadastro } from '../../types/cadastros'
import { codigoDuplicado } from '../../utils/validacao'

function AbaRevendas() {
  const cadastro = useCadastro(revendasRepositorio)

  return (
    <CadastroSimples<Revenda>
      cadastro={cadastro}
      nome="revenda"
      placeholderBusca="Buscar por código, sigla, nome ou cidade"
      textoBusca={(r) => `${r.codigo} ${r.sigla} ${r.nome} ${r.cidade}`}
      colunas={[
        { titulo: 'Código', valor: (r) => r.codigo },
        { titulo: 'Sigla', valor: (r) => r.sigla },
        { titulo: 'Nome', valor: (r) => r.nome },
        { titulo: 'Cidade', valor: (r) => r.cidade || '—' },
        {
          titulo: 'Status',
          valor: (r) => (
            <StatusBadge variante={r.status === 'ativa' ? 'sucesso' : 'neutro'}>
              {r.status === 'ativa' ? 'Ativa' : 'Inativa'}
            </StatusBadge>
          ),
        },
      ]}
      campos={() => [
        { chave: 'codigo', rotulo: 'Código', tipo: 'texto', obrigatorio: true },
        { chave: 'sigla', rotulo: 'Sigla', tipo: 'texto', obrigatorio: true, maiusculas: true },
        { chave: 'nome', rotulo: 'Nome', tipo: 'texto', obrigatorio: true, maiusculas: true },
        { chave: 'cidade', rotulo: 'Cidade', tipo: 'texto', obrigatorio: true, maiusculas: true },
        {
          chave: 'status',
          rotulo: 'Status',
          tipo: 'select',
          obrigatorio: true,
          opcoes: [
            { valor: 'ativa', rotulo: 'Ativa' },
            { valor: 'inativa', rotulo: 'Inativa' },
          ],
        },
      ]}
      paraValores={(r) => ({
        codigo: r?.codigo ?? '',
        sigla: r?.sigla ?? '',
        nome: r?.nome ?? '',
        cidade: r?.cidade ?? '',
        status: r?.status ?? 'ativa',
      })}
      paraEntidade={(v) => ({
        codigo: v.codigo.trim(),
        sigla: v.sigla.trim(),
        nome: v.nome.trim(),
        cidade: v.cidade.trim(),
        status: v.status as SituacaoCadastro,
      })}
      validar={(v, atual) => ({
        codigo: codigoDuplicado(cadastro.itens, v.codigo, atual) ? 'Já existe uma revenda com este código.' : '',
        sigla: cadastro.itens.some((r) => r.sigla === v.sigla.trim() && r.id !== atual?.id)
          ? 'Já existe uma revenda com esta sigla.'
          : '',
      })}
      descrever={(r) => `a revenda "${r.sigla}"`}
    />
  )
}

export default AbaRevendas
