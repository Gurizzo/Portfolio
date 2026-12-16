import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { beep } from '../sound.js'

export default function DemoModal({ project: p, onClose }) {
  const [loaded, setLoaded] = useState(false)
  // Las apps viejas tienen dos demos: la original (sin IA) y la actual (con IA).
  const tieneComparacion = Boolean(p.gifSinIa)
  const [sinIa, setSinIa] = useState(false)
  const version = sinIa
    ? { gif: p.gifSinIa, demo: p.demoSinIa, download: p.downloadSinIa, code: p.legacy || p.code }
    : { gif: p.gif, demo: p.demo, download: p.download, code: p.code }

  const elegirVersion = (valor) => {
    if (valor === sinIa) return
    beep('select')
    setLoaded(false)
    setSinIa(valor)
  }
  const closeBtn = useRef(null)
  const comandoInstalar = useRef(null)
  // '' = sin tocar, 'copiado' = ya está en el portapapeles, 'seleccionado' = quedó marcado para Ctrl+C.
  const [estadoCopia, setEstadoCopia] = useState('')

  const copiarInstalacion = async () => {
    beep('coin')
    try {
      await navigator.clipboard.writeText(p.instalar)
      setEstadoCopia('copiado')
    } catch {
      // Sin permiso de portapapeles: se selecciona el comando para copiarlo con Ctrl+C.
      const seleccion = window.getSelection()
      const rango = document.createRange()
      rango.selectNodeContents(comandoInstalar.current)
      seleccion.removeAllRanges()
      seleccion.addRange(rango)
      setEstadoCopia('seleccionado')
    }
  }

  useEffect(() => {
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`arcade-cabinet border-${p.color}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Demo de ${p.title}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cabinet-head">
          <span className={`neon-${p.color}`}>{p.title}</span>
          <button ref={closeBtn} className="btn close-btn" onClick={onClose} aria-label="Cerrar demo">
            ✕
          </button>
        </div>

        {tieneComparacion && (
          <div className="cabinet-versiones" role="group" aria-label="Versión de la demo">
            <button
              className={`btn${sinIa ? ' btn-primary' : ''}`}
              aria-pressed={sinIa}
              onClick={() => elegirVersion(true)}
            >
              SIN IA
            </button>
            <button
              className={`btn${sinIa ? '' : ' btn-primary'}`}
              aria-pressed={!sinIa}
              onClick={() => elegirVersion(false)}
            >
              CON IA
            </button>
          </div>
        )}

        <div className="cabinet-screen">
          {!loaded && <span className="loading blink">LOADING...</span>}
          <img
            key={version.gif}
            src={version.gif}
            alt={`Demo animada de ${p.title}${tieneComparacion ? (sinIa ? ' (sin IA)' : ' (con IA)') : ''}`}
            onLoad={() => setLoaded(true)}
            style={{ opacity: loaded ? 1 : 0 }}
          />
        </div>

        {p.instalar && !sinIa && (
          <div className="cabinet-instalar">
            <code ref={comandoInstalar}>{p.instalar}</code>
            <button className="btn btn-primary" onClick={copiarInstalacion}>
              {{ copiado: '✓ COPIADO', seleccionado: 'CTRL+C' }[estadoCopia] || 'COPIAR'}
            </button>
          </div>
        )}

        <div className="cabinet-actions">
          {version.download && (
            <a className="btn btn-primary" href={version.download} onClick={() => beep('coin')}>
              ⬇ DESCARGAR {p.downloadLabel || 'APK'}
            </a>
          )}
          <a className="btn" href={version.demo} target="_blank" rel="noreferrer" onClick={() => beep('select')}>
            {p.etiquetaDemo || 'VER RELEASE'}
          </a>
          {version.code ? (
            <a className="btn" href={version.code} target="_blank" rel="noreferrer" onClick={() => beep('select')}>
              {'</>'} CODE
            </a>
          ) : p.contacto && (
            <a className="btn btn-contacto" href={p.contacto} target="_blank" rel="noreferrer" onClick={() => beep('select')}>
              ✉ CONTACTO
            </a>
          )}
        </div>
        <p className="cabinet-hint">ESC PARA SALIR</p>
      </div>
    </div>,
    document.body,
  )
}
