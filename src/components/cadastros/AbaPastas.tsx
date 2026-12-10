import CadastroSimples from './CadastroSimples'
import { useCadastro } from '../../hooks/useCadastro'
import { pastasRepositorio } from '../../services/cadastros'
import type { PastaVisita } from '../../types/cadastros'
import { codigoDuplicado } from '../../utils/validacao'

function AbaPastas() {
  const cadastro = useCadastro(pastasRepositorio)

  return (
    <CadastroSimples<PastaVisita>
      cadastro={cadastro}
      nome="pasta de visita"
      placeholderBusca="Buscar por código ou descrição"
      textoBusca={(p) => `${p.codigo} ${p.descricao}`}
      colunas={[
        { titulo: 'Código', valor: (p) => p.codigo },
        { titulo: 'Descrição (dia e frequência)', valor: (p) => p.descricao },
      ]}
      campos={() => [
        { chave: 'codigo', rotulo: 'Código', tipo: 'texto', obrigatorio: true },
        {
          chave: 'descricao',
          rotulo: 'Descrição',
          tipo: 'texto',
          obrigatorio: true,
          maiusculas: true,
          ajuda: 'Dia e frequência de visita, ex.: SEXTA FEIRA SEMANAL.',
        },
      ]}
      paraValores={(p) => ({ codigo: p?.codigo ?? '', descricao: p?.descricao ?? '' })}
      paraEntidade={(v) => ({ codigo: v.codigo.trim(), descricao: v.descricao.trim() })}
      validar={(v, atual) => ({
        codigo: codigoDuplicado(cadastro.itens, v.codigo, atual) ? 'Já existe uma pasta com este código.' : '',
      })}
      descrever={(p) => `a pasta "${p.descricao}"`}
    />
  )
}

export default AbaPastas
