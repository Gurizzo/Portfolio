import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { beep } from '../sound.js'

const PUNTOS_POR_HUEVO = 500
const ESQUINAS = ['arriba-derecha', 'abajo-izquierda', 'abajo-derecha', 'arriba-izquierda']
const COLORES = ['rosa', 'celeste', 'amarillo', 'verde', 'lila']

// Tema de Turismo: un huevo de Pascua escondido en una esquina de cada sección.
// Al hacerle clic suma puntos y desaparece.
export default function HuevosDePascua({ onEncontrar }) {
  const [secciones, setSecciones] = useState([])
  const [encontrados, setEncontrados] = useState(() => new Set())

  useEffect(() => {
    setSecciones([...document.querySelectorAll('main section[id]')])
  }, [])

  const encontrar = (id) => {
    if (encontrados.has(id)) return
    setEncontrados((anteriores) => new Set(anteriores).add(id))
    beep('coin')
    onEncontrar(PUNTOS_POR_HUEVO)
  }

  return secciones.map((seccion, i) =>
    encontrados.has(seccion.id)
      ? null
      : createPortal(
          <button
            type="button"
            className={`huevo huevo-${ESQUINAS[i % ESQUINAS.length]} huevo-${COLORES[i % COLORES.length]}`}
            title="¡Encontraste un huevo de Pascua!"
            aria-label={`Huevo de Pascua escondido: +${PUNTOS_POR_HUEVO} puntos`}
            onClick={() => encontrar(seccion.id)}
          />,
          seccion,
          seccion.id,
        ),
  )
}
