# 👾 Portfolio arcade · Gustavo Rizzo

Portfolio personal con estilo arcade retro, hecho con React + Vite.

**Ver online:** https://gurizzo.github.io/Portfolio/

## Desarrollo

```bash
npm install
npm run dev
npm test      # pruebas (Vitest)
```

Todo el contenido (datos, habilidades, proyectos, experiencia) está en `src/data.js`.

Cada push a `main` se publica automáticamente en GitHub Pages (`.github/workflows/deploy.yml`).

> Truco: prueba el código Konami ↑↑↓↓←→←→BA

## Temas por fiestas

El portfolio cambia solo de tema según la fecha de Montevideo (`America/Montevideo`). Fuera de estas fechas se ve el tema clásico.

| Tema | `?tema=` | Fechas (inclusive) | Qué cambia |
|---|---|---|---|
| Navidad y Año Nuevo | `navidad` | 1/12 al 6/1 | Nieve en lugar de estrellas, rojo y verde, guirnalda de luces |
| Halloween | `halloween` | 24/10 al 1/11 | Calabazas y murciélagos, naranja y violeta |
| Carnaval | `carnaval` | Las 2 semanas anteriores al martes de Carnaval, incluido ese martes | Papel picado, colores de murga y candombe |
| Turismo y Pascuas | `pascuas` | Del lunes al domingo de Pascua | Huevos de Pascua escondidos en las secciones: cada uno suma 500 puntos |
| Día del Gato | `dia-del-gato` | 7/8 al 9/8 | Huellitas de gato que cruzan la pantalla |
| Noche de la Nostalgia | `nostalgia` | 23/8 al 25/8 | Bola de disco y neón de los 70 y 80 |
| Clásico | `clasico` | El resto del año | El tema arcade de siempre |

El martes de Carnaval cae 47 días antes del domingo de Pascua, que se calcula con el algoritmo de Pascua gregoriano, sin dependencias.

### Forzar un tema

Para probar o mostrar un tema en cualquier fecha, agregá `?tema=` a la dirección. Por ejemplo: https://gurizzo.github.io/Portfolio/?tema=halloween

`?tema=clasico` muestra el tema de siempre aunque haya una fiesta. Un valor desconocido se ignora.

### Dónde está cada cosa

- `src/fiestas.js`: qué tema corresponde a cada fecha. Sus pruebas están en `src/fiestas.test.js`.
- `src/particulas.js`: las partículas de cada tema, dibujadas en el canvas de `Starfield`.
- `src/index.css`, sección «Temas por fiestas»: los colores de cada tema (cambia las variables de `:root`), la guirnalda, la bola de disco y los huevos.

Las partículas no reciben clics y no generan scroll horizontal. En el celular salen menos, para que no pese. Con `prefers-reduced-motion` quedan quietas y se apagan las animaciones.
