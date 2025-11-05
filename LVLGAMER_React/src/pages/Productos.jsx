import '../css/productos.css'
import { useEffect } from 'react'
function Productos() {
  useEffect(() => {
    let cancelled = false

    function loadScript(src) {
      return new Promise((resolve, reject) => {
        // Si ya existe un script con ese src, resolver inmediatamente
        const existing = Array.from(document.querySelectorAll('script')).find(s => s.src.endsWith(src))
        if (existing) return resolve()
        const s = document.createElement('script')
        s.async = true
        s.src = src
        s.onload = () => resolve()
        s.onerror = (e) => reject(e)
        document.body.appendChild(s)
      })
    }

    async function bootstrap() {
      try {
        // Cargar scripts legacy desde public/ (ruta absoluta en Vite)
        // 1) carrito primero (define agregarAlCarrito)
        await loadScript('/js/carrito.js')
        // 2) luego producto (render y seed de productos)
        await loadScript('/js/producto.js')

        // Simular DOMContentLoaded para que los inicializadores legacy se ejecuten
        document.dispatchEvent(new Event('DOMContentLoaded'))

        // Forzar inicialización si el evento no disparó algo
        if (window.initFiltrosProductos) window.initFiltrosProductos()
        if (window.actualizarContadorCarrito) window.actualizarContadorCarrito()

        // Shim: reescribir links de detalle a rutas SPA si existen
        const container = document.getElementById('lista-productos')
        if (container) {
          container.querySelectorAll("a[href^='detalle_producto.html']").forEach(a => {
            const url = new URL(a.getAttribute('href'), window.location.origin)
            const id = url.searchParams.get('id')
            if (id) a.setAttribute('href', `/producto/${id}`)
          })
        }

        if (!cancelled) {
          console.log('[Productos] Scripts legacy cargados:', {
            filtrarProductos: typeof window.filtrarProductos,
            vaciarCarritoLS: typeof window.vaciarCarritoLS,
            agregarAlCarrito: typeof window.agregarAlCarrito,
            productosLS: !!localStorage.getItem('productos'),
            carritoLS: !!localStorage.getItem('carrito'),
          })
        }
      } catch (err) {
        console.error('[Productos] Error cargando scripts legacy', err)
      }
    }

    bootstrap()
    return () => { cancelled = true }
  }, [])
  return (
    <main>
      <section className="galeria">
        <h2>Catálogo de Productos</h2>

        <div className="filtros">
          <button
            className="btn-filtro active"
            data-categoria="todos"
            onClick={(e) => window.filtrarProductos && window.filtrarProductos('todos', e.currentTarget)}
          >
            Todos los Productos
          </button>
          <button className="btn-filtro" data-categoria="Consolas" onClick={(e) => window.filtrarProductos && window.filtrarProductos('Consolas', e.currentTarget)}>Consolas</button>
          <button className="btn-filtro" data-categoria="PC Gaming" onClick={(e) => window.filtrarProductos && window.filtrarProductos('PC Gaming', e.currentTarget)}>PC Gaming</button>
          <button className="btn-filtro" data-categoria="Perifericos" onClick={(e) => window.filtrarProductos && window.filtrarProductos('Perifericos', e.currentTarget)}>Periféricos</button>
          <button className="btn-filtro" data-categoria="Sillas" onClick={(e) => window.filtrarProductos && window.filtrarProductos('Sillas', e.currentTarget)}>Sillas Gamer</button>
          <button className="btn-filtro" data-categoria="Accesorios" onClick={(e) => window.filtrarProductos && window.filtrarProductos('Accesorios', e.currentTarget)}>Accesorios</button>
          <button className="btn-filtro" data-categoria="Juegos de Mesa" onClick={(e) => window.filtrarProductos && window.filtrarProductos('Juegos de Mesa', e.currentTarget)}>Juegos de Mesa</button>
        </div>

        <div className="productos-contenedor" id="lista-productos">
          <div className="cargando">Cargando productos...</div>
        </div>
      </section>

      <section className="carrito">
        <div className="resumen-carrito">
          <h3>Resumen del Carrito</h3>
          <p>
            Items: <span id="contador-carrito">0</span>
          </p>
          <a href="/carrito" className="btn-ver-carrito">Ver Carrito</a>
          <button
            className="btn-vaciar"
            style={{ marginLeft: '10px' }}
            onClick={() => window.vaciarCarritoLS && window.vaciarCarritoLS()}
          >
            Vaciar Carrito
          </button>
        </div>
      </section>
    </main>
  )
}

export default Productos
