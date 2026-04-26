# Codex Arcana

> **Ludoteca Cultural** — Donde los juegos se convierten en historias.

Landing page inmersiva para una ludoteca con estética de códice medieval, grabados antiguos y pergamino.

**[Ver demo →](https://turuyu.github.io/codex-arcana/)**

---

## Vista previa

![Codex Arcana Preview](https://img.shields.io/badge/Estilo-Medieval--Codex-5a3e2b?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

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

- **Sin dependencias de build** — HTML, CSS y JS puros, sin frameworks ni bundlers
- **Sin assets externos** — Todos los iconos e ilustraciones son SVG inline
- **Textura de pergamino** — Generada con SVG `feTurbulence` como overlay CSS
- **Animaciones CSS puras** — Float, shimmer, glow, scroll reveal
- **IntersectionObserver** — Reveal on scroll con stagger delays
- **Parallax sutil** — Elementos flotantes del hero responden al scroll
- **Responsive** — 3 breakpoints: `1024px`, `768px`, `480px`
- **Accesible** — `prefers-reduced-motion`, semántica HTML, `aria-labels`
- **Navegación móvil** — Menú fullscreen con backdrop blur
- **Active nav highlighting** — La sección visible resalta su enlace en la navegación

---

## Estructura del proyecto

```
codex-arcana/
├── index.html          # Estructura HTML completa
├── css/
│   └── styles.css      # ~1,750 líneas — Design tokens, componentes, animaciones
├── js/
│   └── main.js         # ~100 líneas — Nav, scroll reveal, parallax, smooth scroll
└── README.md           # Documentación del proyecto
```

---

## Cómo usar

### Local

```bash
# Clonar el repositorio
git clone https://github.com/Turuyu/codex-arcana.git
cd codex-arcana

# Abrir directamente en el navegador
open index.html
```

### GitHub Pages

El proyecto está listo para desplegarse en GitHub Pages:

1. Ir a **Settings → Pages** en el repositorio
2. Seleccionar la rama `main` como source
3. La página estará disponible en `https://turuyu.github.io/codex-arcana/`

---

## Migración a React / Next.js + Tailwind

Para llevar este diseño a un stack moderno:

1. **Extraer componentes:** `Nav`, `Hero`, `ServiceCard`, `GalleryItem`, `ProductCard`, `EventCard`, `LocationSection`, `Footer`
2. **Tailwind config:** Mapear las CSS custom properties a `theme.extend.colors` y `theme.extend.fontFamily`
3. **Imágenes:** Reemplazar los placeholders SVG por imágenes reales manteniendo los overlays y marcos ornamentales
4. **Mapa:** Insertar iframe de Google Maps en `.location__map`
5. **Datos:** Conectar eventos y productos a un CMS o API

---

## Licencia

Este proyecto es de uso libre para fines educativos y de demostración.

---

<div align="center">

**Codex Arcana** — MMXXV

*Donde los juegos se convierten en historias*

</div>
