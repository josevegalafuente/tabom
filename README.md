# Ta Bom — Sitio Web

Sitio web de tres páginas para la repostería artesanal Ta Bom (brownies, galletas y roles de canela).

## 📁 Estructura del proyecto

```
tabom/
├── index.html        ← Página de inicio (hero, favoritos, historia, testimonios)
├── menu.html         ← Catálogo completo con filtros por categoría
├── contacto.html     ← Información de contacto + formulario validado
├── styles.css        ← Todo el sistema de diseño (variables CSS, layout, responsive)
├── script.js         ← Toda la interactividad
├── productos.json    ← Datos de productos (separados como buena práctica)
└── README.md         ← Este archivo
```

## 🚀 Cómo correrlo

### Opción A — Abrir directamente
Doble clic en `index.html`. Funciona, pero el navegador bloquea `fetch()` para archivos locales por seguridad. Por eso `script.js` incluye un *fallback* embebido — el sitio se ve igual.

### Opción B — Servidor local (recomendado)
Para que `productos.json` se cargue de verdad por `fetch`:

```bash
# Si tienes Python instalado:
python -m http.server 8000

# O con Node:
npx serve

# Luego abre: http://localhost:8000
```

Si usas **VS Code**, instala la extensión **Live Server** y haz clic derecho sobre `index.html` → "Open with Live Server".

## 🎨 Paleta de colores (en `styles.css`)

| Variable                | Hex       | Uso                                         |
| ----------------------- | --------- | ------------------------------------------- |
| `--color-primary`       | `#bd2f24` | Botones primarios, acentos, énfasis         |
| `--color-primary-dark`  | `#8e1c1b` | Hover de botones, footer                    |
| `--color-text`          | `#1a1a1a` | Texto del cuerpo y títulos                  |
| `--color-bg`            | `#ffffff` | Fondo principal, tarjetas                   |
| `--color-bg-alt`        | `#f5f1ea` | Secciones alternas, testimonios             |

Cambia un solo valor en `:root` y se actualiza todo el sitio.

## 🔧 Funcionalidad de JavaScript

| Función                       | Dónde funciona      |
| ----------------------------- | ------------------- |
| Navegación sticky con sombra  | Todas las páginas   |
| Menú hamburguesa móvil        | Todas las páginas   |
| Marcar enlace activo          | Todas las páginas   |
| Carrito con contador animado  | Todas las páginas   |
| Toast de notificación         | Todas las páginas   |
| Productos destacados          | `index.html`        |
| Catálogo con filtros          | `menu.html`         |
| Validación de formulario      | `contacto.html`     |
| Animaciones reveal-on-scroll  | Todas las páginas   |

## ✏️ Cómo modificar el menú

Edita `productos.json`. Cada producto necesita:

```json
{
  "id": "identificador-unico",
  "nombre": "Nombre del producto",
  "descripcion": "Descripción corta y apetitosa",
  "precio": 18,
  "categoria": "brownies",   ← brownies | galletas | roles
  "destacado": true,         ← aparece en página de inicio
  "etiqueta": "Más vendido"  ← opcional, badge en la tarjeta
}
```

⚠️ **Importante:** si modificas `productos.json`, también actualiza el array `PRODUCTOS_FALLBACK` en `script.js` para que funcione cuando el sitio se abre con `file://`.

## 🌐 Tipografías

El sitio usa **Fraunces** (display, con carácter editorial) y **Manrope** (body, geométrica moderna), cargadas desde Google Fonts. Necesitas conexión a internet la primera vez.

## 📱 Responsive

Tres breakpoints:
- `> 960px` — escritorio (layout completo)
- `720–960px` — tablet (columnas se apilan)
- `< 720px` — móvil (menú hamburguesa, una columna)

## 💡 Próximos pasos sugeridos

1. **Backend del formulario:** conectar `contacto.html` a un servicio como [Formspree](https://formspree.io) o tu propio endpoint.
2. **Página de carrito:** crear `carrito.html` y guardar el carrito en `localStorage`.
3. **Imágenes reales:** reemplazar los SVG ilustrativos por fotos profesionales en una carpeta `/img`.
4. **Accesibilidad:** auditar con Lighthouse y agregar más `aria-label` donde falten.
