/* ============================================
   TA BOM — JavaScript principal
   Toda la interactividad del sitio
   ============================================ */

/* ------------------------------------------------
   DATOS DE PRODUCTOS (fallback embebido)
   Si el archivo se abre con file:// el fetch falla,
   por eso mantenemos una copia aquí.
   ------------------------------------------------ */
const PRODUCTOS_FALLBACK = [
  { id: "brownie-clasico", nombre: "Brownie Clásico", descripcion: "Nuestro brownie original: chocolate semi-amargo, textura húmeda y costra crujiente. Imposible resistirse.", precio: 18, categoria: "brownies", destacado: true, etiqueta: "Más vendido" },
  { id: "brownie-nuez", nombre: "Brownie con Nuez", descripcion: "El clásico potenciado con nueces tostadas. Crujiente por fuera, denso y chocolatoso por dentro.", precio: 22, categoria: "brownies", destacado: false },
  { id: "brownie-dulce-leche", nombre: "Brownie Dulce de Leche", descripcion: "Brownie premium relleno de dulce de leche artesanal. Para quienes buscan algo extraordinario.", precio: 26, categoria: "brownies", destacado: true, etiqueta: "Nuevo" },
  { id: "galleta-chispas", nombre: "Galleta de Chispas", descripcion: "Galleta gigante con chispas de chocolate de tres tipos. Suave por dentro, dorada por fuera.", precio: 14, categoria: "galletas", destacado: true, etiqueta: "Favorita" },
  { id: "galleta-doble", nombre: "Doble Chocolate", descripcion: "Masa de chocolate intenso con chispas blancas y semiamargas. Para los más golosos.", precio: 16, categoria: "galletas", destacado: false },
  { id: "galleta-avena", nombre: "Avena con Pasas", descripcion: "Una receta de la abuela: avena tostada, pasas hidratadas en ron y un toque de canela.", precio: 14, categoria: "galletas", destacado: false },
  { id: "rol-canela", nombre: "Rol de Canela", descripcion: "Espirales suaves de masa enriquecida, canela ceylán y glaseado de queso crema. Recién horneado.", precio: 24, categoria: "roles", destacado: true, etiqueta: "Recomendado" },
  { id: "rol-pecanas", nombre: "Rol de Pecanas", descripcion: "Variante con caramelo de pecanas tostadas. Más complejo, igual de irresistible.", precio: 28, categoria: "roles", destacado: false },
  { id: "rol-nutella", nombre: "Rol de Nutella", descripcion: "Para los amantes del chocolate y avellana. Glaseado ligero para no opacar el relleno.", precio: 28, categoria: "roles", destacado: true, etiqueta: "Edición especial" }
];

/* ------------------------------------------------
   ILUSTRACIONES SVG por categoría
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
   ESTADO GLOBAL DEL CARRITO
   ------------------------------------------------ */
let carrito = [];

/* ------------------------------------------------
   1. NAVEGACIÓN — sticky shadow + menú móvil
   ------------------------------------------------ */
function initNavegacion() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');

  // Sombra al hacer scroll
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Menú hamburguesa
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Cerrar al hacer clic en un enlace
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.classList.remove('is-open');
      });
    });
  }

  // Marcar enlace activo según la página
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('is-active');
  });
}

/* ------------------------------------------------
   2. CARRITO
   ------------------------------------------------ */
function actualizarContadorCarrito() {
  const counter = document.querySelector('.cart-count');
  if (!counter) return;

  const total = carrito.reduce((sum, p) => sum + p.cantidad, 0);
  counter.textContent = total;
  counter.classList.toggle('is-visible', total > 0);

  if (total > 0) {
    counter.classList.add('bump');
    setTimeout(() => counter.classList.remove('bump'), 400);
  }
}

function agregarAlCarrito(producto) {
  const existente = carrito.find(p => p.id === producto.id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }
  actualizarContadorCarrito();
  mostrarToast(`${producto.nombre} agregado al carrito`);
}

/* ------------------------------------------------
   3. TOAST DE NOTIFICACIÓN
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
   4. RENDERIZAR PRODUCTOS
   ------------------------------------------------ */
function crearTarjetaProducto(p) {
  const ilustracion = ILUSTRACIONES[p.categoria] || ILUSTRACIONES.brownies;
  const badge = p.etiqueta ? `<span class="product-card__badge">${p.etiqueta}</span>` : '';

  return `
    <article class="product-card reveal" data-categoria="${p.categoria}">
      <div class="product-card__media">
        ${ilustracion}
        ${badge}
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.nombre}</h3>
        <p class="product-card__desc">${p.descripcion}</p>
        <div class="product-card__footer">
          <div class="product-card__price">$${p.precio} <small>BOB</small></div>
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

  // Conectar botones de "agregar"
  contenedor.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const producto = lista.find(p => p.id === btn.dataset.id);
      if (producto) agregarAlCarrito(producto);
    });
  });

  // Re-aplicar reveal a las nuevas tarjetas
  initRevealOnScroll();
}

/* ------------------------------------------------
   5. CARGAR PRODUCTOS desde JSON (con fallback)
   ------------------------------------------------ */
async function cargarProductos() {
  try {
    const res = await fetch('productos.json');
    if (!res.ok) throw new Error('Fetch falló');
    const data = await res.json();
    return data.productos;
  } catch (error) {
    console.info('Usando datos embebidos (probablemente abierto con file://)');
    return PRODUCTOS_FALLBACK;
  }
}

/* ------------------------------------------------
   6. PÁGINA INICIO — productos destacados
   ------------------------------------------------ */
async function initPaginaInicio() {
  const contenedor = document.querySelector('[data-productos-destacados]');
  if (!contenedor) return;

  const productos = await cargarProductos();
  const destacados = productos.filter(p => p.destacado).slice(0, 3);
  renderizarProductos(contenedor, destacados);
}

/* ------------------------------------------------
   7. PÁGINA MENÚ — listado completo + filtros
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
   8. PÁGINA CONTACTO — validación de formulario
   ------------------------------------------------ */
function initFormulario() {
  const form = document.querySelector('#form-contacto');
  if (!form) return;

  const success = form.querySelector('.form__success');

  const validarCampo = (input) => {
    const group = input.closest('.form__group');
    if (!group) return true;

    let valido = true;
    const valor = input.value.trim();

    if (input.required && !valor) {
      valido = false;
    } else if (input.type === 'email' && valor) {
      // Regex simple para email
      valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    } else if (input.type === 'tel' && valor) {
      // Al menos 7 dígitos
      valido = valor.replace(/\D/g, '').length >= 7;
    }

    group.classList.toggle('is-invalid', !valido);
    return valido;
  };

  // Validación en tiempo real (al perder foco)
  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('blur', () => validarCampo(input));
    input.addEventListener('input', () => {
      if (input.closest('.form__group').classList.contains('is-invalid')) {
        validarCampo(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let todoValido = true;
    inputs.forEach(input => {
      if (!validarCampo(input)) todoValido = false;
    });

    if (!todoValido) {
      mostrarToast('Por favor revisa los campos marcados');
      return;
    }

    // Simulación de envío (en producción aquí iría fetch a un endpoint)
    success.classList.add('is-visible');
    form.reset();
    mostrarToast('¡Mensaje enviado! Te contactaremos pronto.');

    setTimeout(() => success.classList.remove('is-visible'), 5000);
  });
}

/* ------------------------------------------------
   9. ANIMACIONES AL HACER SCROLL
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
   10. AÑO DINÁMICO EN FOOTER
   ------------------------------------------------ */
function initAnioFooter() {
  const span = document.querySelector('[data-anio]');
  if (span) span.textContent = new Date().getFullYear();
}

/* ------------------------------------------------
   INICIALIZACIÓN
   ------------------------------------------------ */
document.addEventListener('DOMContentLoaded', () => {
  initNavegacion();
  initAnioFooter();
  initRevealOnScroll();

  // Solo se ejecuta lo que aplica a la página actual
  initPaginaInicio();
  initPaginaMenu();
  initFormulario();
});
