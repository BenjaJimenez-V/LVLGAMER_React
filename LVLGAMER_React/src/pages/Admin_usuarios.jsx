import { useEffect, useState } from 'react'
import '../css/admin.css'

function Admin_usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [boletas, setBoletas] = useState([])
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null)
  const [comprasUsuario, setComprasUsuario] = useState([])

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
        await loadScript('/js/admin_usuarios.js')
        document.dispatchEvent(new Event('DOMContentLoaded'))

        cargarUsuarios()
        cargarBoletas()
      }catch(e){ console.error('[Admin Usuarios] error cargando scripts', e) }
    })()

    const handleStorage = () => {
      cargarUsuarios()
      cargarBoletas()
    }
    window.addEventListener('storage', handleStorage)

    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const cargarUsuarios = () => {
    try {
      const usuariosData = JSON.parse(localStorage.getItem('usuarios') || '[]')
      setUsuarios(usuariosData)
    } catch (e) {
      console.error('Error cargando usuarios', e)
      setUsuarios([])
    }
  }

  const cargarBoletas = () => {
    try {
      const boletasData = JSON.parse(localStorage.getItem('boletas') || '[]')
      setBoletas(boletasData)
    } catch (e) {
      console.error('Error cargando boletas', e)
      setBoletas([])
    }
  }

  const verComprasUsuario = (correo) => {
    setUsuarioSeleccionado(correo)
    const compras = boletas.filter(b => b.cliente?.correo === correo)
    setComprasUsuario(compras)
  }

  const formatearFecha = (fechaISO) => {
    try {
      const fecha = new Date(fechaISO)
      return fecha.toLocaleDateString('es-CL', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric'
      })
    } catch {
      return fechaISO
    }
  }

  return (
    <main className="panel">
      <div className="grid-1">
        <section className="card">
          <h2>Listado de Usuarios</h2>
          <div className="toolbar">
            <button className="btn" onClick={() => window.resetFormularioUsuario && window.resetFormularioUsuario()}>➕ Nuevo Usuario</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>RUN</th>
                  <th>Nombre</th>
                  <th>Apellidos</th>
                  <th>Correo</th>
                  <th>Tipo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody id="tabla-usuarios"></tbody>
            </table>
          </div>
        </section>

        <section className="card">
          <h2>Formulario Usuario</h2>
          <form id="form-usuario" onSubmit={(e) => window.guardarUsuario && window.guardarUsuario(e)}>
            <input type="hidden" id="user-index" defaultValue="" />

            <label htmlFor="user-run">RUN (7-9, sin puntos ni guion)</label>
            <input id="user-run" minLength={7} maxLength={9} required placeholder="19011022K" />

            <label htmlFor="user-nombre">Nombre (máx 50)</label>
            <input id="user-nombre" maxLength={50} required />

            <label htmlFor="user-apellidos">Apellidos (máx 100)</label>
            <input id="user-apellidos" maxLength={100} required />

            <label htmlFor="user-correo">Correo</label>
            <input id="user-correo" type="email" maxLength={100} required placeholder="nombre@duoc.cl" />

            <div className="grid">
              <div>
                <label htmlFor="user-fecha">Fecha Nacimiento (opcional)</label>
                <input id="user-fecha" type="date" />
              </div>
              <div>
                <label htmlFor="user-tipo">Tipo Usuario</label>
                <select id="user-tipo" required>
                  <option value="">Seleccione...</option>
                  <option>Administrador</option>
                  <option>Cliente</option>
                  <option>Vendedor</option>
                </select>
              </div>
            </div>

            <div className="grid">
              <div>
                <label htmlFor="user-region">Región</label>
                <select id="user-region" required onChange={() => window.cargarComunas && window.cargarComunas()}>
                  <option value="">Seleccione...</option>
                </select>
              </div>
              <div>
                <label htmlFor="user-comuna">Comuna</label>
                <select id="user-comuna" required>
                  <option value="">Seleccione...</option>
                </select>
              </div>
            </div>

            <label htmlFor="user-direccion">Dirección (máx 300)</label>
            <input id="user-direccion" maxLength={300} required />

            <div className="actions-row">
              <button type="submit" className="btn">💾 Guardar</button>
              <button type="button" className="btn danger" onClick={() => window.eliminarUsuarioActual && window.eliminarUsuarioActual()}>🗑️ Eliminar</button>
              <button type="button" className="btn sec" onClick={() => window.resetFormularioUsuario && window.resetFormularioUsuario()}>↩️ Limpiar</button>
            </div>
          </form>
        </section>
      </div>

      {/* Historial de Compras por Usuario */}
      <section className="card" style={{ marginTop: '30px', backgroundColor: '#111', padding: '20px', borderRadius: '8px', border: '2px solid #39ff14' }}>
        <h2 style={{ color: '#39ff14', marginBottom: '20px' }}>🛒 Historial de Compras por Usuario</h2>
        
        {/* Botones para filtrar por usuario */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          <button 
            className="btn"
            onClick={() => {
              setUsuarioSeleccionado(null)
              setComprasUsuario([])
            }}
            style={{ backgroundColor: usuarioSeleccionado ? '#333' : '#39ff14', color: usuarioSeleccionado ? '#fff' : '#000' }}
          >
            Todos los Usuarios
          </button>
          {boletas.map((boleta, idx) => {
            const correo = boleta.cliente?.correo
            const nombre = `${boleta.cliente?.nombre} ${boleta.cliente?.apellidos}`
            if (!correo) return null
            return (
              <button 
                key={idx}
                className="btn"
                onClick={() => verComprasUsuario(correo)}
                style={{ 
                  backgroundColor: usuarioSeleccionado === correo ? '#39ff14' : '#333', 
                  color: usuarioSeleccionado === correo ? '#000' : '#fff' 
                }}
              >
                {nombre}
              </button>
            )
          })}
        </div>

        {/* Lista de compras */}
        {usuarioSeleccionado && comprasUsuario.length === 0 ? (
          <p style={{ color: '#39ff14', textAlign: 'center', padding: '40px' }}>
            Este usuario no tiene compras registradas
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', color: '#fff', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#0a0a0a', borderBottom: '2px solid #39ff14' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Fecha</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Orden</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Usuario</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Productos</th>
                  <th style={{ padding: '10px', textAlign: 'right' }}>Total</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {(usuarioSeleccionado ? comprasUsuario : boletas).map(boleta => (
                  <tr key={boleta.id} style={{ borderBottom: '1px solid #333' }}>
                    <td style={{ padding: '10px' }}>{formatearFecha(boleta.fecha)}</td>
                    <td style={{ padding: '10px' }}>{boleta.numeroOrden}</td>
                    <td style={{ padding: '10px' }}>
                      {boleta.cliente.nombre} {boleta.cliente.apellidos}
                      <br />
                      <small style={{ color: '#888' }}>{boleta.cliente.correo}</small>
                    </td>
                    <td style={{ padding: '10px' }}>
                      {boleta.productos?.map(p => `${p.nombre} x${p.cantidad}`).join(', ') || 'N/A'}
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
    </main>
  )
}

export default Admin_usuarios
