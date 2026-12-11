import { useEffect, useRef } from 'react'
import { MODOS_DE_PARTICULAS } from '../particulas.js'

// Fondo animado: estrellas en el tema clásico, o las partículas del tema de la fiesta.
export default function Starfield({ tema = 'clasico' }) {
  const canvas = useRef(null)

  useEffect(() => {
    const c = canvas.current
    const ctx = c.getContext('2d')
    const modo = MODOS_DE_PARTICULAS[tema] || MODOS_DE_PARTICULAS.clasico
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf
    let estado

    const dibujar = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      ctx.textBaseline = 'middle'
      modo.dibujar(ctx, estado)
      ctx.globalAlpha = 1
    }

    const resize = () => {
      c.width = window.innerWidth
      c.height = window.innerHeight
      estado = modo.crear(c.width, c.height)
      // Con movimiento reducido se dibuja una sola vez, quieto.
      if (reduce) dibujar()
    }

    const draw = () => {
      modo.mover(estado, c.width, c.height)
      dibujar()
      raf = requestAnimationFrame(draw)
    }

    resize()
    if (!reduce) draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [tema])

  return <canvas ref={canvas} className="starfield" aria-hidden="true" />
}
