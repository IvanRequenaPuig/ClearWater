# Clearwater — Limpieza y Mantenimiento de Piscinas

![Clearwater](https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80)

**Sitio web profesional para una empresa de limpieza y mantenimiento de piscinas residenciales en Scottsdale, Arizona.**

Diseño fresco, luminoso y acuático con efectos de luz cáustica, bordes ondulados y tipografía Outfit. Todos los textos están en **español**.

---

## Autor

**Ivan Requena Puig**

---

## Stack tecnológico

| Tecnología | Versión / Uso |
|---|---|
| **React** | 19 — UI |
| **Vite** | 6 — Build tool y dev server |
| **TypeScript** | 5.6 — Tipado estático |
| **Tailwind CSS** | 4 (vía `@tailwindcss/vite`) — Estilos utilitarios |
| **Motion (Framer Motion)** | 12 — Animaciones (`motion/react`) |
| **Lucide React** | Iconos |
| **clsx** | Utilidad de clases condicionales |
| **Google Fonts** | Outfit (400 / 600 / 800) |

Sin librerías de componentes (nada de shadcn, MUI, etc.). Sin sistema de reservas ni calculadora de químicos. Los planes enlazan a teléfono y email.

---

## Cómo arrancar

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm run dev

# 3. Build de producción
npm run build

# 4. Previsualizar el build
npm run preview
```

Abre `http://localhost:5173` (puerto por defecto de Vite).

---

## Estructura del proyecto

```
clearwater-pool/
├── public/
│   └── droplet.svg          # Favicon / icono de marca
├── src/
│   ├── components/
│   │   ├── TopBar.tsx       # Barra superior de temporada
│   │   ├── Navbar.tsx       # Navegación sticky
│   │   ├── Hero.tsx         # Hero con foto + luz cáustica
│   │   ├── Plans.tsx        # Tres planes de servicio
│   │   ├── Includes.tsx     # 8 cosas de cada visita
│   │   ├── Chemistry.tsx    # Banda de química (cloro, pH, alcalinidad)
│   │   ├── Extras.tsx       # Servicios adicionales
│   │   ├── GreenRescue.tsx  # Antes / después piscina verde
│   │   ├── Seasons.tsx      # Qué hacemos por estación
│   │   ├── Reviews.tsx      # Testimonios
│   │   ├── Areas.tsx        # Zonas de servicio y horarios
│   │   ├── FinalCTA.tsx     # CTA final
│   │   ├── Footer.tsx       # Pie de página
│   │   ├── MobileCTA.tsx    # Botón sticky de llamada (móvil)
│   │   ├── Wave.tsx         # SVG de ondas para bordes de sección
│   │   └── DropletIcon.tsx  # Icono de gota
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css            # Variables CSS + Tailwind
│   └── vite-env.d.ts
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── README.md
```

Cada sección es un componente independiente para facilitar la lectura y el mantenimiento.

---

## Diseño y sistema visual

### Colores (CSS variables)

```css
--background: hsl(196, 60%, 97%);   /* cielo pálido */
--foreground: hsl(206, 44%, 16%);   /* navy profundo */
--primary:    hsl(191, 84%, 40%);   /* aqua */
--deep:       hsl(204, 62%, 24%);   /* fondo oscuro de bandas */
--muted-foreground: hsl(206, 12%, 44%);
--border:     hsl(196, 34%, 88%);
--card:       hsl(0, 0%, 100%);
```

### Tipografía

- **H1**: Outfit 800, `clamp(44px, 6vw, 88px)`, line-height 1.02, tracking -0.035em
- **H2**: Outfit 800, `clamp(30px, 3.6vw, 52px)`
- **Body**: Outfit 400, 17px, line-height 1.65
- **Labels / precios**: Outfit 600, 12px, uppercase, tracking 0.12em

### Efectos visuales

1. **Luz cáustica** en el hero  
   Tres gradientes radiales blancos con `mix-blend-mode: soft-light`, blur y animación lenta de 18 s (posición + escala) que simula la luz a través del agua.

2. **Bordes ondulados (Wave)**  
   SVG de 70 px de alto en las secciones aqua y navy. Las trayectorias superior e inferior están ligeramente desfasadas para evitar simetría.

3. **Ripple en las tarjetas de planes**  
   Al hacer hover, un resplandor radial aqua crece desde el borde inferior (400 ms).

### Animaciones (Motion)

- Bloque de texto del hero: fade-up 24 px, 0.9 s
- Tarjetas de planes: fade-up 20 px, stagger 0.1 s
- Ítems de “Qué incluye”: fade-in con stagger 0.04 s
- Figuras de química: fade-up
- Imágenes antes/después: la “después” aparece 0.5 s más tarde

---

## Secciones del sitio

| # | Sección | Descripción |
|---|---------|-------------|
| 1 | Top bar | Aviso de reservas de primavera |
| 2 | Navbar | Wordmark + enlaces + CTA “Solicitar presupuesto”. Sticky con sombra al scroll |
| 3 | Hero | Foto a 80 vh (62 vh en móvil) + capa cáustica + bloque de texto blanco |
| 4 | Planes | Quincenal / Semanal (destacado) / Apertura y cierre |
| 5 | Qué incluye | 8 ítems con iconos en grid 4 columnas (2 en móvil) |
| 6 | Química | Tres cifras grandes (cloro, pH, alcalinidad) sobre fondo navy |
| 7 | Extras | Lista de 6 servicios adicionales con precios |
| 8 | Rescate piscina verde | Antes / después + texto de proceso |
| 9 | Estaciones | Primavera · Verano · Otoño · Invierno |
| 10 | Reseñas | 3 testimonios con estrellas |
| 11 | Zonas y horarios | Pills de ciudades + horario |
| 12 | CTA final | Banda aqua con teléfono y botón |
| 13 | Footer | 4 columnas + licencia y certificaciones |

---

## Responsive

- **Móvil (< 768 px)**  
  - Hero 62 vh, texto debajo de la imagen  
  - Planes apilados (el popular primero)  
  - Ítems incluidos en 2 columnas  
  - Química en 3 filas  
  - Botón de llamada sticky en la parte inferior  
  - Navbar: wordmark + icono de teléfono  

- **Tablet**  
  - Planes siguen en 3 columnas con menos padding  
  - Ítems incluidos en 4 columnas  

- **Desktop**  
  - `max-width: 1240px`, `px-8`, `py-24` entre secciones  

---

## Textos (todos en español)

- Top bar, menú, hero, planes, checklist, química, extras, rescate, estaciones, reseñas, zonas, CTA y footer traducidos fielmente del briefing original.
- Teléfono de contacto: **(480) 555-0142**
- Email de ejemplo: **hola@clearwaterpool.com**

---

## Capturas / Previsualización

Al ejecutar `npm run dev` verás:

1. **Hero** con luz cáustica animada sobre la foto de la piscina.
2. **Planes** con la tarjeta “Semanal” destacada en aqua y efecto ripple al hover.
3. **Banda de química** en navy profundo con ondas SVG.
4. **Antes / Después** del rescate de piscina verde.
5. **CTA final** y footer limpios.

Las imágenes del hero y del antes/después usan fotografías de Unsplash que coinciden con los briefs del diseño (piscina limpia soleada y contraste verde → azul).

---

## Licencia y créditos

Proyecto de demostración / portfolio creado por **Ivan Requena Puig**.

- Tipografía: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)
- Iconos: [Lucide](https://lucide.dev)
- Fotografías de stock: Unsplash (uso permitido según su licencia)

---

## Notas de desarrollo

- Tailwind v4 se carga mediante el plugin `@tailwindcss/vite` (no hace falta `tailwind.config.js` clásico).
- Las variables CSS de color están en `src/index.css` y se usan con `var(--primary)`, etc.
- El componente `Wave` acepta `position` (`top` | `bottom`) y `color` para reutilizarlo en cualquier sección de color sólido.
- No hay backend ni formularios: los CTAs apuntan a `tel:` y `mailto:` o anclas internas.

¡Listo para desplegar en Vercel, Netlify o cualquier hosting estático tras `npm run build`!
