/**
 * carrito.js
 * Propósito: gestionar el carrito en LocalStorage y la UI asociada.
 * Funciones clave:
 * - agregarAlCarrito(id): agrega o incrementa producto en el carrito.
 * - actualizarContadorCarrito(): actualiza contadores (navbar y resumen en productos).
 * - vaciarCarritoLS(): vacía el carrito desde cualquier página.
 * - debugCarrito(): utilitaria para depuración.
 * Notas: usa la lista de productos persistida en `localStorage.productos`.
 */
// ===== Descuentos para usuarios con sesión (no admin) =====
function getSessionUser(){
  try { return JSON.parse(localStorage.getItem('session_user')) } catch(_) { return null }
}
function isEligibleUser(){
  const s = getSessionUser();
  return !!s && s.role !== 'admin';
}
function getDiscountPercent(producto){
  if (String(producto.categoria).toLowerCase() === 'consolas') return 0.25;
  const isPeriferico = String(producto.categoria).toLowerCase() === 'perifericos';
  const isKeyboardOrMouse = /(teclado|keyboard|rat[óo]n|mouse)/i.test(producto.nombre || '');
  if (isPeriferico && isKeyboardOrMouse) return 0.30;
  return 0;
}
function getDiscountedUnitPrice(producto){
  if (!isEligibleUser()) return producto.precio || 0;
  const pct = getDiscountPercent(producto);
  if (!pct) return producto.precio || 0;
  return Math.round((producto.precio || 0) * (1 - pct));
}
class ProductoCarrito {
    constructor(id, nombre, precio, imagen, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = 1;
        this.total = precio;
        this.imagen = imagen;
        this.categoria = categoria;
    }
}

function agregarAlCarrito(id) {
    console.log('=== AGREGAR AL CARRITO ===');
    console.log('Producto ID:', id);
    
    // Obtener productos del localStorage
    const productosStorage = localStorage.getItem("productos");
    console.log('Productos en localStorage:', productosStorage);
    
    const productos = productosStorage ? JSON.parse(productosStorage) : [];
    console.log('Productos parseados:', productos);
    
    const producto = productos.find(p => p.id === id);
    console.log('Producto encontrado:', producto);
    
    if (!producto) {
        alert("❌ Producto no encontrado");
        return;
    }

    // Precio con posible descuento para usuarios elegibles
    const unit = getDiscountedUnitPrice(producto);

    // Crear producto para el carrito con precio efectivamente usado
    const productoCarro = new ProductoCarrito(
        producto.id,
        producto.nombre,
        unit,
        producto.imagen,
        producto.categoria
    );

    // Obtener carrito actual
    const carritoStorage = localStorage.getItem("carrito");
    console.log('Carrito en localStorage:', carritoStorage);
    
    let carrito = carritoStorage ? JSON.parse(carritoStorage) : [];
    console.log('Carrito actual:', carrito);

    let existe = false;

    // Verificar si el producto ya está en el carrito
    carrito.forEach((item, index) => {
        if (item.id === productoCarro.id) {
            carrito[index].cantidad += 1;
            carrito[index].total = carrito[index].precio * carrito[index].cantidad;
            existe = true;
            console.log('Producto existente, cantidad aumentada');
        }
    });

    if (!existe) {
        carrito.push(productoCarro);
        console.log('Nuevo producto agregado al carrito');
    }

    // Guardar en localStorage
    console.log('Carrito a guardar:', carrito);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    
    // Verificar que se guardó correctamente
    const carritoVerificado = localStorage.getItem("carrito");
    console.log('Carrito después de guardar:', carritoVerificado);
    
    // Actualizar interfaz y notificar listeners SPA
    try { actualizarContadorCarrito(); } catch(_) {}
    try { window.dispatchEvent(new Event('carrito:updated')); } catch(_) {}
    
    // Mensaje de confirmación
    alert(`✅ ¡${producto.nombre} agregado al carrito! 🎮`);
}

function actualizarContadorCarrito() {
    const carritoStorage = localStorage.getItem("carrito");
    let carrito = [];
    try { carrito = carritoStorage ? JSON.parse(carritoStorage) : []; } catch(_) { carrito = []; }
    
    console.log('=== ACTUALIZAR CONTADOR ===');
    console.log('Carrito:', carrito);
    
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const totalPrecio = carrito.reduce((sum, item) => sum + item.total, 0);
    
    console.log('Total items:', totalItems);
    console.log('Total precio:', totalPrecio);
    
    // Actualizar en la página de productos
    const contadorCarrito = document.getElementById('contador-carrito');
    const totalCarrito = document.getElementById('total-carrito');
    const cartCount = document.getElementById('cart-count');
    
    if (contadorCarrito) {
        contadorCarrito.textContent = totalItems;
    }
    if (totalCarrito) {
        totalCarrito.textContent = totalPrecio.toLocaleString();
        console.log('Total actualizado en productos:', totalPrecio);
    }
    if (cartCount) {
        cartCount.textContent = totalItems;
        console.log('Contador nav actualizado:', totalItems);
    }
}

// Vaciar carrito desde cualquier página
function vaciarCarritoLS() {
    const carritoStorage = localStorage.getItem("carrito");
    let carrito = [];
    try { carrito = carritoStorage ? JSON.parse(carritoStorage) : []; } catch(_) { carrito = []; }
    if (carrito.length === 0) {
        alert("El carrito ya está vacío");
        return;
    }
    if (!confirm("¿Estás seguro de vaciar todo el carrito?")) return;
    localStorage.setItem("carrito", JSON.stringify([]));
    try { actualizarContadorCarrito(); } catch(_) {}
    try { window.dispatchEvent(new Event('carrito:updated')); } catch(_) {}
    if (typeof cargarCarrito === 'function') {
        try { cargarCarrito(); } catch (e) {}
    }
}

// Función para debug del carrito
function debugCarrito() {
    console.log('=== DEBUG CARRITO ===');
    console.log('localStorage carrito:', localStorage.getItem("carrito"));
    console.log('localStorage productos:', localStorage.getItem("productos"));
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    console.log('Carrito parseado:', carrito);
    console.log('Número de items:', carrito.length);
    console.log('Total items:', carrito.reduce((sum, item) => sum + item.cantidad, 0));
}

// Controles de cantidad por ítem
function incrementarCantidad(id) {
    try {
        const raw = localStorage.getItem('carrito')
        const carrito = raw ? JSON.parse(raw) : []
        const idx = carrito.findIndex(i => String(i.id) === String(id))
        if (idx >= 0) {
            carrito[idx].cantidad = (carrito[idx].cantidad || 1) + 1
            carrito[idx].total = (carrito[idx].precio || 0) * carrito[idx].cantidad
            localStorage.setItem('carrito', JSON.stringify(carrito))
            try { actualizarContadorCarrito() } catch(_) {}
            try { window.dispatchEvent(new Event('carrito:updated')) } catch(_) {}
            if (typeof cargarCarrito === 'function') { try { cargarCarrito() } catch(_) {} }
        }
    } catch(e) { console.error('[Carrito] incrementarCantidad error', e) }
}

async function decrementarCantidad(id) {
    try {
        const raw = localStorage.getItem('carrito')
        let carrito = raw ? JSON.parse(raw) : []
        const idx = carrito.findIndex(i => String(i.id) === String(id))
        if (idx >= 0) {
            const nueva = Math.max(0, (carrito[idx].cantidad || 1) - 1)
            if (nueva <= 0) {
                const nombre = carrito[idx]?.nombre || 'este producto'
                const ok = await confirmBootstrap(
                  'Eliminar del carrito',
                  `¿Deseas eliminar "${nombre}" del carrito?`
                )
                if (!ok) return
                carrito.splice(idx, 1)
            } else {
                carrito[idx].cantidad = nueva
                carrito[idx].total = (carrito[idx].precio || 0) * nueva
            }
            localStorage.setItem('carrito', JSON.stringify(carrito))
            try { actualizarContadorCarrito() } catch(_) {}
            try { window.dispatchEvent(new Event('carrito:updated')) } catch(_) {}
            if (typeof cargarCarrito === 'function') { try { cargarCarrito() } catch(_) {} }
        }
    } catch(e) { console.error('[Carrito] decrementarCantidad error', e) }
}

async function eliminarItem(id) {
    try {
        const raw = localStorage.getItem('carrito')
        let carrito = raw ? JSON.parse(raw) : []
        const idx = carrito.findIndex(i => String(i.id) === String(id))
        const nombre = idx >=0 ? (carrito[idx]?.nombre || 'este producto') : 'este producto'
        const ok = await confirmBootstrap('Eliminar del carrito', `¿Deseas eliminar "${nombre}" del carrito?`)
        if (!ok) return
        carrito = carrito.filter(i => String(i.id) !== String(id))
        localStorage.setItem('carrito', JSON.stringify(carrito))
        try { actualizarContadorCarrito() } catch(_) {}
        try { window.dispatchEvent(new Event('carrito:updated')) } catch(_) {}
        if (typeof cargarCarrito === 'function') { try { cargarCarrito() } catch(_) {} }
    } catch(e) { console.error('[Carrito] eliminarItem error', e) }
}

// Utilidad: confirmar con Bootstrap (modal). Fallback a window.confirm
function ensureBootstrap(){
  return new Promise((resolve)=>{
    const hasCss = !!document.querySelector("link[href*='bootstrap.min.css']")
    const hasJs = !!window.bootstrap
    const tasks = []
    if (!hasCss){
      const l = document.createElement('link'); l.rel='stylesheet'; l.href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css'; document.head.appendChild(l)
    }
    if (!hasJs){
      const s = document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js'; s.async=true; s.onload=()=>resolve(); document.body.appendChild(s); return
    }
    resolve()
  })
}

function confirmBootstrap(titulo, mensaje){
  return new Promise(async (res)=>{
    try {
      await ensureBootstrap()
      // Inyectar overrides oscuros DESPUÉS de Bootstrap para asegurar prioridad
      const styleId = 'bootstrap-dark-overrides'
      if (!document.getElementById(styleId)) {
        const st = document.createElement('style')
        st.id = styleId
        st.textContent = `
          .modal-backdrop { background-color:#000 !important; opacity:.7 !important; }
          .modal-backdrop.show { opacity:.7 !important; }
          body.modal-open { background-color:#1a1a1a !important; }
        `
        document.head.appendChild(st)
      }
      const id = 'modal-confirm-carrito'
      let modalEl = document.getElementById(id)
      if (modalEl) modalEl.remove()
      modalEl = document.createElement('div')
      modalEl.id = id
      modalEl.className = 'modal fade'
      modalEl.tabIndex = -1
      modalEl.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content bg-dark text-light border border-primary">
            <div class="modal-header">
              <h5 class="modal-title">${titulo}</h5>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body"><p class="mb-0">${mensaje}</p></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
              <button type="button" class="btn btn-danger" id="btn-confirm-ok">Eliminar</button>
            </div>
          </div>
        </div>`
      document.body.appendChild(modalEl)
      const modal = new window.bootstrap.Modal(modalEl)
      modalEl.querySelector('#btn-confirm-ok').onclick = ()=>{ try{ modal.hide() }catch(_){} res(true) }
      modalEl.addEventListener('hidden.bs.modal', ()=>{ res(false); setTimeout(()=>modalEl.remove(), 0) }, { once:true })
      modal.show()
    } catch {
      res(window.confirm(mensaje))
    }
  })
}

// Inicializar contador al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Carrito.js inicializado');
    debugCarrito();
    actualizarContadorCarrito();
});