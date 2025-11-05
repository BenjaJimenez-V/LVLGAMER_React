import { useEffect } from 'react'
function Admin_Productos() {
  useEffect(() => {
    function loadScript(src){
      return new Promise((resolve,reject)=>{
        if (document.querySelector(`script[src='${src}']`)) return resolve()
        const s = document.createElement('script'); s.async=true; s.src=src; s.onload=()=>resolve(); s.onerror=(e)=>reject(e); document.body.appendChild(s)
      })
    }
    function isAdmin(){
      try { const s = JSON.parse(localStorage.getItem('session_user')); if (!s) return false; if ((s.role||'').toLowerCase()==='admin') return true; const em=(s.email||'').toLowerCase(); return em==='admin@duoc.cl'||em==='admin@duoc,cl'; } catch(_) { return false }
    }
    (async ()=>{
      try{
        await loadScript('/js/admin_guard.js')
        if (!isAdmin()) { window.location.href = '/login_register'; return }
        await loadScript('/js/admin_productos.js')
        document.dispatchEvent(new Event('DOMContentLoaded'))
        console.log('[Admin Productos] scripts cargados', {
          resetFormularioProducto: typeof window.resetFormularioProducto,
          guardarProducto: typeof window.guardarProducto,
          exportarProductos: typeof window.exportarProductos,
        })
      }catch(e){ console.error('[Admin Productos] error cargando scripts', e) }
    })()
  }, [])
  return (
    <main className="panel">
      <div className="grid">
        <section className="card">
          <h2>Listado de Productos</h2>
          <div className="toolbar">
            <button className="btn" onClick={() => window.resetFormularioProducto && window.resetFormularioProducto()}>➕ Nuevo Producto</button>
            <button className="btn sec" onClick={() => window.exportarProductos && window.exportarProductos()}>⬇️ Exportar</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody id="tabla-productos"></tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h2>Formulario Producto</h2>
          <form id="form-producto" onSubmit={(e) => window.guardarProducto && window.guardarProducto(e)}>
            <input type="hidden" id="prod-index" defaultValue="" />

            <label htmlFor="prod-codigo">Código (min 3)</label>
            <input id="prod-codigo" minLength={3} required placeholder="ej: P-1001" />

            <label htmlFor="prod-nombre">Nombre (máx 100)</label>
            <input id="prod-nombre" maxLength={100} required placeholder="ej: Teclado Mecánico RGB" />

            <label htmlFor="prod-descripcion">Descripción (opcional, máx 500)</label>
            <textarea id="prod-descripcion" maxLength={500} rows={3} placeholder="Descripción del producto..."></textarea>

            <div className="grid">
              <div>
                <label htmlFor="prod-precio">Precio (≥ 0)</label>
                <input id="prod-precio" type="number" min={0} step={0.01} required />
              </div>
              <div>
                <label htmlFor="prod-stock">Stock (entero ≥ 0)</label>
                <input id="prod-stock" type="number" min={0} step={1} required />
              </div>
            </div>

            <div className="grid">
              <div>
                <label htmlFor="prod-stockcrit">Stock Crítico (opcional, entero ≥ 0)</label>
                <input id="prod-stockcrit" type="number" min={0} step={1} />
              </div>
              <div>
                <label htmlFor="prod-categoria">Categoría</label>
                <select id="prod-categoria" required>
                  <option value="">Seleccione...</option>
                  <option>Consolas</option>
                  <option>PC Gaming</option>
                  <option>Perifericos</option>
                  <option>Sillas</option>
                  <option>Accesorios</option>
                  <option>Juegos de Mesa</option>
                </select>
              </div>
            </div>

            <label htmlFor="prod-imagen">URL Imagen (opcional)</label>
            <input id="prod-imagen" type="url" placeholder="img/teclado.jpg o https://..." />

            <div className="actions-row">
              <button type="submit" className="btn">💾 Guardar</button>
              <button type="button" className="btn danger" onClick={() => window.eliminarProductoActual && window.eliminarProductoActual()}>🗑️ Eliminar</button>
              <button type="button" className="btn sec" onClick={() => window.resetFormularioProducto && window.resetFormularioProducto()}>↩️ Limpiar</button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default Admin_Productos