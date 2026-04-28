# Codex Arcana

> **Ludoteca Cultural** — Donde los juegos se convierten en historias.

Landing page inmersiva para una ludoteca con estética de códice medieval, grabados antiguos y pergamino.

**[Ver demo →](https://turuyu.github.io/codex-arcana/)**

---

## Vista previa

![Codex Arcana Preview](https://img.shields.io/badge/Estilo-Medieval--Codex-5a3e2b?style=for-the-badge)
![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## Descripción

**Codex Arcana** es una landing page de una sola página diseñada para una ludoteca cultural enfocada en juegos de rol, juegos de mesa, cartas TCG, galería de arte y venta de productos especializados.

El diseño emula la estética de un antiguo códice manuscrito: pergaminos, tintas sepia, ornamentos grabados y tipografía medieval, creando una experiencia inmersiva que transporta al visitante a un mundo de fantasía narrativa.

---

## Secciones

| Sección | Descripción |
|---------|-------------|
| **Hero** | Emblema animado con elementos flotantes (pluma, brújula, engranaje, llave, pergamino, corona) y CTA principal |
| **Servicios** | Grid de 5 tarjetas tipo pergamino: RPG, Juegos de Mesa, TCG, Galería de Arte, Tienda |
| **Experiencia** | Layout editorial con dropcap decorativo, cita y ilustración SVG de castillo medieval |
| **Galería** | Grid asimétrico de artworks con overlay hover y títulos |
| **Tienda** | Cards de productos destacados con precios y categorías |
| **Eventos** | Lista de próximas partidas con fechas, horarios y plazas disponibles |
| **Ubicación** | Mapa estilizado con filtro sepia + información de contacto |
| **Footer** | Navegación, redes sociales y sello decorativo circular |

---

## Dirección artística

### Paleta de colores

| Color | Hex | Uso |
|-------|-----|-----|
| Pergamino claro | `#faf5eb` | Fondos de cards |
| Pergamino | `#f5ecd9` | Fondo principal |
| Pergamino medio | `#e8dcc7` | Secciones alternas |
| Tinta | `#5a3e2b` | Texto principal |
| Tinta oscura | `#3a2418` | Títulos, footer |
| Rojo acento | `#8b2f2f` | CTAs, iconos, énfasis |
| Dorado envejecido | `#c2a878` | Bordes ornamentales, separadores |

### Tipografía

| Rol | Fuente | Fuente de Google |
|-----|--------|-----------------|
| Display | Cinzel Decorative | [Link](https://fonts.google.com/specimen/Cinzel+Decorative) |
| Body | Crimson Pro | [Link](https://fonts.google.com/specimen/Crimson+Pro) |
| Accent | MedievalSharp | [Link](https://fonts.google.com/specimen/MedievalSharp) |

### Inspiración visual

- Manuscritos medievales iluminados
- Bestiarios ilustrados del siglo XII-XV
- Mapas antiguos (portulanos, cartas náuticas)
- Grabados en xilografía y tinta
- Elementos steampunk ligeros (relojes, brújulas, mecanismos)

---

## Características técnicas

- **Astro** — SSG con islas de interactividad, HTML estático sin JS innecesario
- **TypeScript** — Tipado en componentes y datos (JSON imports)
- **Sin dependencias de build** — Solo Astro, sin frameworks UI adicionales
- **Sin assets externos** — Todos los iconos e ilustraciones son SVG inline
- **Textura de pergamino** — Generada con SVG `feTurbulence` como overlay CSS
- **Animaciones CSS puras** — Float, shimmer, glow, scroll reveal
- **IntersectionObserver** — Reveal on scroll con stagger delays (graceful degradation: sin JS el contenido es visible)
- **Parallax sutil** — Elementos flotantes del hero responden al scroll
- **Responsive** — 3 breakpoints: `1024px`, `768px`, `480px`
- **Accesible** — `prefers-reduced-motion`, semántica HTML, `aria-labels`
- **Navegación móvil** — Menú fullscreen con backdrop blur
- **Active nav highlighting** — La sección visible resalta su enlace en la navegación

---

## Estructura del proyecto

```
codex-arcana/
├── astro.config.mjs      # Configuración de Astro
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración de TypeScript
├── src/
│   ├── components/       # Componentes Astro (.astro)
│   │   ├── Events.astro
│   │   ├── Experience.astro
│   │   ├── Footer.astro
│   │   ├── Gallery.astro
│   │   ├── Hero.astro
│   │   ├── Location.astro
│   │   ├── NavToggle.astro
│   │   ├── Navigation.astro
│   │   ├── SectionDivider.astro
│   │   ├── Services.astro
│   │   └── Shop.astro
│   ├── data/             # Datos JSON (productos, eventos)
│   │   ├── events.json
│   │   └── products.json
│   ├── layouts/
│   │   └── BaseLayout.astro  # Layout base con HTML shell + scripts
│   ├── pages/
│   │   └── index.astro       # Página principal
│   └── styles/
│       └── global.css        # ~1,750 líneas — Design tokens, componentes, animaciones
├── public/               # Assets estáticos
└── archive/              # Archivos previos a la migración (HTML/CSS/JS originales)
```

---

## Cómo usar

### Desarrollo local

```bash
# Clonar el repositorio
git clone https://github.com/Turuyu/codex-arcana.git
cd codex-arcana

# Instalar dependencias
npm install

# Servidor de desarrollo con hot reload
npm run dev
```

### Build para producción

```bash
npm run build
# Output en dist/ — listo para deploy estático
```

### Preview del build

```bash
npm run preview
```

### GitHub Pages

El proyecto está listo para desplegarse en GitHub Pages:

1. Ir a **Settings → Pages** en el repositorio
2. Seleccionar la rama `main` como source
3. La página estará disponible en `https://turuyu.github.io/codex-arcana/`

---

## Migración a Astro

Este proyecto fue migrado de HTML/CSS/JS vanilla a Astro. Los archivos originales se conservan en `archive/` como referencia.

### Mejoras con la migración:

1. **Componentización** — Cada sección es un componente `.astro` reutilizable
2. **Datos separados** — Productos y eventos en JSON, renderizados con `.map()`
3. **TypeScript** — Tipado en props de componentes y datos
4. **HTML estático** — Sin JS innecesario, solo el necesario para interactividad
5. **Graceful degradation** — El scroll reveal funciona con o sin JS (el contenido siempre es visible)
6. **Build optimizado** — Astro genera HTML estático con CSS/JS mínimo

---

## Licencia

Este proyecto es de uso libre para fines educativos y de demostración.

---

<div align="center">

**Codex Arcana** — MMXXV

*Donde los juegos se convierten en historias*

</div>
