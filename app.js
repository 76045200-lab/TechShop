/**
 * TechShop – Carrito de Compras
 * Diseño Web / Trabajo Práctico – JavaScript
 *
 * Cobertura de rúbrica:
 * [1] Valores, Tipos y Operadores
 * [2] Estructuras de Control (if/else, switch, for, while, do...while)
 * [3] Funciones (flecha, argumentos, recursivas, crecientes/closures)
 * [4] Objetos y Arrays
 * [5] Encapsulamiento y Métodos
 * [6] Prototipos y Clases
 * [7] Mapas y Polimorfismo
 * [8] Manejo de Eventos y DOM (teclado, scroll, foco, carga, temporizadores)
 * [9] Propagación de Eventos
 * [10] Interactividad y Funcionalidad
 */

"use strict";

// ============================================================
// [1] VALORES, TIPOS Y OPERADORES
// ============================================================
const IGV         = 0.18;           // number
const MONEDA      = "S/ ";          // string
const MAX_QTY     = 10;             // number
let   panelAbierto = false;         // boolean
const SIN_PRECIO  = null;           // null

// Operadores aritméticos, relacionales y lógicos
const precioConIGV  = (p) => parseFloat((p * (1 + IGV)).toFixed(2));
const precioValido  = (v) => v !== null && v !== undefined && v !== "";
const descuentoCalc = (p, pct) => parseFloat((p * (1 - pct / 100)).toFixed(2));

// ============================================================
// [4] OBJETOS Y ARRAYS  |  [6] CLASES
// ============================================================
class Producto {
  constructor({ id, nombre, precio, categoria, imagen, descripcion, rating = 4.5, badge = null }) {
    this.id          = id;
    this.nombre      = nombre;
    this.precio      = precio;
    this.precioIGV   = precioConIGV(precio);
    this.categoria   = categoria;
    this.imagen      = imagen;
    this.descripcion = descripcion;
    this.rating      = rating;
    this.badge       = badge;
    this.favorito    = false;
  }

  // [5] Métodos encapsulados
  getPrecio()    { return MONEDA + this.precio.toFixed(2); }
  getPrecioIGV() { return MONEDA + this.precioIGV.toFixed(2); }
  toggleFav()    { this.favorito = !this.favorito; return this.favorito; }
  estrellas()    { return "⭐".repeat(Math.floor(this.rating)) + (this.rating % 1 >= 0.5 ? "½" : ""); }
}

// [6] PROTOTIPO – método de descuento añadido al prototipo
Producto.prototype.conDescuento = function (pct) {
  return descuentoCalc(this.precio, pct);
};

// [4] ARRAY de objetos Producto con imágenes reales
const catalogo = [
  new Producto({
    id: 1, nombre: "Laptop UltraBook Pro", precio: 3200, categoria: "laptops",
    imagen: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
    descripcion: "Procesador i9, 32GB RAM, SSD 1TB. Perfecta para desarrollo y diseño profesional.",
    rating: 5, badge: "NUEVO"
  }),
  new Producto({
    id: 2, nombre: "Laptop Gaming G17", precio: 4500, categoria: "laptops",
    imagen: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80",
    descripcion: "RTX 4080, 144Hz, teclado RGB retroiluminado. Domina cada partida.",
    rating: 4.5, badge: "TOP"
  }),
  new Producto({
    id: 3, nombre: "Smartphone X Pro", precio: 2800, categoria: "phones",
    imagen: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    descripcion: "Cámara 200MP, batería 6000mAh, 5G. Fotografía profesional en tu bolsillo.",
    rating: 4.8, badge: "HOT"
  }),
  new Producto({
    id: 4, nombre: "Smartphone Lite Z", precio: 890, categoria: "phones",
    imagen: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80",
    descripcion: "Pantalla AMOLED, doble SIM, carga rápida 65W. Lo esencial sin sacrificar estilo.",
    rating: 4.2
  }),
  new Producto({
    id: 5, nombre: "Audífonos NoiseMax", precio: 450, categoria: "accesorios",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    descripcion: "Cancelación activa de ruido, 40h de batería. Sonido inmersivo donde vayas.",
    rating: 4.7, badge: "SALE"
  }),
  new Producto({
    id: 6, nombre: "Mouse Ergonómico Pro", precio: 120, categoria: "accesorios",
    imagen: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    descripcion: "DPI ajustable hasta 16000, diseño ergonómico, conexión USB-C y Bluetooth.",
    rating: 4.3
  }),
  new Producto({
    id: 7, nombre: "Teclado Mecánico TKL", precio: 280, categoria: "accesorios",
    imagen: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80",
    descripcion: "Switches Cherry MX Red, retroiluminación RGB por tecla. Escribe al siguiente nivel.",
    rating: 4.6
  }),
  new Producto({
    id: 8, nombre: "Tablet DrawPad 12", precio: 1600, categoria: "accesorios",
    imagen: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    descripcion: "Pantalla OLED 12\", stylus incluido, 120Hz. Ideal para ilustradores y creadores.",
    rating: 4.4, badge: "NUEVO"
  }),
];

// ============================================================
// [7] MAPAS
// ============================================================
const cuponesMap   = new Map([
  ["TECH10",      10],
  ["PROMO20",     20],
  ["BIENVENIDO",  15],
  ["SUPER30",     30],
]);
const favoritosMap = new Map(); // Map<id, boolean>

// ============================================================
// [7] POLIMORFISMO – estrategias de descuento con misma interfaz
// ============================================================
class DescuentoPorcentaje {
  constructor(pct) { this.pct = pct; }
  aplicar(precio)  { return parseFloat((precio * (1 - this.pct / 100)).toFixed(2)); }
  texto()          { return `Descuento ${this.pct}% aplicado`; }
}
class DescuentoFijo {
  constructor(monto) { this.monto = monto; }
  aplicar(precio)    { return Math.max(0, parseFloat((precio - this.monto).toFixed(2))); }
  texto()            { return `Descuento fijo S/ ${this.monto} aplicado`; }
}
// Polimorfismo: misma llamada independientemente del tipo
const usarDescuento = (estrategia, precio) => estrategia.aplicar(precio);

// ============================================================
// [6] CLASE CARRITO – campos privados (#) = encapsulamiento
// ============================================================
class Carrito {
  #items = [];
  #oferta = null;

  agregar(prod, qty = 1) {
    const found = this.#items.find(i => i.prod.id === prod.id);
    if (found) found.qty = Math.min(found.qty + qty, MAX_QTY);
    else this.#items.push({ prod, qty });
  }
  quitar(id)    { this.#items = this.#items.filter(i => i.prod.id !== id); }
  cambiar(id, d) {
    const item = this.#items.find(i => i.prod.id === id);
    if (!item) return;
    const n = item.qty + d;
    n < 1 ? this.quitar(id) : (item.qty = Math.min(n, MAX_QTY));
  }
  vaciar()      { this.#items = []; this.#oferta = null; }

  usarCupon(cod) {
    if (!cuponesMap.has(cod)) return null;
    this.#oferta = new DescuentoPorcentaje(cuponesMap.get(cod));
    return this.#oferta;
  }

  subtotal()    { return this.#items.reduce((s, i) => s + i.prod.precio * i.qty, 0); }
  total()       { const s = this.subtotal(); return this.#oferta ? usarDescuento(this.#oferta, s) : s; }
  totalIGV()    { return precioConIGV(this.total()); }
  items()       { return [...this.#items]; }
  cantidad()    { return this.#items.reduce((s, i) => s + i.qty, 0); }
  oferta()      { return this.#oferta; }
}

const carrito = new Carrito();

// ============================================================
// [3] FUNCIONES – flecha, argumentos, recursivas, crecientes
// ============================================================

// Función de flecha
const fmt = (n) => `${MONEDA}${n.toFixed(2)}`;

// Función con múltiples argumentos
function filtrar(productos, cat, q = "") {
  return productos.filter(p => {
    const matchCat = cat === "todos" || p.categoria === cat;
    const matchQ   = p.nombre.toLowerCase().includes(q.toLowerCase()) ||
                     p.descripcion.toLowerCase().includes(q.toLowerCase());
    return matchCat && matchQ;
  });
}

// [3] Función RECURSIVA – factorial
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// [3] Función RECURSIVA – suma de array
function sumaArr(arr, i = 0) {
  if (i >= arr.length) return 0;
  return arr[i] + sumaArr(arr, i + 1);
}

// [3] Función CRECIENTE / closure – currying
function crearMultiplicador(factor) {
  return (valor) => parseFloat((valor * factor).toFixed(2));
}
const conIGV    = crearMultiplicador(1 + IGV);
const doble     = crearMultiplicador(2);

// Función con rest parameters (argumentos variables)
function totalItems(...precios) { return sumaArr(precios); }

// ============================================================
// [8] REFERENCIAS DOM
// ============================================================
const grid        = document.getElementById("productos");
const cartCount   = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartPanel   = document.getElementById("carrito");
const cartToggle  = document.getElementById("cart-toggle");
const closeCart   = document.getElementById("close-cart");
const overlay     = document.getElementById("overlay");
const toastEl     = document.getElementById("toast");
const modal       = document.getElementById("modal");
const modalBody   = document.getElementById("modal-body");
const modalClose  = document.getElementById("modal-close");
const scrollTopBtn= document.getElementById("scroll-top");
const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");
const searchMsg   = document.getElementById("search-msg");
const clockEl     = document.getElementById("clock");
const checkoutBtn = document.getElementById("checkout-btn");
const clearBtn    = document.getElementById("clear-cart");
const couponInput = document.getElementById("coupon-input");
const applyBtn    = document.getElementById("apply-coupon");
const couponMsg   = document.getElementById("coupon-msg");
const filterBtns  = document.querySelectorAll(".filter-btn");

let catActual = "todos";
let qActual   = "";

// ============================================================
// RENDERIZAR PRODUCTOS
// ============================================================
function renderizar(lista) {
  grid.innerHTML = "";

  // [2] Condicional if
  if (lista.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="icon">🔍</div>
        <p>Sin resultados para "<strong>${qActual}</strong>"</p>
      </div>`;
    return;
  }

  // [2] for...of
  for (const p of lista) {
    const esFav = favoritosMap.get(p.id) ?? false;
    const card  = document.createElement("div");
    card.className  = "card";
    card.dataset.id = p.id;

    card.innerHTML = `
      <div class="card-img">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80'"/>
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}
      </div>
      <div class="card-body">
        <span class="card-cat">${p.categoria}</span>
        <div class="card-name">${p.nombre}</div>
        <div class="card-desc">${p.descripcion}</div>
        <div class="card-rating">${p.estrellas()} <span style="color:var(--muted)">(${p.rating})</span></div>
        <div style="display:flex;gap:10px;align-items:baseline;margin-top:4px">
          <span class="card-price">${p.getPrecio()}</span>
          <span class="card-original">${p.getPrecioIGV()} c/IGV</span>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn-add" data-id="${p.id}">🛒 Agregar</button>
        <button class="btn-fav ${esFav ? "active" : ""}" data-id="${p.id}" title="Favorito">❤️</button>
      </div>
    `;
    grid.appendChild(card);
  }
}

function refrescar() { renderizar(filtrar(catalogo, catActual, qActual)); }

// ============================================================
// CARRITO UI
// ============================================================
function actualizarUI() {
  const items = carrito.items();
  cartCount.textContent = carrito.cantidad();

  cartItemsEl.innerHTML = "";

  // [2] Bucle while
  let idx = 0;
  while (idx < items.length) {
    const { prod, qty } = items[idx];
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img class="item-img" src="${prod.imagen}" alt="${prod.nombre}"
           onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&q=60'"/>
      <div class="item-info">
        <div class="item-name">${prod.nombre}</div>
        <div class="item-price">${fmt(prod.precio * qty)}</div>
      </div>
      <div class="qty-controls">
        <button data-id="${prod.id}" data-delta="-1">−</button>
        <span>${qty}</span>
        <button data-id="${prod.id}" data-delta="1">+</button>
      </div>
    `;
    cartItemsEl.appendChild(div);
    idx++;
  }

  const tot = carrito.total();
  const off = carrito.oferta();
  let html = fmt(tot);
  if (off) html += `<br><small style="color:var(--success);font-size:.72rem">${off.texto()}</small>`;
  html += `<br><small style="color:var(--muted);font-size:.72rem">Con IGV: ${fmt(carrito.totalIGV())}</small>`;
  cartTotalEl.innerHTML = html;
}

function abrirPanel() {
  panelAbierto = true;
  cartPanel.classList.remove("hidden");
  overlay.classList.remove("hidden");
  actualizarUI();
}
function cerrarPanel() {
  panelAbierto = false;
  cartPanel.classList.add("hidden");
  overlay.classList.add("hidden");
}

// ============================================================
// TOAST
// ============================================================
let toastTimer;
function toast(msg, ms = 2600) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), ms);
}

// ============================================================
// MODAL
// ============================================================
function abrirModal(prod) {
  modalBody.innerHTML = `
    <div class="modal-img-wrap">
      <img src="${prod.imagen}" alt="${prod.nombre}"
           onerror="this.src='https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80'"/>
    </div>
    <div class="modal-info">
      <p class="modal-cat">${prod.categoria}</p>
      <h2>${prod.nombre}</h2>
      <p>${prod.descripcion}</p>
      <div class="modal-rating">${prod.estrellas()} ${prod.rating} / 5</div>
      <div class="modal-price">${prod.getPrecio()}</div>
      <p class="modal-igv">Con IGV: ${prod.getPrecioIGV()} &nbsp;|&nbsp; Con 10% dto: ${fmt(prod.conDescuento(10))}</p>
      <button class="btn-add" id="modal-add" data-id="${prod.id}">🛒 Agregar al Carrito</button>
    </div>
  `;
  modal.classList.remove("hidden");
  document.getElementById("modal-add").addEventListener("click", () => {
    agregar(prod.id);
    cerrarModal();
  });
}
function cerrarModal() { modal.classList.add("hidden"); }

// ============================================================
// LÓGICA
// ============================================================
function agregar(id) {
  const prod = catalogo.find(p => p.id === id);
  if (!prod) return;
  carrito.agregar(prod);
  actualizarUI();
  toast(`✅ ${prod.nombre} agregado`);
}

// ============================================================
// [8][9] EVENTOS Y PROPAGACIÓN
// ============================================================

// Delegación de eventos en la grilla – burbujeo controlado
grid.addEventListener("click", (e) => {
  const btnAdd = e.target.closest(".btn-add");
  const btnFav = e.target.closest(".btn-fav");
  const card   = e.target.closest(".card");

  if (btnAdd) {
    e.stopPropagation(); // [9] detiene propagación al padre
    agregar(parseInt(btnAdd.dataset.id));
    return;
  }
  if (btnFav) {
    e.stopPropagation(); // [9]
    const id     = parseInt(btnFav.dataset.id);
    const estado = !(favoritosMap.get(id) ?? false);
    favoritosMap.set(id, estado);
    btnFav.classList.toggle("active", estado);
    toast(estado ? "❤️ Añadido a favoritos" : "🤍 Quitado de favoritos");
    return;
  }
  if (card) {
    // Propagación natural → abre modal
    const prod = catalogo.find(p => p.id === parseInt(card.dataset.id));
    if (prod) abrirModal(prod);
  }
});

// Carrito – cambio de cantidades (delegación)
cartItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-delta]");
  if (!btn) return;
  carrito.cambiar(parseInt(btn.dataset.id), parseInt(btn.dataset.delta));
  actualizarUI();
});

// Abrir/cerrar carrito
cartToggle.addEventListener("click", () => panelAbierto ? cerrarPanel() : abrirPanel());
closeCart.addEventListener("click", cerrarPanel);
overlay.addEventListener("click", cerrarPanel);

// Modal
modalClose.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(); });

// Vaciar & checkout
clearBtn.addEventListener("click", () => {
  carrito.vaciar();
  couponMsg.textContent = "";
  couponInput.value = "";
  actualizarUI();
  toast("🗑️ Carrito vaciado");
});
checkoutBtn.addEventListener("click", () => {
  if (carrito.items().length === 0) { toast("⚠️ Tu carrito está vacío"); return; }
  const t = carrito.total(), ti = carrito.totalIGV();
  alert(`✅ ¡Compra realizada!\n\nSubtotal: ${fmt(t)}\nTotal con IGV (18%): ${fmt(ti)}\n\n¡Gracias por comprar en TechShop!`);
  carrito.vaciar();
  actualizarUI();
  cerrarPanel();
  toast("🎉 ¡Compra exitosa!");
});

// Cupón
applyBtn.addEventListener("click", () => {
  const cod = couponInput.value.trim().toUpperCase();
  if (!precioValido(cod)) {
    couponMsg.style.color = "var(--danger)";
    couponMsg.textContent = "⚠️ Ingresa un código.";
    return;
  }
  const off = carrito.usarCupon(cod);
  if (off) {
    couponMsg.style.color = "var(--success)";
    couponMsg.textContent = `✅ ${off.texto()}`;
    actualizarUI();
  } else {
    couponMsg.style.color = "var(--danger)";
    couponMsg.textContent = "❌ Código inválido.";
  }
});

// [8] TECLADO – buscar con Enter
searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") buscar(); });

// [8] FOCO – limpiar mensaje
searchInput.addEventListener("focus", () => { searchMsg.textContent = ""; });

searchBtn.addEventListener("click", buscar);
function buscar() {
  qActual = searchInput.value.trim();
  const res = filtrar(catalogo, catActual, qActual);
  renderizar(res);
  searchMsg.textContent = qActual ? `${res.length} resultado(s) para "${qActual}"` : "";
}

// [2] switch – filtros
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    switch (btn.dataset.cat) {
      case "laptops":    catActual = "laptops";    break;
      case "phones":     catActual = "phones";     break;
      case "accesorios": catActual = "accesorios"; break;
      default:           catActual = "todos";
    }
    qActual = ""; searchInput.value = "";
    refrescar();
  });
});

// [8] SCROLL – desplazamiento
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  // [2] do...while para evaluar umbral de scroll
  do {
    scrollTopBtn.classList.toggle("visible", y > 300);
    document.getElementById("main-header").classList.toggle("scrolled", y > 60);
    break;
  } while (false);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// [8] CARGA + TEMPORIZADOR
window.addEventListener("load", () => {
  refrescar();
  actualizarReloj();
  setInterval(actualizarReloj, 1000);         // temporizador recurrente
  setTimeout(() => toast("👋 ¡Bienvenido a TechShop! Usa el código TECH10 para un 10% de dto."), 800);
});

function actualizarReloj() {
  const ops = { weekday:"long", year:"numeric", month:"long", day:"numeric", hour:"2-digit", minute:"2-digit", second:"2-digit" };
  clockEl.textContent = new Date().toLocaleDateString("es-PE", ops);
}

// ============================================================
// CONSOLA – demostración de conceptos
// ============================================================
console.group("🧪 TechShop – Verificación JS");
console.log("[1] Tipos:", typeof IGV, typeof MONEDA, typeof panelAbierto, typeof SIN_PRECIO);
console.log("[3] factorial(6):", factorial(6));
console.log("[3] sumaArr([10,20,30]):", sumaArr([10, 20, 30]));
console.log("[3] conIGV(1000):", conIGV(1000));
console.log("[3] totalItems(100,200,300):", totalItems(100, 200, 300));
console.log("[7] Polimorfismo – PorcentajE(20) en S/1000:", new DescuentoPorcentaje(20).aplicar(1000));
console.log("[7] Polimorfismo – Fijo(50) en S/1000:", new DescuentoFijo(50).aplicar(1000));
console.log("[7] Cupones disponibles:", [...cuponesMap.entries()]);
console.log("[6] descuento 10% Laptop 1:", catalogo[0].conDescuento(10));
console.groupEnd();
