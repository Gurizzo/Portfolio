// Partículas de fondo de cada tema, dibujadas en el canvas de Starfield.
// Cada modo tiene crear(ancho, alto) → estado, mover(estado, ancho, alto) y dibujar(ctx, estado).
// La cantidad depende del área de la pantalla y tiene tope, para que el celular ande liviano.

const azar = (min, max) => min + Math.random() * (max - min)
const elegir = (lista) => lista[Math.floor(Math.random() * lista.length)]
const cantidad = (ancho, alto, areaPorParticula, tope) =>
  Math.min(tope, Math.floor((ancho * alto) / areaPorParticula))

// ---------- Estrellas (tema clásico y Pascuas) ----------
function crearEstrellas(colores, areaPorEstrella = 9000) {
  return {
    crear: (ancho, alto) =>
      Array.from({ length: cantidad(ancho, alto, areaPorEstrella, 400) }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        s: Math.random() < 0.85 ? 2 : 3,
        v: 0.2 + Math.random() * 1.2,
        color: elegir(colores),
      })),
    mover: (estrellas, ancho, alto) => {
      for (const st of estrellas) {
        st.y += st.v
        if (st.y > alto) { st.y = 0; st.x = Math.random() * ancho }
      }
    },
    dibujar: (ctx, estrellas) => {
      for (const st of estrellas) {
        ctx.fillStyle = st.color
        ctx.globalAlpha = 0.35 + st.v / 2.5
        ctx.fillRect(Math.round(st.x), Math.round(st.y), st.s, st.s)
      }
    },
  }
}

// ---------- Nieve (Navidad) ----------
const nieve = {
  crear: (ancho, alto) =>
    Array.from({ length: cantidad(ancho, alto, 7000, 260) }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      tamanio: elegir([2, 2, 3, 4]),
      v: azar(0.3, 1.1),
      fase: Math.random() * Math.PI * 2,
    })),
  mover: (copos, ancho, alto) => {
    for (const c of copos) {
      c.fase += 0.02
      c.y += c.v
      c.x += Math.sin(c.fase) * 0.4
      if (c.y > alto) { c.y = -4; c.x = Math.random() * ancho }
    }
  },
  dibujar: (ctx, copos) => {
    ctx.fillStyle = '#ffffff'
    for (const c of copos) {
      ctx.globalAlpha = 0.45 + c.v / 2.4
      ctx.fillRect(Math.round(c.x), Math.round(c.y), c.tamanio, c.tamanio)
    }
  },
}

// ---------- Emojis que se mueven (calabazas y murciélagos) ----------
function dibujarEmoji(ctx, emoji, x, y, tamanio, alfa) {
  ctx.globalAlpha = alfa
  ctx.font = `${tamanio}px serif`
  ctx.fillText(emoji, x, y)
}

const halloween = {
  crear: (ancho, alto) => ({
    murcielagos: Array.from({ length: cantidad(ancho, alto, 90000, 12) }, () => ({
      x: Math.random() * ancho,
      y: azar(0.05, 0.7) * alto,
      base: 0,
      v: azar(0.6, 1.6) * elegir([1, -1]),
      fase: Math.random() * Math.PI * 2,
      tamanio: azar(18, 30),
    })).map((m) => ({ ...m, base: m.y })),
    calabazas: Array.from({ length: cantidad(ancho, alto, 140000, 8) }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      v: azar(0.15, 0.4),
      tamanio: azar(22, 34),
    })),
  }),
  mover: ({ murcielagos, calabazas }, ancho, alto) => {
    for (const m of murcielagos) {
      m.fase += 0.06
      m.x += m.v
      m.y = m.base + Math.sin(m.fase) * 14
      if (m.x > ancho + 40) m.x = -40
      if (m.x < -40) m.x = ancho + 40
    }
    for (const c of calabazas) {
      c.y -= c.v
      if (c.y < -40) { c.y = alto + 40; c.x = Math.random() * ancho }
    }
  },
  dibujar: (ctx, { murcielagos, calabazas }) => {
    for (const c of calabazas) dibujarEmoji(ctx, '🎃', c.x, c.y, c.tamanio, 0.55)
    for (const m of murcielagos) dibujarEmoji(ctx, '🦇', m.x, m.y, m.tamanio, 0.8)
  },
}

// ---------- Papel picado (Carnaval) ----------
const COLORES_MURGA = ['#26c6ff', '#ff3d7f', '#ffcc00', '#00e676', '#ffffff', '#b04dff', '#ff7a1a']
const carnaval = {
  crear: (ancho, alto) =>
    Array.from({ length: cantidad(ancho, alto, 6500, 200) }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      ancho: azar(6, 11),
      alto: azar(4, 7),
      v: azar(0.5, 1.5),
      giro: Math.random() * Math.PI,
      vGiro: azar(-0.08, 0.08),
      fase: Math.random() * Math.PI * 2,
      color: elegir(COLORES_MURGA),
    })),
  mover: (papeles, ancho, alto) => {
    for (const p of papeles) {
      p.fase += 0.03
      p.y += p.v
      p.x += Math.sin(p.fase) * 0.6
      p.giro += p.vGiro
      if (p.y > alto + 10) { p.y = -10; p.x = Math.random() * ancho }
    }
  },
  dibujar: (ctx, papeles) => {
    ctx.globalAlpha = 0.85
    for (const p of papeles) {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.giro)
      ctx.fillStyle = p.color
      // El coseno del giro "aplana" el papel, como si diera vueltas en el aire.
      ctx.fillRect(-p.ancho / 2, -p.alto / 2, p.ancho, p.alto * Math.max(0.2, Math.abs(Math.cos(p.giro * 2))))
      ctx.restore()
    }
  },
}

// ---------- Huellitas de gato (Día del Gato) ----------
function nuevoGato(ancho, alto) {
  const deIzquierda = Math.random() < 0.5
  return {
    x: deIzquierda ? -30 : ancho + 30,
    y: azar(0.1, 0.9) * alto,
    angulo: (deIzquierda ? 0 : Math.PI) + azar(-0.35, 0.35),
    paso: 0,
    espera: 0,
  }
}

function dibujarHuellita(ctx, x, y, angulo, alfa) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angulo + Math.PI / 2)
  ctx.scale(1.3, 1.3)
  ctx.globalAlpha = alfa
  ctx.fillStyle = '#ffb347'
  ctx.beginPath()
  ctx.ellipse(0, 3, 5, 4, 0, 0, Math.PI * 2)
  ctx.fill()
  for (const [dx, dy] of [[-5, -3], [-2, -6], [2, -6], [5, -3]]) {
    ctx.beginPath()
    ctx.arc(dx, dy, 1.8, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

const ESTRELLAS_DEL_GATO = crearEstrellas(['#ffffff', '#ffe08a'], 20000)

const diaDelGato = {
  crear: (ancho, alto) => {
    const gatos = Array.from({ length: ancho < 600 ? 2 : 3 }, () => nuevoGato(ancho, alto))
    // Arrancan repartidos por la pantalla, para que se vean huellas desde el principio.
    gatos.forEach((g) => { g.x = azar(0.1, 0.9) * ancho })
    const estado = { gatos, huellas: [], estrellas: ESTRELLAS_DEL_GATO.crear(ancho, alto) }
    // Se adelanta la caminata para que ya haya rastros al cargar (y con movimiento reducido).
    for (let i = 0; i < 250; i++) diaDelGato.mover(estado, ancho, alto)
    return estado
  },
  mover: (estado, ancho, alto) => {
    for (const g of estado.gatos) {
      if (g.espera > 0) { g.espera--; continue }
      g.paso++
      if (g.paso % 14 === 0) {
        // Huella izquierda y derecha, alternadas a los costados del camino.
        const lado = (g.paso / 14) % 2 === 0 ? 1 : -1
        const nx = -Math.sin(g.angulo) * 7 * lado
        const ny = Math.cos(g.angulo) * 7 * lado
        estado.huellas.push({ x: g.x + nx, y: g.y + ny, angulo: g.angulo, vida: 1 })
      }
      g.x += Math.cos(g.angulo) * 1.4
      g.y += Math.sin(g.angulo) * 1.4
      if (g.x < -40 || g.x > ancho + 40 || g.y < -40 || g.y > alto + 40) {
        Object.assign(g, nuevoGato(ancho, alto), { espera: Math.floor(azar(30, 180)) })
      }
    }
    for (const h of estado.huellas) h.vida -= 0.004
    estado.huellas = estado.huellas.filter((h) => h.vida > 0)
  },
  dibujar: (ctx, estado) => {
    ESTRELLAS_DEL_GATO.dibujar(ctx, estado.estrellas)
    for (const h of estado.huellas) dibujarHuellita(ctx, h.x, h.y, h.angulo, h.vida * 0.8)
  },
}

// ---------- Luces de la bola de disco (Noche de la Nostalgia) ----------
const COLORES_DISCO = ['#00ffd5', '#ff3ea5', '#ffa53a', '#c6ff00', '#ffffff']
const nostalgia = {
  crear: (ancho, alto) =>
    Array.from({ length: cantidad(ancho, alto, 14000, 90) }, () => ({
      radio: azar(0.15, 1.1) * Math.max(ancho, alto),
      angulo: Math.random() * Math.PI * 2,
      v: azar(0.0015, 0.004),
      tamanio: elegir([4, 5, 6]),
      color: elegir(COLORES_DISCO),
    })),
  mover: (luces) => {
    for (const l of luces) l.angulo += l.v
  },
  dibujar: (ctx, luces) => {
    // Las luces giran alrededor de la bola, colgada arriba a la derecha (ver .bola-disco en index.css).
    const cx = ctx.canvas.width - 48
    const cy = 118
    for (const l of luces) {
      const x = cx + Math.cos(l.angulo) * l.radio
      const y = cy + Math.sin(l.angulo) * l.radio * 0.9
      ctx.globalAlpha = 0.75
      ctx.fillStyle = l.color
      ctx.fillRect(Math.round(x), Math.round(y), l.tamanio, l.tamanio)
    }
  },
}

const ESTRELLAS_CLASICAS = crearEstrellas(['#ffffff', '#00f0ff', '#ff2bd6', '#ffe600'])

export const MODOS_DE_PARTICULAS = {
  clasico: ESTRELLAS_CLASICAS,
  navidad: nieve,
  halloween,
  carnaval,
  pascuas: crearEstrellas(['#ffffff', '#8ee6ff', '#ff9ad5', '#fff38a', '#a5ff9a']),
  'dia-del-gato': diaDelGato,
  nostalgia,
}
