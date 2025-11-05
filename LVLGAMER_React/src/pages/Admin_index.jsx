import '../css/admin.css'
import { useEffect, useState } from 'react'

function Admin_index() {
  const [boletas, setBoletas] = useState([])
  const [productosCriticos, setProductosCriticos] = useState([])

  useEffect(() => {
    function loadScript(src){
      return new Promise((resolve,reject)=>{
        if (document.querySelector(`script[src='${src}']`)) return resolve()
        const s = document.createElement('script'); s.async=true; s.src=src; s.onload=()=>resolve(); s.onerror=(e)=>reject(e); document.body.appendChild(s)
      })
    }
    function isAdmin(){
      try { const s = JSON.parse(localStorage.getItem('session_user')); if (!s) return false; if ((s.role||'').toLowerCase()==='admin') return true; const em = (s.email||'').toLowerCase(); return em==='admin@duoc.cl' || em==='admin@duoc,cl'; } catch(_) { return false }
    }
    (async ()=>{
      try {
        await loadScript('/js/admin_guard.js')
        if (!isAdmin()) { window.location.href = '/login_register'; return }
        console.log('[Admin] Guard cargado y sesión válida')
        
        // Cargar boletas y productos críticos
        cargarBoletas()
        cargarProductosCriticos()
      } catch(e){ console.error('[Admin] Error cargando admin_guard', e) }
    })()

    const handleStorage = () => {
      cargarBoletas()
      cargarProductosCriticos()
    }
    window.addEventListener('storage', handleStorage)

    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const cargarBoletas = () => {
    try {
      const boletasData = JSON.parse(localStorage.getItem('boletas') || '[]')
      setBoletas(boletasData)
    } catch (e) {
      console.error('Error cargando boletas', e)
      setBoletas([])
    }
  }

  const cargarProductosCriticos = () => {
    try {
      const productos = JSON.parse(localStorage.getItem('productos') || '[]')
      // Productos críticos son aquellos con stock bajo (menos de 5 unidades)
      const criticos = productos
        .filter(p => p.stock !== undefined && p.stock < 5)
        .map(p => ({
          id: p.id,
          nombre: p.nombre,
          stock: p.stock,
          categoria: p.categoria
        }))
      setProductosCriticos(criticos)
    } catch (e) {
      console.error('Error cargando productos críticos', e)
      setProductosCriticos([])
    }
  }

  const formatearFecha = (fechaISO) => {
    try {
      const fecha = new Date(fechaISO)
      return fecha.toLocaleDateString('es-CL', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return fechaISO
    }
  }

  return (
    <main className="contenido" style={{ padding: '20px' }}>
      <h1 style={{ color: '#39ff14', marginBottom: '30px' }}>¡Bienvenido, Administrador! 🎮</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        {/* Productos Críticos */}
        <section className="card" style={{ backgroundColor: '#111', padding: '20px', borderRadius: '8px', border: '2px solid #dc3545' }}>
          <h2 style={{ color: '#dc3545', marginBottom: '20px' }}>⚠️ Productos Críticos (Stock Bajo)</h2>
          {productosCriticos.length === 0 ? (
            <p style={{ color: '#39ff14', textAlign: 'center', padding: '20px' }}>
              ✅ No hay productos con stock crítico
            </p>
          ) : (
            <div style={{ overflowY: 'auto', maxHeight: '400px' }}>
              <table style={{ width: '100%', color: '#fff' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #39ff14' }}>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Producto</th>
                    <th style={{ padding: '10px', textAlign: 'left' }}>Categoría</th>
                    <th style={{ padding: '10px', textAlign: 'right' }}>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {productosCriticos.map(producto => (
                    <tr key={producto.id} style={{ borderBottom: '1px solid #333' }}>
                      <td style={{ padding: '10px' }}>{producto.nombre}</td>
                      <td style={{ padding: '10px' }}>{producto.categoria}</td>
                      <td style={{ padding: '10px', textAlign: 'right', color: '#dc3545', fontWeight: 'bold' }}>
                        {producto.stock}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Estadísticas Rápidas */}
        <section className="card" style={{ backgroundColor: '#111', padding: '20px', borderRadius: '8px', border: '2px solid #39ff14' }}>
          <h2 style={{ color: '#39ff14', marginBottom: '20px' }}>📊 Estadísticas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#0a0a0a', borderRadius: '4px' }}>
              <span style={{ color: '#fff' }}>Total Boletas:</span>
              <span style={{ color: '#39ff14', fontWeight: 'bold' }}>{boletas.length}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#0a0a0a', borderRadius: '4px' }}>
              <span style={{ color: '#fff' }}>Productos Críticos:</span>
              <span style={{ color: '#dc3545', fontWeight: 'bold' }}>{productosCriticos.length}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', backgroundColor: '#0a0a0a', borderRadius: '4px' }}>
              <span style={{ color: '#fff' }}>Total Ventas:</span>
              <span style={{ color: '#39ff14', fontWeight: 'bold' }}>
                ${boletas.reduce((sum, b) => sum + (b.total || 0), 0).toLocaleString()} CLP
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Historial de Boletas */}
      <section className="card" style={{ backgroundColor: '#111', padding: '20px', borderRadius: '8px', border: '2px solid #39ff14' }}>
        <h2 style={{ color: '#39ff14', marginBottom: '20px' }}>📋 Historial de Boletas</h2>
        {boletas.length === 0 ? (
          <p style={{ color: '#39ff14', textAlign: 'center', padding: '40px' }}>
            No hay boletas registradas aún
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', color: '#fff', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#0a0a0a', borderBottom: '2px solid #39ff14' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Fecha</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Orden</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Cliente</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Productos</th>
                  <th style={{ padding: '10px', textAlign: 'right' }}>Total</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {boletas.map(boleta => (
                  <tr key={boleta.id} style={{ borderBottom: '1px solid #333' }}>
                    <td style={{ padding: '10px' }}>{formatearFecha(boleta.fecha)}</td>
                    <td style={{ padding: '10px' }}>{boleta.numeroOrden}</td>
                    <td style={{ padding: '10px' }}>
                      {boleta.cliente.nombre} {boleta.cliente.apellidos}
                      <br />
                      <small style={{ color: '#888' }}>{boleta.cliente.correo}</small>
                    </td>
                    <td style={{ padding: '10px' }}>
                      {boleta.productos?.length || 0} items
                    </td>
                    <td style={{ padding: '10px', textAlign: 'right', color: '#39ff14', fontWeight: 'bold' }}>
                      ${boleta.total?.toLocaleString() || 0} CLP
                    </td>
                    <td style={{ padding: '10px' }}>
                      <span style={{ 
                        backgroundColor: '#39ff14', 
                        color: '#000', 
                        padding: '5px 10px', 
                        borderRadius: '4px',
                        fontWeight: 'bold',
                        fontSize: '0.85rem'
                      }}>
                        {boleta.estado || 'Completada'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div style={{ marginTop: '30px', color: '#fff', textAlign: 'center' }}>
        <p>Panel de control de Level-Up Gamer - Gestiona tu tienda desde aquí</p>
        <p style={{ color: '#888', fontSize: '0.9rem' }}>
          Última actualización: {new Date().toLocaleString('es-CL')}
        </p>
      </div>
    </main>
  )
}

export default Admin_index
