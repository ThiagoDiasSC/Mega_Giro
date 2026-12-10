import CadastroSimples from './CadastroSimples'
import { useCadastro } from '../../hooks/useCadastro'
import { agrupamentos, canaisRepositorio } from '../../services/cadastros'
import type { Agrupamento, Canal } from '../../types/cadastros'
import { codigoDuplicado } from '../../utils/validacao'

function AbaCanais() {
  const cadastro = useCadastro(canaisRepositorio)

  return (
    <CadastroSimples<Canal>
      cadastro={cadastro}
      nome="canal"
      placeholderBusca="Buscar por código, descrição ou agrupamento"
      textoBusca={(c) => `${c.codigo} ${c.descricao} ${c.agrupamento}`}
      colunas={[
        { titulo: 'Código', valor: (c) => c.codigo },
        { titulo: 'Descrição', valor: (c) => c.descricao },
        { titulo: 'Agrupamento', valor: (c) => c.agrupamento },
      ]}
      campos={() => [
        { chave: 'codigo', rotulo: 'Código', tipo: 'texto', obrigatorio: true },
        { chave: 'descricao', rotulo: 'Descrição', tipo: 'texto', obrigatorio: true, maiusculas: true },
        {
          chave: 'agrupamento',
          rotulo: 'Agrupamento',
          tipo: 'select',
          obrigatorio: true,
          largo: true,
          opcoes: agrupamentos.map((a) => ({ valor: a, rotulo: a })),
        },
      ]}
      paraValores={(c) => ({
        codigo: c?.codigo ?? '',
        descricao: c?.descricao ?? '',
        agrupamento: c?.agrupamento ?? '',
      })}
      paraEntidade={(v) => ({
        codigo: v.codigo.trim(),
        descricao: v.descricao.trim(),
        agrupamento: v.agrupamento as Agrupamento,
      })}
      validar={(v, atual) => ({
        codigo: codigoDuplicado(cadastro.itens, v.codigo, atual) ? 'Já existe um canal com este código.' : '',
      })}
      descrever={(c) => `o canal "${c.descricao}"`}
    />
  )
}

export default AbaCanais
