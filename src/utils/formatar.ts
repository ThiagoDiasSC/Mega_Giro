// Formatação padrão (pt-BR) usada nas telas novas

const numero = new Intl.NumberFormat('pt-BR')
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarNumero = (valor: number) => numero.format(valor)

export const formatarMoeda = (valor: number) => moeda.format(valor)

// Aceita "AAAA-MM-DD" ou ISO completo; datas sem hora não sofrem ajuste de fuso
function paraData(valor: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(valor) ? new Date(`${valor}T00:00:00`) : new Date(valor)
}

export const formatarData = (valor: string) => paraData(valor).toLocaleDateString('pt-BR')

export const formatarDataHora = (valor: string) =>
  paraData(valor).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
