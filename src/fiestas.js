// Temas por fiestas: decide qué tema visual corresponde a una fecha.
// Todo se calcula con la fecha de Montevideo (America/Montevideo) y sin dependencias.

export const TEMAS = ['navidad', 'halloween', 'carnaval', 'pascuas', 'dia-del-gato', 'nostalgia', 'clasico']

const MS_POR_DIA = 24 * 60 * 60 * 1000

// Número de día (días desde 1970) de una fecha de calendario; mes de 1 a 12.
function numeroDeDia(anio, mes, dia) {
  return Math.round(Date.UTC(anio, mes - 1, dia) / MS_POR_DIA)
}

// Domingo de Pascua (calendario gregoriano), con el algoritmo anónimo de Meeus/Jones/Butcher.
// Devuelve { anio, mes, dia } con el mes de 1 a 12.
export function calcularPascua(anio) {
  const a = anio % 19
  const b = Math.floor(anio / 100)
  const c = anio % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const mes = Math.floor((h + l - 7 * m + 114) / 31)
  const dia = ((h + l - 7 * m + 114) % 31) + 1
  return { anio, mes, dia }
}

// Fecha de calendario en Montevideo para un instante dado.
export function fechaEnMontevideo(instante = new Date()) {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Montevideo',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(instante)
  const valor = (tipo) => Number(partes.find((p) => p.type === tipo).value)
  return { anio: valor('year'), mes: valor('month'), dia: valor('day') }
}

// Tema que corresponde a una fecha de calendario { anio, mes, dia }.
export function temaDeLaFecha({ anio, mes, dia }) {
  const hoy = numeroDeDia(anio, mes, dia)
  const entre = (desdeMes, desdeDia, hastaMes, hastaDia) =>
    hoy >= numeroDeDia(anio, desdeMes, desdeDia) && hoy <= numeroDeDia(anio, hastaMes, hastaDia)

  // Navidad y Año Nuevo: del 1/12 al 6/1, cruzando el año.
  if (mes === 12 || (mes === 1 && dia <= 6)) return 'navidad'
  if (entre(10, 24, 11, 1)) return 'halloween'
  if (entre(8, 7, 8, 9)) return 'dia-del-gato'
  if (entre(8, 23, 8, 25)) return 'nostalgia'

  const pascua = calcularPascua(anio)
  const domingo = numeroDeDia(pascua.anio, pascua.mes, pascua.dia)
  // Semana de Turismo: del lunes al domingo de Pascua.
  if (hoy >= domingo - 6 && hoy <= domingo) return 'pascuas'
  // Carnaval: las 2 semanas anteriores al martes de Carnaval (47 días antes de Pascua), incluido ese martes.
  const martesDeCarnaval = domingo - 47
  if (hoy >= martesDeCarnaval - 13 && hoy <= martesDeCarnaval) return 'carnaval'

  return 'clasico'
}

// Tema a usar: el de ?tema= si es válido; si no, el de la fecha de hoy en Montevideo.
export function elegirTema(busqueda = '', instante = new Date()) {
  const forzado = new URLSearchParams(busqueda).get('tema')
  if (forzado && TEMAS.includes(forzado.toLowerCase())) return forzado.toLowerCase()
  return temaDeLaFecha(fechaEnMontevideo(instante))
}
