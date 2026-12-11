import { describe, expect, it } from 'vitest'
import { calcularPascua, elegirTema, fechaEnMontevideo, temaDeLaFecha } from './fiestas.js'

const tema = (anio, mes, dia) => temaDeLaFecha({ anio, mes, dia })

describe('calcularPascua', () => {
  it.each([
    [2000, 4, 23],
    [2008, 3, 23],
    [2011, 4, 24],
    [2019, 4, 21],
    [2024, 3, 31],
    [2025, 4, 20],
    [2026, 4, 5],
    [2027, 3, 28],
    [2038, 4, 25],
  ])('Pascua de %i es el %i/%i', (anio, mes, dia) => {
    expect(calcularPascua(anio)).toEqual({ anio, mes, dia })
  })
})

describe('Navidad y Año Nuevo (1/12 al 6/1)', () => {
  it('bordes de diciembre', () => {
    expect(tema(2026, 11, 30)).toBe('clasico')
    expect(tema(2026, 12, 1)).toBe('navidad')
    expect(tema(2026, 12, 31)).toBe('navidad')
  })
  it('cruza el año', () => {
    expect(tema(2027, 1, 1)).toBe('navidad')
    expect(tema(2027, 1, 6)).toBe('navidad')
    expect(tema(2027, 1, 7)).toBe('clasico')
  })
})

describe('Halloween (24/10 al 1/11)', () => {
  it('bordes', () => {
    expect(tema(2026, 10, 23)).toBe('clasico')
    expect(tema(2026, 10, 24)).toBe('halloween')
    expect(tema(2026, 10, 31)).toBe('halloween')
    expect(tema(2026, 11, 1)).toBe('halloween')
    expect(tema(2026, 11, 2)).toBe('clasico')
  })
})

describe('Carnaval (2 semanas hasta el martes de Carnaval, 47 días antes de Pascua)', () => {
  it.each([
    // [año, primer día (mes, día), martes de Carnaval (mes, día)]
    [2024, [1, 31], [2, 13]],
    [2025, [2, 19], [3, 4]],
    [2026, [2, 4], [2, 17]],
    [2027, [1, 27], [2, 9]],
  ])('Carnaval %i', (anio, [mesDesde, diaDesde], [mesMartes, diaMartes]) => {
    expect(tema(anio, mesDesde, diaDesde)).toBe('carnaval')
    expect(tema(anio, mesMartes, diaMartes)).toBe('carnaval')
    const antes = new Date(Date.UTC(anio, mesDesde - 1, diaDesde - 1))
    const despues = new Date(Date.UTC(anio, mesMartes - 1, diaMartes + 1))
    expect(tema(antes.getUTCFullYear(), antes.getUTCMonth() + 1, antes.getUTCDate())).toBe('clasico')
    expect(tema(despues.getUTCFullYear(), despues.getUTCMonth() + 1, despues.getUTCDate())).toBe('clasico')
  })
})

describe('Turismo y Pascuas (lunes a domingo de Pascua)', () => {
  it.each([
    // [año, lunes (mes, día), domingo de Pascua (mes, día)]
    [2024, [3, 25], [3, 31]],
    [2025, [4, 14], [4, 20]],
    [2026, [3, 30], [4, 5]],
  ])('Turismo %i', (anio, [mesLunes, diaLunes], [mesDomingo, diaDomingo]) => {
    expect(tema(anio, mesLunes, diaLunes)).toBe('pascuas')
    expect(tema(anio, mesDomingo, diaDomingo)).toBe('pascuas')
    const antes = new Date(Date.UTC(anio, mesLunes - 1, diaLunes - 1))
    const despues = new Date(Date.UTC(anio, mesDomingo - 1, diaDomingo + 1))
    expect(tema(antes.getUTCFullYear(), antes.getUTCMonth() + 1, antes.getUTCDate())).toBe('clasico')
    expect(tema(despues.getUTCFullYear(), despues.getUTCMonth() + 1, despues.getUTCDate())).toBe('clasico')
  })
})

describe('Día del Gato (7/8 al 9/8) y Noche de la Nostalgia (23/8 al 25/8)', () => {
  it('bordes del Día del Gato', () => {
    expect(tema(2026, 8, 6)).toBe('clasico')
    expect(tema(2026, 8, 7)).toBe('dia-del-gato')
    expect(tema(2026, 8, 9)).toBe('dia-del-gato')
    expect(tema(2026, 8, 10)).toBe('clasico')
  })
  it('bordes de la Nostalgia', () => {
    expect(tema(2026, 8, 22)).toBe('clasico')
    expect(tema(2026, 8, 23)).toBe('nostalgia')
    expect(tema(2026, 8, 25)).toBe('nostalgia')
    expect(tema(2026, 8, 26)).toBe('clasico')
  })
})

describe('fecha en Montevideo', () => {
  it('usa la hora de Montevideo (UTC−3), no la UTC', () => {
    // 01:00 UTC del 1/12 todavía es 30/11 en Montevideo.
    expect(fechaEnMontevideo(new Date('2026-12-01T01:00:00Z'))).toEqual({ anio: 2026, mes: 11, dia: 30 })
    expect(fechaEnMontevideo(new Date('2026-12-01T03:00:00Z'))).toEqual({ anio: 2026, mes: 12, dia: 1 })
  })
  it('elige el tema con la fecha de Montevideo', () => {
    expect(elegirTema('', new Date('2026-12-01T01:00:00Z'))).toBe('clasico')
    expect(elegirTema('', new Date('2026-12-01T03:00:00Z'))).toBe('navidad')
    expect(elegirTema('', new Date('2027-01-07T02:59:00Z'))).toBe('navidad')
    expect(elegirTema('', new Date('2027-01-07T03:00:00Z'))).toBe('clasico')
  })
})

describe('?tema= fuerza un tema', () => {
  const julio = new Date('2026-07-15T15:00:00Z')
  it.each(['navidad', 'halloween', 'carnaval', 'pascuas', 'dia-del-gato', 'nostalgia', 'clasico'])('?tema=%s', (t) => {
    expect(elegirTema(`?tema=${t}`, julio)).toBe(t)
  })
  it('clasico gana aunque sea Navidad', () => {
    expect(elegirTema('?tema=clasico', new Date('2026-12-11T15:00:00Z'))).toBe('clasico')
  })
  it('un valor desconocido se ignora', () => {
    expect(elegirTema('?tema=pirata', julio)).toBe('clasico')
    expect(elegirTema('?tema=pirata', new Date('2026-12-11T15:00:00Z'))).toBe('navidad')
  })
})
