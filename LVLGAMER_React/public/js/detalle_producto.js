/**
 * detalle_producto.js
 * Propósito: Renderizar la vista de detalle de un producto.
 * Flujo:
 * 1) Lee el parámetro `id` de la URL.
 * 2) Carga productos desde localStorage y busca el producto con ese id.
 * 3) Pinta la UI (imagen, nombre, descripción, precio, stock).
 * 4) Conecta el botón "Agregar al Carrito" con agregarAlCarrito(id).
 */
// Detalle de Producto
(function(){
  // ===== Descuentos para usuarios con sesión (no admin) =====
  function getSessionUser(){ try { return JSON.parse(localStorage.getItem('session_user')) } catch(_) { return null } }
  function isEligibleUser(){ const s = getSessionUser(); return !!s && s.role !== 'admin'; }
  function getDiscountPercent(producto){
    if (String(producto.categoria).toLowerCase() === 'consolas') return 0.25;
    const isPeriferico = String(producto.categoria).toLowerCase() === 'perifericos';
    const isKeyboardOrMouse = /(teclado|keyboard|rat[óo]n|mouse)/i.test(producto.nombre || '');
    if (isPeriferico && isKeyboardOrMouse) return 0.30;
    return 0;
  }
  function getDisplayPrice(producto){
    if (!isEligibleUser()) return { price: producto.precio, original: null };
    const pct = getDiscountPercent(producto);
    if (!pct) return { price: producto.precio, original: null };
    const discounted = Math.round((producto.precio || 0) * (1 - pct));
    return { price: discounted, original: producto.precio, pct };
  }
  function qs(param){
    const u = new URL(window.location.href);
    return u.searchParams.get(param);
  }
  function getProductos(){ try { return JSON.parse(localStorage.getItem('productos')) || []; } catch(_) { return []; } }

  function render(){
    const id = Number(qs('id'));
    const prods = getProductos();
    const p = prods.find(x => x.id === id);
    const wrap = document.getElementById('detalle-producto');
    if (!p) {
      wrap.innerHTML = '<p>Producto no encontrado. <a href="productos.html">Volver</a></p>';
      return;
    }
    const precioInfo = getDisplayPrice(p);
    const precioHtml = precioInfo.original
      ? `<p class="precio">Precio: <span style="text-decoration:line-through; opacity:.7; margin-right:6px;">$${(precioInfo.original||0).toLocaleString()} CLP</span> <strong>$${(precioInfo.price||0).toLocaleString()} CLP</strong> <span class="badge" style="background:#198754; margin-left:6px;">-${Math.round(precioInfo.pct*100)}%</span></p>`
      : `<p class="precio">Precio: $${(p.precio||0).toLocaleString()} CLP</p>`;
    wrap.innerHTML = `
      <div class="detalle-img"><img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/placeholder.jpg'"></div>
      <div class="detalle-info">
        <h1>${p.nombre}</h1>
        <p class="categoria">Categoría: ${p.categoria}</p>
        <p class="descripcion">${p.descripcion}</p>
        ${precioHtml}
        <p class="stock">Stock: ${p.stock ?? 0} unidades</p>
        <div class="acciones">
          <button class="btn" id="btn-agregar">🎮 Agregar al Carrito</button>
          <a class="btn sec" href="productos.html">← Volver</a>
        </div>
      </div>
    `;

    const btn = document.getElementById('btn-agregar');
    btn.addEventListener('click', function(){
      if (typeof agregarAlCarrito === 'function') {
        agregarAlCarrito(p.id);
      } else {
        alert('Función de carrito no disponible');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', render);
})();
