/* ============================================
   TA BOM — JavaScript principal
   Tarija, Bolivia
   ============================================ */


/* ============================================================
   👉 CONFIGURACIÓN: API DEL FORMULARIO DE CONTACTO
   ============================================================
   El formulario envía los mensajes a tu correo usando WEB3FORMS,
   un servicio gratuito y sin necesidad de backend propio.

   PASOS PARA ACTIVARLO:

     1. Entra a https://web3forms.com
     2. Pon tu correo (tabom.tarija@gmail.com) y haz clic en "Create Access Key".
     3. Te llegará una "access key" de unos 36 caracteres a tu correo.
     4. Reemplaza el valor de WEB3FORMS_ACCESS_KEY abajo con tu key.
     5. ¡Listo! Cada mensaje del formulario llegará directo a tu Gmail.

   Es 100% gratis (250 mensajes/mes), sin tarjeta, sin servidor.

   👇 PEGA TU ACCESS KEY AQUÍ 👇
============================================================ */

const WEB3FORMS_ACCESS_KEY = 'TU_ACCESS_KEY_AQUI';


/* ------------------------------------------------
   DATOS DE PRODUCTOS (fallback embebido)
   Si el archivo se abre con file:// el fetch falla,
   por eso mantenemos una copia aquí.
   Si modificas productos.json, actualiza también este array.
   ------------------------------------------------ */
const PRODUCTOS_FALLBACK = [
  { id: "brownie-clasico", nombre: "Brownie Clásico", descripcion: "Nuestro brownie original: chocolate semi-amargo, textura húmeda y costra crujiente. Imposible resistirse.", precio: 5, categoria: "brownies", destacado: true, etiqueta: "Más vendido" },
  { id: "brownie-nuez", nombre: "Brownie con Nuez", descripcion: "El clásico potenciado con nueces tostadas. Crujiente por fuera, denso y chocolatoso por dentro.", precio: 7, categoria: "brownies", destacado: false },
  { id: "brownie-dulce-leche", nombre: "Brownie Dulce de Leche", descripcion: "Brownie premium relleno de dulce de leche artesanal. Para quienes buscan algo extraordinario.", precio: 8, categoria: "brownies", destacado: true, etiqueta: "Nuevo" },
  { id: "galleta-chispas", nombre: "Galleta de Chispas", descripcion: "Galleta gigante con chispas de chocolate de tres tipos. Suave por dentro, dorada por fuera.", precio: 5, categoria: "galletas", destacado: true, etiqueta: "Favorita" },
  { id: "galleta-doble", nombre: "Doble Chocolate", descripcion: "Masa de chocolate intenso con chispas blancas y semiamargas. Para los más golosos.", precio: 6, categoria: "galletas", destacado: false },
  { id: "galleta-avena", nombre: "Avena con Pasas", descripcion: "Una receta de la abuela: avena tostada, pasas hidratadas en ron y un toque de canela.", precio: 8, categoria: "galletas", destacado: false },
  { id: "rol-canela", nombre: "Rol de Canela", descripcion: "Espirales suaves de masa enriquecida, canela ceylán y glaseado de queso crema. Recién horneado.", precio: 6, categoria: "roles", destacado: true, etiqueta: "Recomendado" },
  { id: "rol-dulce-leche", nombre: "Rol con Dulce de Leche", descripcion: "Variante con dulce de leche artesanal corriendo entre las espirales. Cálido, cremoso y muy nuestro.", precio: 8, categoria: "roles", destacado: false },
  { id: "rol-nutella", nombre: "Rol de Nutella", descripcion: "Para los amantes del chocolate y avellana. Glaseado ligero para no opacar el relleno.", precio: 9, categoria: "roles", destacado: true, etiqueta: "Edición especial" }
];


/* ------------------------------------------------
   ILUSTRACIONES SVG por categoría
   Estas se usan automáticamente en las tarjetas de
   producto cuando NO hay un campo "imagen" definido.
   Para usar fotos reales, agrega "imagen" al JSON.
   ------------------------------------------------ */
const ILUSTRACIONES = {
  brownies: `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="brownieGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5a3a2a"/>
          <stop offset="100%" stop-color="#3a2418"/>
        </linearGradient>
      </defs>
      <rect width="200" height="150" fill="#f5f1ea"/>
      <ellipse cx="100" cy="120" rx="80" ry="8" fill="rgba(0,0,0,0.1)"/>
      <rect x="40" y="55" width="120" height="60" rx="6" fill="url(#brownieGrad)"/>
      <rect x="40" y="55" width="120" height="10" rx="6" fill="#7a4a30" opacity="0.7"/>
      <circle cx="65" cy="75" r="3" fill="#1a0e08"/>
      <circle cx="95" cy="82" r="2.5" fill="#1a0e08"/>
      <circle cx="125" cy="73" r="3" fill="#1a0e08"/>
      <circle cx="145" cy="88" r="2" fill="#1a0e08"/>
      <circle cx="75" cy="95" r="2.5" fill="#1a0e08"/>
      <circle cx="110" cy="100" r="3" fill="#1a0e08"/>
      <path d="M 30 60 Q 35 50 45 55 Q 50 45 55 50" stroke="#bd2f24" stroke-width="2" fill="none" opacity="0.4"/>
    </svg>`,
  galletas: `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="galletaGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#e8b87a"/>
          <stop offset="100%" stop-color="#a8763d"/>
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill="#f5f1ea"/>
      <ellipse cx="100" cy="120" rx="60" ry="6" fill="rgba(0,0,0,0.1)"/>
      <circle cx="100" cy="80" r="50" fill="url(#galletaGrad)"/>
      <circle cx="100" cy="80" r="50" fill="none" stroke="#8b5a2b" stroke-width="1" opacity="0.3"/>
      <circle cx="80" cy="65" r="5" fill="#3a2418"/>
      <circle cx="115" cy="70" r="4" fill="#3a2418"/>
      <circle cx="92" cy="88" r="5" fill="#3a2418"/>
      <circle cx="118" cy="92" r="4.5" fill="#3a2418"/>
      <circle cx="75" cy="95" r="3.5" fill="#3a2418"/>
      <circle cx="105" cy="60" r="3" fill="#3a2418"/>
      <circle cx="128" cy="80" r="3.5" fill="#3a2418"/>
      <circle cx="85" cy="78" r="2.5" fill="#3a2418"/>
    </svg>`,
  roles: `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="rolGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f0c896"/>
          <stop offset="100%" stop-color="#b87b3e"/>
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill="#f5f1ea"/>
      <ellipse cx="100" cy="125" rx="55" ry="5" fill="rgba(0,0,0,0.1)"/>
      <circle cx="100" cy="80" r="50" fill="url(#rolGrad)"/>
      <path d="M 100 80 m -42 0 a 42 42 0 1 1 84 0 a 42 42 0 1 1 -84 0
               M 100 80 m -32 0 a 32 32 0 1 1 64 0 a 32 32 0 1 1 -64 0
               M 100 80 m -22 0 a 22 22 0 1 1 44 0 a 22 22 0 1 1 -44 0
               M 100 80 m -12 0 a 12 12 0 1 1 24 0 a 12 12 0 1 1 -24 0"
            fill="none" stroke="#6b4423" stroke-width="2" opacity="0.6"/>
      <path d="M 100 80 Q 115 70 130 78 Q 138 86 132 95 Q 120 100 110 92"
            fill="#8b5a2b" opacity="0.5"/>
      <ellipse cx="100" cy="55" rx="42" ry="5" fill="#fff" opacity="0.7"/>
      <ellipse cx="100" cy="58" rx="35" ry="3" fill="#fff" opacity="0.9"/>
    </svg>`
};


/* ------------------------------------------------
   ESTADO GLOBAL — carrito persistente con localStorage
   ------------------------------------------------ */
const STORAGE_KEY = 'tabom_carrito';

let carrito = cargarCarritoDesdeStorage();
let TODOS_LOS_PRODUCTOS = [];

function cargarCarritoDesdeStorage() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : [];
  } catch (e) {
    return [];
  }
}

function guardarCarritoEnStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  } catch (e) {
    console.warn('No se pudo guardar el carrito');
  }
}

function vaciarCarrito() {
  carrito = [];
  guardarCarritoEnStorage();
  actualizarContadorCarrito();
  renderizarDrawer();
}


/* ------------------------------------------------
   1. NAVEGACIÓN — sticky shadow + menú móvil
   ------------------------------------------------ */
function initNavegacion() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
      });
    });
  }

  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('is-active');
  });
}


/* ------------------------------------------------
   2. CARRITO — agregar / quitar / actualizar contador
   ------------------------------------------------ */
function actualizarContadorCarrito() {
  const counters = document.querySelectorAll('.cart-count');
  const total = carrito.reduce((sum, p) => sum + p.cantidad, 0);

  counters.forEach(counter => {
    counter.textContent = total;
    counter.classList.toggle('is-visible', total > 0);

    if (total > 0) {
      counter.classList.add('bump');
      setTimeout(() => counter.classList.remove('bump'), 400);
    }
  });
}

function agregarAlCarrito(producto) {
  const existente = carrito.find(p => p.id === producto.id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }
  guardarCarritoEnStorage();
  actualizarContadorCarrito();
  renderizarDrawer();
  mostrarToast(`${producto.nombre} agregado al carrito`);
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(p => p.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(p => p.id !== id);
  }
  guardarCarritoEnStorage();
  actualizarContadorCarrito();
  renderizarDrawer();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(p => p.id !== id);
  guardarCarritoEnStorage();
  actualizarContadorCarrito();
  renderizarDrawer();
}

function totalCarrito() {
  return carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
}


/* ------------------------------------------------
   3. DRAWER DEL CARRITO — panel lateral
   ------------------------------------------------ */
function initDrawerCarrito() {
  // Crear el drawer si no existe en la página
  if (!document.querySelector('.cart-drawer')) {
    const drawer = document.createElement('div');
    drawer.className = 'cart-drawer';
    drawer.innerHTML = `
      <div class="cart-drawer__overlay"></div>
      <aside class="cart-drawer__panel" role="dialog" aria-label="Carrito de compras">
        <header class="cart-drawer__header">
          <h2>Tu carrito</h2>
          <button class="cart-drawer__close" aria-label="Cerrar carrito">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </header>
        <div class="cart-drawer__items"></div>
        <footer class="cart-drawer__footer">
          <div class="cart-drawer__total">
            <span class="cart-drawer__total-label">Total estimado</span>
            <span class="cart-drawer__total-value">Bs. 0</span>
          </div>
          <a href="contacto.html" class="btn btn--primary cart-drawer__checkout">
            Realizar pedido
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </footer>
      </aside>
    `;
    document.body.appendChild(drawer);
  }

  const drawer = document.querySelector('.cart-drawer');
  const overlay = drawer.querySelector('.cart-drawer__overlay');
  const closeBtn = drawer.querySelector('.cart-drawer__close');

  // Abrir desde cualquier botón con clase .cart-btn
  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      abrirDrawer();
    });
  });

  overlay.addEventListener('click', cerrarDrawer);
  closeBtn.addEventListener('click', cerrarDrawer);

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarDrawer();
  });

  renderizarDrawer();
}

function abrirDrawer() {
  document.querySelector('.cart-drawer').classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function cerrarDrawer() {
  document.querySelector('.cart-drawer').classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

function renderizarDrawer() {
  const drawer = document.querySelector('.cart-drawer');
  if (!drawer) return;

  const itemsBox = drawer.querySelector('.cart-drawer__items');
  const totalEl = drawer.querySelector('.cart-drawer__total-value');
  const checkoutBtn = drawer.querySelector('.cart-drawer__checkout');

  if (carrito.length === 0) {
    itemsBox.innerHTML = `
      <div class="cart-drawer__empty">
        <div class="cart-drawer__empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
        </div>
        <p>Tu carrito está vacío.</p>
        <a href="menu.html" class="btn btn--ghost btn--small">Ver el menú</a>
      </div>
    `;
    totalEl.textContent = 'Bs. 0';
    checkoutBtn.style.opacity = '0.5';
    checkoutBtn.style.pointerEvents = 'none';
    return;
  }

  itemsBox.innerHTML = carrito.map(item => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item__media">
        ${ILUSTRACIONES[item.categoria] || ''}
      </div>
      <div>
        <div class="cart-item__name">${item.nombre}</div>
        <div class="cart-item__price">Bs. ${item.precio} c/u</div>
        <div class="cart-item__controls">
          <button class="cart-qty-btn" data-action="decrease" aria-label="Reducir">−</button>
          <span class="cart-item__qty">${item.cantidad}</span>
          <button class="cart-qty-btn" data-action="increase" aria-label="Aumentar">+</button>
          <button class="cart-item__remove" data-action="remove">Quitar</button>
        </div>
      </div>
      <div class="cart-item__total">Bs. ${item.precio * item.cantidad}</div>
    </div>
  `).join('');

  // Conectar botones de cantidad y eliminar
  itemsBox.querySelectorAll('.cart-item').forEach(el => {
    const id = el.dataset.id;
    el.querySelector('[data-action="increase"]').addEventListener('click', () => cambiarCantidad(id, 1));
    el.querySelector('[data-action="decrease"]').addEventListener('click', () => cambiarCantidad(id, -1));
    el.querySelector('[data-action="remove"]').addEventListener('click', () => eliminarDelCarrito(id));
  });

  totalEl.textContent = `Bs. ${totalCarrito()}`;
  checkoutBtn.style.opacity = '1';
  checkoutBtn.style.pointerEvents = 'auto';
}


/* ------------------------------------------------
   4. TOAST DE NOTIFICACIÓN
   ------------------------------------------------ */
function mostrarToast(mensaje) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast__icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <span class="toast__message"></span>
    `;
    document.body.appendChild(toast);
  }
  toast.querySelector('.toast__message').textContent = mensaje;
  toast.classList.add('is-visible');

  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}


/* ------------------------------------------------
   5. RENDERIZAR PRODUCTOS
   ------------------------------------------------ */
function crearTarjetaProducto(p) {
  // Si tienes una imagen real (campo "imagen" en el JSON), úsala.
  // Si no, usa la ilustración SVG por categoría.
  const visual = p.imagen
    ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy">`
    : (ILUSTRACIONES[p.categoria] || ILUSTRACIONES.brownies);

  const badge = p.etiqueta ? `<span class="product-card__badge">${p.etiqueta}</span>` : '';

  return `
    <article class="product-card reveal" data-categoria="${p.categoria}">
      <div class="product-card__media">
        ${visual}
        ${badge}
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.nombre}</h3>
        <p class="product-card__desc">${p.descripcion}</p>
        <div class="product-card__footer">
          <div class="product-card__price">Bs. ${p.precio}</div>
          <button class="add-btn" aria-label="Agregar ${p.nombre} al carrito" data-id="${p.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderizarProductos(contenedor, lista) {
  if (!contenedor) return;
  contenedor.innerHTML = lista.map(crearTarjetaProducto).join('');

  contenedor.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const producto = lista.find(p => p.id === btn.dataset.id);
      if (producto) agregarAlCarrito(producto);
    });
  });

  initRevealOnScroll();
}


/* ------------------------------------------------
   6. CARGAR PRODUCTOS desde JSON (con fallback)
   ------------------------------------------------ */
async function cargarProductos() {
  if (TODOS_LOS_PRODUCTOS.length > 0) return TODOS_LOS_PRODUCTOS;

  try {
    const res = await fetch('productos.json');
    if (!res.ok) throw new Error('Fetch falló');
    const data = await res.json();
    TODOS_LOS_PRODUCTOS = data.productos;
  } catch (error) {
    console.info('Usando datos embebidos (probablemente abierto con file://)');
    TODOS_LOS_PRODUCTOS = PRODUCTOS_FALLBACK;
  }
  return TODOS_LOS_PRODUCTOS;
}


/* ------------------------------------------------
   7. PÁGINA INICIO — productos destacados
   ------------------------------------------------ */
async function initPaginaInicio() {
  const contenedor = document.querySelector('[data-productos-destacados]');
  if (!contenedor) return;

  const productos = await cargarProductos();
  const destacados = productos.filter(p => p.destacado).slice(0, 3);
  renderizarProductos(contenedor, destacados);
}


/* ------------------------------------------------
   8. PÁGINA MENÚ — listado completo + filtros
   ------------------------------------------------ */
async function initPaginaMenu() {
  const contenedor = document.querySelector('[data-productos-todos]');
  const filtros = document.querySelectorAll('.filter-chip');
  if (!contenedor) return;

  const productos = await cargarProductos();
  let categoriaActual = 'todos';

  const filtrar = () => {
    const lista = categoriaActual === 'todos'
      ? productos
      : productos.filter(p => p.categoria === categoriaActual);
    renderizarProductos(contenedor, lista);
  };

  filtros.forEach(chip => {
    chip.addEventListener('click', () => {
      filtros.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      categoriaActual = chip.dataset.filtro;
      filtrar();
    });
  });

  filtrar();
}


/* ------------------------------------------------
   9. PRE-CARGAR CARRITO EN EL FORMULARIO DE CONTACTO
   ------------------------------------------------ */
function precargarCarritoEnFormulario() {
  const textarea = document.querySelector('#mensaje');
  const motivoSelect = document.querySelector('#motivo');
  if (!textarea || carrito.length === 0) return;

  const lineas = carrito.map(item =>
    `• ${item.cantidad}× ${item.nombre} — Bs. ${item.precio * item.cantidad}`
  );
  const total = totalCarrito();

  // Solo precargar si el textarea está vacío (no sobrescribir lo que el usuario escribió)
  if (!textarea.value.trim()) {
    textarea.value =
      `Hola, quiero hacer un pedido:\n\n` +
      lineas.join('\n') +
      `\n\nTotal estimado: Bs. ${total}\n\n` +
      `Por favor, contáctenme para coordinar entrega y pago. ¡Gracias!`;
  }

  if (motivoSelect && !motivoSelect.value) {
    motivoSelect.value = 'pedido';
  }
}


/* ------------------------------------------------
   10. FORMULARIO DE CONTACTO — envío vía Web3Forms
   ------------------------------------------------ */
function initFormulario() {
  const form = document.querySelector('#form-contacto');
  if (!form) return;

  const feedback = form.querySelector('.form__feedback');
  const submitBtn = form.querySelector('.form__submit');

  precargarCarritoEnFormulario();

  const validarCampo = (input) => {
    const group = input.closest('.form__group');
    if (!group) return true;

    let valido = true;
    const valor = input.value.trim();

    if (input.required && !valor) {
      valido = false;
    } else if (input.type === 'email' && valor) {
      valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    } else if (input.type === 'tel' && valor) {
      valido = valor.replace(/\D/g, '').length >= 7;
    }

    group.classList.toggle('is-invalid', !valido);
    return valido;
  };

  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('blur', () => validarCampo(input));
    input.addEventListener('input', () => {
      if (input.closest('.form__group').classList.contains('is-invalid')) {
        validarCampo(input);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Validar todos los campos requeridos
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let todoValido = true;
    inputs.forEach(input => {
      if (!validarCampo(input)) todoValido = false;
    });

    if (!todoValido) {
      mostrarToast('Por favor revisa los campos marcados');
      return;
    }

    // 2. Verificar que se haya configurado la access key
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'TU_ACCESS_KEY_AQUI') {
      mostrarFeedback(
        '⚠️ El formulario aún no está configurado. Sigue las instrucciones al inicio de script.js para activar el envío de correos.',
        'error'
      );
      return;
    }

    // 3. Preparar y enviar el formulario a Web3Forms
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    const formData = new FormData(form);
    formData.append('access_key', WEB3FORMS_ACCESS_KEY);
    formData.append('subject', `Nuevo mensaje desde tabom.bo — ${formData.get('nombre')}`);
    formData.append('from_name', 'Ta Bom · Web');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        mostrarFeedback('✓ ¡Mensaje recibido! Te responderemos en menos de 24 horas.', 'success');
        form.reset();
        vaciarCarrito();
        mostrarToast('Mensaje enviado con éxito');
      } else {
        throw new Error(result.message || 'Respuesta no exitosa');
      }
    } catch (error) {
      console.error('Error al enviar:', error);
      mostrarFeedback(
        '✗ No pudimos enviar tu mensaje. Por favor intenta de nuevo o escríbenos directamente a tabom.tarija@gmail.com',
        'error'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `Enviar mensaje
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>`;
    }
  });

  function mostrarFeedback(mensaje, tipo) {
    feedback.textContent = mensaje;
    feedback.className = `form__feedback form__feedback--${tipo} is-visible`;
    setTimeout(() => feedback.classList.remove('is-visible'), 8000);
  }
}


/* ------------------------------------------------
   11. ANIMACIONES AL HACER SCROLL
   ------------------------------------------------ */
function initRevealOnScroll() {
  const elementos = document.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    elementos.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elementos.forEach(el => observer.observe(el));
}


/* ------------------------------------------------
   12. AÑO DINÁMICO EN FOOTER
   ------------------------------------------------ */
function initAnioFooter() {
  document.querySelectorAll('[data-anio]').forEach(span => {
    span.textContent = new Date().getFullYear();
  });
}


/* ------------------------------------------------
   INICIALIZACIÓN
   ------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNavegacion();
  initAnioFooter();
  initRevealOnScroll();
  initDrawerCarrito();
  actualizarContadorCarrito();

  initPaginaInicio();
  initPaginaMenu();
  initFormulario();
});
