# Ta Bom — Sitio Web

Sitio de tres páginas para **Ta Bom**, repostería artesanal en Tarija, Bolivia.
Brownies, galletas con chispas y roles de canela hechos a mano.

---

## 📁 Estructura del proyecto

```
tabom/
├── index.html        ← Inicio (hero, favoritos, historia, testimonios)
├── menu.html         ← Catálogo completo con filtros por categoría
├── contacto.html     ← Información + formulario funcional
├── styles.css        ← Sistema de diseño completo
├── script.js         ← Toda la interactividad
├── productos.json    ← Datos de productos
├── README.md         ← Este archivo
└── assets/           ← (Crear esta carpeta para tu logo y fotos)
```

---

## 🚀 Cómo correrlo

**Opción rápida:** doble clic en `index.html`. Funciona, pero `productos.json` no se carga por `fetch` (limitación del protocolo `file://`). El `script.js` tiene un fallback embebido, así que el sitio se ve bien.

**Opción recomendada:** servidor local.
```bash
# Con Python:
python -m http.server 8000

# Con Node:
npx serve

# O en VS Code: extensión "Live Server" → clic derecho en index.html
```

---

## ⚙️ Configuración inicial — 3 pasos

### 1️⃣ Activar el formulario de contacto (Web3Forms)

El formulario envía los mensajes directo a tu correo `tabom.tarija@gmail.com`. Para activarlo:

1. Entra a [web3forms.com](https://web3forms.com).
2. Pega `tabom.tarija@gmail.com` y haz clic en **"Create Access Key"**.
3. Copia la clave que aparece.
4. Abre `script.js` y busca esta línea (cerca del inicio):
   ```js
   const WEB3FORMS_ACCESS_KEY = 'TU_ACCESS_KEY_AQUI';
   ```
5. Reemplaza `'TU_ACCESS_KEY_AQUI'` con tu clave real, entre comillas.

✅ Listo. Cada vez que alguien envíe el formulario, te llegará el mensaje al correo.
Web3Forms es gratis hasta 250 mensajes/mes.

### 2️⃣ Reemplazar el logo "TB" por tu imagen

1. Crea una carpeta `assets/` en la raíz del proyecto.
2. Coloca tu imagen ahí (ej: `assets/logo-tabom.png`). Recomendación: cuadrada, mínimo 128×128px, fondo transparente.
3. En **cada uno de los 3 archivos HTML**, busca cada `<span class="logo__mark">TB</span>` (hay uno en el header y otro en el footer) y reemplázalo por:
   ```html
   <span class="logo__mark"><img src="assets/logo-tabom.png" alt="Logo Ta Bom"></span>
   ```

Los estilos ya están listos: la imagen se ajusta automáticamente al círculo. Hay comentarios `🖼️` en el código indicando exactamente dónde hacerlo.

### 3️⃣ Activar la fuente "Tan Nimbus" para el nombre "Ta Bom"

La marca usa la fuente **Tan Nimbus** (de TanType, Creative Market). Como no está en Google Fonts, hay que descargarla y agregarla manualmente.

1. Compra/descarga **Tan Nimbus** desde [tantype.com](https://tantype.com) o Creative Market. Versión personal gratis disponible.
2. Coloca el archivo (ej: `TAN-NIMBUS.woff2` o `.ttf`) dentro de `assets/fonts/`.
3. Abre `styles.css` y busca el comentario `Tan Nimbus`. Descomenta el bloque `@font-face` y ajusta el nombre del archivo si es distinto.
4. Listo: el nombre "Ta Bom" usará Tan Nimbus en todo el sitio. Mientras no esté instalada, cae a Fraunces (la fuente display del sitio).

---

## 🛒 Carrito de compras (funcional)

- Cada tarjeta del menú tiene un botón "+" que agrega el producto al carrito.
- El ícono del carrito en el header muestra la cantidad total.
- Al hacer clic en el ícono, se abre un panel lateral (drawer) con:
  - Lista de productos agregados
  - Botones +/− para ajustar cantidad
  - Botón "Quitar" para eliminar items
  - Total calculado automáticamente
  - Botón **"Realizar pedido"** → lleva al usuario a `contacto.html`
- El carrito se **guarda en `localStorage`**, así que persiste entre páginas y entre visitas.
- Cuando el usuario llega a `contacto.html` con productos en el carrito, el formulario **se autocompleta** con el listado de productos en el campo "Mensaje" y selecciona "Pedido especial" como motivo.
- Al enviar el formulario con éxito, el carrito se vacía automáticamente.

---

## 🖼️ Imágenes reales en los productos del menú

Por defecto, el menú muestra ilustraciones SVG (las animaciones de brownies, galletas y roles). Para usar tus fotos reales:

1. Coloca las fotos en `assets/` (ej: `assets/brownie-clasico.jpg`).
2. Abre `productos.json` y agrega el campo `"imagen"` al producto que quieras:
   ```json
   {
     "id": "brownie-clasico",
     "nombre": "Brownie Clásico",
     "imagen": "assets/brownie-clasico.jpg",
     "descripcion": "...",
     "precio": 5,
     ...
   }
   ```
3. El JS detecta automáticamente el campo `imagen`: si existe, usa tu foto; si no, deja la ilustración SVG.

⚠️ Importante: si modificas `productos.json`, copia los mismos cambios al array `PRODUCTOS_FALLBACK` de `script.js` (es la copia que se usa cuando se abre con `file://`).

---

## 📋 Productos y precios actuales (en bolivianos)

| Producto | Precio (Bs.) | Categoría |
|---|---|---|
| Brownie Clásico | 5 | brownies |
| Brownie con Nuez | 7 | brownies |
| Brownie Dulce de Leche | 8 | brownies |
| Galleta de Chispas | 5 | galletas |
| Doble Chocolate | 6 | galletas |
| Avena con Pasas | 8 | galletas |
| Rol de Canela | 6 | roles |
| Rol con Dulce de Leche | 8 | roles |
| Rol de Nutella | 9 | roles |

---

## 🎨 Paleta de colores (variables CSS)

| Variable | Hex | Uso |
|---|---|---|
| `--color-primary` | `#bd2f24` | Botones, acentos, énfasis |
| `--color-primary-dark` | `#8e1c1b` | Hover, footer |
| `--color-text` | `#1a1a1a` | Texto y títulos |
| `--color-bg` | `#ffffff` | Fondo principal, tarjetas |
| `--color-bg-alt` | `#f5f1ea` | Secciones alternas |

Editar un solo valor en `:root` actualiza todo el sitio.

---

## 📞 Información de contacto del negocio

- **Teléfono / WhatsApp:** +591 7 348 4093
- **Correo:** tabom.tarija@gmail.com
- **Ubicación:** Tarija, Bolivia (por ahora, solo pedidos en línea)
- **Horario:** Lun–Sáb · 8:00–19:00

---

## 🔧 Funcionalidad de JavaScript (resumen)

| Función | Dónde aplica |
|---|---|
| Navegación sticky con sombra | Todas |
| Menú hamburguesa móvil | Todas |
| Marcado de enlace activo | Todas |
| Carrito con persistencia (localStorage) | Todas |
| Drawer del carrito con +/− y eliminar | Todas |
| Toast de notificación | Todas |
| Productos destacados | `index.html` |
| Catálogo con filtros por categoría | `menu.html` |
| Validación de formulario en tiempo real | `contacto.html` |
| Envío vía Web3Forms (a tu correo) | `contacto.html` |
| Autocompletado del formulario con el carrito | `contacto.html` |
| Animaciones reveal-on-scroll | Todas |

---

## 📱 Responsive

- `> 960px` — escritorio (layout completo)
- `720–960px` — tablet (columnas se apilan)
- `< 720px` — móvil (menú hamburguesa, una columna)

---

## ✏️ Próximos pasos sugeridos

1. **Subir el sitio:** [Netlify Drop](https://app.netlify.com/drop) o [Vercel](https://vercel.com) — arrastras la carpeta y queda online en segundos.
2. **Comprar dominio:** ej. `tabom.bo` para que se vea profesional.
3. **Google Analytics:** agregar el script de medición para ver visitas.
4. **SEO:** agregar `og:image` y un favicon en `assets/`.
5. **Pasarela de pago:** si quieres cobros automáticos, integrar QR Simple, Tigo Money o Stripe.
