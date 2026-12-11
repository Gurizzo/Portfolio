// ✏️ Edita este archivo con tu información real.

export const player = {
  name: 'GUSTAVO RIZZO',
  tag: 'P1',
  role: 'Full Stack Developer',
  level: new Date().getFullYear() - 2020, // años como developer (desde oct. 2020)
  location: 'Montevideo, Uruguay',
  bio: 'Full Stack Developer en Equifax y Analista Programador por la Universidad ORT Uruguay. Trabajo con C#/.NET y SQL, hago frontends en React, apps Android en Kotlin, y estoy certificado en IA por Google.',
  avatar: '👾',
  // Foto en pixel art (60×60, fondo transparente) que reemplaza al emoji; está en public/.
  fotoPixelArt: 'avatar-jugador.png',
  fotoAlt: 'Gustavo Rizzo en pixel art',
  email: 'gustavodanielrizzocolman@gmail.com',
  socials: [
    { label: 'LINKEDIN', url: 'https://www.linkedin.com/in/grizzouy/' },
    { label: 'GITHUB', url: 'https://github.com/Gurizzo' },
  ],
}

// Valores de 0 a 100 estimados a partir de tu experiencia y de tus repos de GitHub
// (cantidad de código, proyectos y qué tan recientes son). note = la evidencia.
export const stats = [
  { name: 'C# / .NET', value: 92, color: 'cyan', note: '10 repos · Equifax · Gosocket' },
  { name: 'SQL', value: 85, color: 'green', note: 'SQL Server · PostgreSQL · T-SQL' },
  { name: 'JAVASCRIPT / REACT', value: 78, color: 'yellow', note: '10 repos · React + Vite' },
  { name: 'KOTLIN / ANDROID', value: 75, color: 'pink', note: '3 apps publicadas en 2026' },
  { name: 'HTML / CSS', value: 75, color: 'cyan', note: '12 repos' },
  { name: 'JAVA / SPRING BOOT', value: 60, color: 'green', note: '4 repos' },
  { name: 'IA GENERATIVA', value: 60, color: 'pink', note: 'Google AI Professional' },
  { name: 'PYTHON', value: 45, color: 'yellow', note: 'Coursera · scripts de mapas en GPS-Uruguay' },
]

export const powerUps = [
  'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'Swagger', 'React Router', 'Vite',
  'Android Auto', 'MapLibre', 'Spring Boot', 'GitHub Actions', 'Git', 'GeneXus',
]

// Certificaciones (de LinkedIn). url opcional: enlace a la credencial.
export const trophies = [
  {
    icon: '🤖',
    title: 'GOOGLE AI PROFESSIONAL',
    issuer: 'Google · Coursera',
    date: 'JUL 2026',
    color: 'yellow',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/FPCVA0F4T0RN',
  },
  {
    icon: '✨',
    title: 'GOOGLE AI ESSENTIALS',
    issuer: 'Google · Coursera',
    date: 'ABR 2026',
    color: 'cyan',
    url: 'https://www.coursera.org/account/accomplishments/specialization/NJAX1SP9XPUI',
  },
  { icon: '🐍', title: 'PYTHON DATA STRUCTURES', issuer: 'Coursera', date: 'SEP 2020', color: 'green', url: 'https://www.coursera.org/account/accomplishments/certificate/9E95YKGSGRH5' },
  { icon: '🐍', title: 'PROGRAMMING FOR EVERYBODY (PYTHON)', issuer: 'Coursera', date: 'AGO 2020', color: 'green', url: 'https://www.coursera.org/account/accomplishments/certificate/STN5JHLKHUE9' },
  { icon: '🎓', title: 'ANALISTA GENEXUS FOR STUDENTS V15', issuer: 'GeneXus', date: 'DIC 2017', color: 'pink' },
]

// Campos de cada proyecto:
//   demo: URL de la demo (web o página del Release). Vacío → el botón lleva al repo.
//   gif:  GIF de la demo; si está, PLAY abre el visor arcade dentro del portfolio.
//   download: descarga directa (APK, ZIP…). downloadLabel: texto del botón (por defecto 'APK').
//   kind: 'android' | 'windows' | 'web' → etiqueta de la tarjeta.
//   legacy: rama con el código original, escrito sin IA (apps anteriores a 2026).
//           Si está, la tarjeta muestra el botón «CÓDIGO ORIGINAL (SIN IA)».
//   gifSinIa: GIF de la versión original, sin IA. Si está, el visor de PLAY deja elegir
//             «SIN IA» / «CON IA»; en «SIN IA» usa demoSinIa (página del Release sin IA),
//             downloadSinIa (descarga de esa versión) y legacy como código.
export const projects = [
  {
    title: 'LIBERADOR ONEDRIVE',
    description: 'App de escritorio y servicio de Windows que mueven automáticamente los clips y capturas de Xbox fuera de OneDrive para liberar espacio. Incluye modo demo.',
    tech: ['C#', 'WPF', '.NET 10'],
    difficulty: 4,
    color: 'cyan',
    kind: 'windows',
    demo: 'https://github.com/Gurizzo/Liberador-OneDrive/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Liberador-OneDrive/main/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Liberador-OneDrive/releases/download/v1.0.0/LiberadorOneDrive-v1.0.0-win-x64.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/Liberador-OneDrive',
  },
  {
    title: 'VIGIA GATUNO',
    description: 'App de escritorio que vigila varias cámaras IP de la red local (las encuentra sola con ONVIF), las muestra en vivo en mosaico, detecta al gato con YOLOX y avisa por Telegram con foto y la cámara que lo vio. Incluye modo demo.',
    tech: ['Python', 'OpenCV', 'YOLOX', 'ONVIF', 'Telegram'],
    difficulty: 4,
    color: 'pink',
    kind: 'windows',
    demo: 'https://github.com/Gurizzo/Vigia-gatuno/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Vigia-gatuno/main/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Vigia-gatuno/releases/download/v1.1.0/VigiaGatuno-v1.1.0-win64.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/Vigia-gatuno',
  },
  {
    title: 'UYPS · GPS URUGUAY',
    description: 'Navegador GPS sin conexión para Uruguay, en el teléfono y en Android Auto: rutas giro a giro con voz, sentidos de calles, prohibiciones de giro, vista 3D y búsqueda de lugares cercanos.',
    tech: ['Kotlin', 'Android Auto', 'OpenStreetMap'],
    difficulty: 5,
    color: 'green',
    kind: 'android',
    demo: 'https://github.com/Gurizzo/GPS-Uruguay/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/GPS-Uruguay/main/docs/demo.gif',
    download: 'https://github.com/Gurizzo/GPS-Uruguay/releases/download/v1.2.0/UYPS-1.2.0.apk',
    code: 'https://github.com/Gurizzo/GPS-Uruguay',
  },
  {
    title: 'SUDOKU GATITOS',
    description: 'Sudoku para Android sin anuncios con 9 gatitos: 4 dificultades, vidas, notas, pistas, tablero más grande y aviso de actualización. Tema propio en las fiestas de Uruguay: Navidad, Halloween, Carnaval, Turismo, Día del Gato y Nostalgia.',
    tech: ['Kotlin', 'Android', 'Juego'],
    difficulty: 3,
    color: 'pink',
    kind: 'android',
    demo: 'https://github.com/Gurizzo/Sudoku-gatitos/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Sudoku-gatitos/main/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Sudoku-gatitos/releases/download/v1.2.0/SudokuGatitos-1.2.0-release.apk',
    code: 'https://github.com/Gurizzo/Sudoku-gatitos',
  },
  {
    title: 'REPORTE BASURA',
    description: 'App Android para reportar basura fuera del contenedor: saca una foto, guarda la dirección y coordenadas GPS y la envía por WhatsApp. APK de ~60 KB, sin librerías.',
    tech: ['Kotlin', 'Android', 'GPS'],
    difficulty: 4,
    color: 'yellow',
    kind: 'android',
    demo: 'https://github.com/Gurizzo/Reporte-basura/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Reporte-basura/main/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Reporte-basura/releases/download/v1.1-demo/reporte-basura-demo-1.1.apk',
    code: 'https://github.com/Gurizzo/Reporte-basura',
  },
  {
    title: 'QUITA-NODOS 3000',
    description: 'App de escritorio que quita nodos de muchos XML a la vez. La 2.0 suma perfiles por carpeta, un servicio de Windows que procesa cada XML apenas llega y un selector de nodos desde un XML de ejemplo.',
    tech: ['C#', '.NET 10', 'WPF-UI', 'Windows Service'],
    difficulty: 4,
    color: 'cyan',
    kind: 'windows',
    demo: 'https://github.com/Gurizzo/Quita-nodos-3000/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Quita-nodos-3000/master/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Quita-nodos-3000/releases/download/v2.0.0/QuitaNodos3000-v2.0.0.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/Quita-nodos-3000',
    legacy: 'https://github.com/Gurizzo/Quita-nodos-3000/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/Quita-nodos-3000/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/Quita-nodos-3000/master/docs/demo-sin-ia.gif',
    downloadSinIa: 'https://github.com/Gurizzo/Quita-nodos-3000/releases/download/sin-ia/QuitaNodos3000-sin-ia.zip',
  },
  {
    title: 'UNIR PDFS DRIVE',
    description: 'App de consola para Windows que junta los comprobantes PDF de una carpeta (por ejemplo, de Google Drive) en un solo PDF por mes, para imprimir uno solo.',
    tech: ['C#', '.NET Framework', 'PDF'],
    difficulty: 3,
    color: 'pink',
    kind: 'windows',
    demo: 'https://github.com/Gurizzo/Unir-PDFs-Drive/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Unir-PDFs-Drive/master/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Unir-PDFs-Drive/releases/download/v1.0.1/UnirPdfsDrive-v1.0.1.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/Unir-PDFs-Drive',
    legacy: 'https://github.com/Gurizzo/Unir-PDFs-Drive/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/Unir-PDFs-Drive/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/Unir-PDFs-Drive/master/docs/demo-sin-ia.gif',
    downloadSinIa: 'https://github.com/Gurizzo/Unir-PDFs-Drive/releases/download/sin-ia/UnirPdfsDrive-sin-ia.zip',
  },
  {
    title: 'PORTLOG',
    description: 'Proyecto obligatorio de Programación 3 de la ORT (2020): gestión de importaciones y depósito para una empresa portuaria.',
    tech: ['ASP.NET MVC', 'WCF', 'SQL Server'],
    difficulty: 3,
    color: 'green',
    demo: 'https://github.com/Gurizzo/PortLog/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/PortLog/master/docs/demo.gif',
    download: 'https://github.com/Gurizzo/PortLog/releases/download/v1.0.0/PortLog-con-ia.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/PortLog',
    legacy: 'https://github.com/Gurizzo/PortLog/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/PortLog/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/PortLog/master/docs/demo-sin-ia.gif',
    downloadSinIa: 'https://github.com/Gurizzo/PortLog/releases/download/sin-ia/PortLog-sin-ia.zip',
  },
  {
    title: 'PORTLOG V2',
    description: 'Proyecto obligatorio de la ORT: aplicación web con persistencia en base de datos mediante Entity Framework.',
    tech: ['ASP.NET', 'C#', 'Entity Framework'],
    difficulty: 3,
    color: 'yellow',
    demo: 'https://github.com/Gurizzo/PortLogV2/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/PortLogV2/master/docs/demo.gif',
    download: 'https://github.com/Gurizzo/PortLogV2/releases/download/v1.0.0/PortLogV2-con-ia.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/PortLogV2',
    legacy: 'https://github.com/Gurizzo/PortLogV2/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/PortLogV2/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/PortLogV2/master/docs/demo-sin-ia.gif',
    downloadSinIa: 'https://github.com/Gurizzo/PortLogV2/releases/download/sin-ia/PortLogV2-sin-ia.zip',
  },
  {
    title: 'WEATHER APP',
    description: 'App del clima hecha para practicar React.',
    tech: ['React', 'JavaScript', 'CSS'],
    difficulty: 2,
    color: 'green',
    demo: 'https://github.com/Gurizzo/Weather_App/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Weather_App/master/docs/demo.gif',
    code: 'https://github.com/Gurizzo/Weather_App',
    legacy: 'https://github.com/Gurizzo/Weather_App/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/Weather_App/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/Weather_App/master/docs/demo-sin-ia.gif',
  },
  {
    title: 'TIENDA',
    description: 'Tienda online hecha en un taller de front end (2020): login, catálogo con buscador y carrito de compras.',
    tech: ['React', 'React Router', 'React Bootstrap'],
    difficulty: 2,
    color: 'cyan',
    demo: 'https://github.com/Gurizzo/Tienda/releases/latest',
    gif: 'https://raw.githubusercontent.com/Gurizzo/Tienda/master/docs/demo.gif',
    download: 'https://github.com/Gurizzo/Tienda/releases/download/v1.0.0/tienda-v1.0.0-build.zip',
    downloadLabel: 'ZIP',
    code: 'https://github.com/Gurizzo/Tienda',
    legacy: 'https://github.com/Gurizzo/Tienda/tree/codigo-sin-ia-legacy',
    demoSinIa: 'https://github.com/Gurizzo/Tienda/releases/tag/sin-ia',
    gifSinIa: 'https://raw.githubusercontent.com/Gurizzo/Tienda/master/docs/demo-sin-ia.gif',
    downloadSinIa: 'https://github.com/Gurizzo/Tienda/releases/download/sin-ia/tienda-sin-ia-build.zip',
  },
]

export const highScores = [
  { rank: '1ST', score: '2022 – HOY', name: 'EQUIFAX', role: 'Full Stack Developer' },
  { rank: '2ND', score: '2020 – 2022', name: 'GOSOCKET', role: 'Full Stack Developer' },
  { rank: '3RD', score: '2018 – 2022', name: 'UNIVERSIDAD ORT', role: 'Analista Programador' },
  { rank: '4TH', score: '2017', name: 'GENEXUS', role: 'Analista GeneXus for Students' },
]
