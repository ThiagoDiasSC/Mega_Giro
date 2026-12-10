import CadastroSimples from './CadastroSimples'
import { useCadastro } from '../../hooks/useCadastro'
import { marcas, produtosRepositorio } from '../../services/cadastros'
import type { Embalagem, Produto } from '../../types/cadastros'
import { formatarMoeda, formatarNumero } from '../../utils/formatar'
import { lerNumero, numeroParaTexto } from '../../utils/numero'
import { codigoDuplicado, erroInteiroPositivo, erroPositivo } from '../../utils/validacao'

const EMBALAGENS: Embalagem[] = ['Retornável', 'Descartável']

function AbaProdutos() {
  const cadastro = useCadastro(produtosRepositorio)

  return (
    <CadastroSimples<Produto>
      cadastro={cadastro}
      nome="produto"
      placeholderBusca="Buscar por código, descrição ou marca"
      textoBusca={(p) => `${p.codigo} ${p.descricao} ${p.marca}`}
      colunas={[
        { titulo: 'Código', valor: (p) => p.codigo },
        { titulo: 'Descrição', valor: (p) => p.descricao },
        { titulo: 'Marca', valor: (p) => p.marca },
        { titulo: 'Embalagem', valor: (p) => p.embalagem },
        { titulo: 'Un./caixa', valor: (p) => formatarNumero(p.unidadesPorCaixa), num: true },
        { titulo: 'Cx./pallet', valor: (p) => formatarNumero(p.caixasPorPallet), num: true },
        { titulo: 'Fator HL', valor: (p) => p.fatorHl.toLocaleString('pt-BR', { maximumFractionDigits: 5 }), num: true },
        { titulo: 'TTV médio', valor: (p) => formatarMoeda(p.ttvMedio), num: true },
        { titulo: 'CMV', valor: (p) => formatarMoeda(p.cmv), num: true },
      ]}
      campos={() => [
        { chave: 'codigo', rotulo: 'Código', tipo: 'texto', obrigatorio: true },
        { chave: 'descricao', rotulo: 'Descrição', tipo: 'texto', obrigatorio: true, maiusculas: true },
        { chave: 'marca', rotulo: 'Marca', tipo: 'select', obrigatorio: true, opcoes: marcas.map((m) => ({ valor: m, rotulo: m })) },
        { chave: 'embalagem', rotulo: 'Embalagem', tipo: 'select', obrigatorio: true, opcoes: EMBALAGENS.map((e) => ({ valor: e, rotulo: e })) },
        { chave: 'unidadesPorCaixa', rotulo: 'Unidades por caixa', tipo: 'numero', obrigatorio: true },
        { chave: 'caixasPorPallet', rotulo: 'Caixas por pallet', tipo: 'numero', obrigatorio: true },
        { chave: 'fatorHl', rotulo: 'Fator de conversão HL', tipo: 'numero', obrigatorio: true, ajuda: 'Hectolitros por caixa.' },
        { chave: 'ttvMedio', rotulo: 'TTV médio (R$)', tipo: 'numero', obrigatorio: true },
        { chave: 'cmv', rotulo: 'CMV (R$)', tipo: 'numero', obrigatorio: true, ajuda: 'Atualizado pela importação de CMV.' },
      ]}
      paraValores={(p) => ({
        codigo: p?.codigo ?? '',
        descricao: p?.descricao ?? '',
        marca: p?.marca ?? '',
        embalagem: p?.embalagem ?? '',
        unidadesPorCaixa: numeroParaTexto(p?.unidadesPorCaixa),
        caixasPorPallet: numeroParaTexto(p?.caixasPorPallet),
        fatorHl: numeroParaTexto(p?.fatorHl),
        ttvMedio: numeroParaTexto(p?.ttvMedio),
        cmv: numeroParaTexto(p?.cmv),
      })}
      paraEntidade={(v) => ({
        codigo: v.codigo.trim(),
        descricao: v.descricao.trim(),
        marca: v.marca,
        embalagem: v.embalagem as Embalagem,
        unidadesPorCaixa: lerNumero(v.unidadesPorCaixa) ?? 0,
        caixasPorPallet: lerNumero(v.caixasPorPallet) ?? 0,
        fatorHl: lerNumero(v.fatorHl) ?? 0,
        ttvMedio: lerNumero(v.ttvMedio) ?? 0,
        cmv: lerNumero(v.cmv) ?? 0,
      })}
      validar={(v, atual) => ({
        codigo: codigoDuplicado(cadastro.itens, v.codigo, atual) ? 'Já existe um produto com este código.' : '',
        unidadesPorCaixa: erroInteiroPositivo(v.unidadesPorCaixa),
        caixasPorPallet: erroInteiroPositivo(v.caixasPorPallet),
        fatorHl: erroPositivo(v.fatorHl),
      })}
      descrever={(p) => `o produto "${p.descricao}"`}
    />
  )
}

export default AbaProdutos
