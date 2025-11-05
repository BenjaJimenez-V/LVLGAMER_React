import '../css/carrito.css'
import { useEffect, useState } from 'react'

// Función para simular el procesamiento de pagos
function procesarPago(datosCliente, datosDireccion) {
  const carrito = JSON.parse(localStorage.getItem('carrito') || '[]')
  
  if (!carrito.length) {
    alert('⚠️ Tu carrito está vacío. Agrega productos antes de continuar.')
    return
  }

  // Validar datos del formulario
  if (!datosCliente.nombre || !datosCliente.apellidos || !datosCliente.correo) {
    alert('⚠️ Por favor completa todos los campos de información del cliente.')
    return
  }

  if (!datosDireccion.calle || !datosDireccion.region || !datosDireccion.comuna) {
    alert('⚠️ Por favor completa los campos obligatorios de la dirección de entrega.')
    return
  }

  // Calcular totales
  const subtotal = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
  const envio = subtotal > 0 ? 0 : 0
  const total = subtotal + envio

  // Solicitar datos de tarjeta para prueba
  const numeroTarjeta = prompt(
    '🧪 MODO PRUEBA - Ingresa datos de tarjeta:\n\n' +
    'TARJETAS DE PRUEBA:\n' +
    '✅ Exitosas: 4111111111111111, 4242424242424242, 5555555555554444\n' +
    '❌ Fallidas: 4000000000000002, 4000000000009995, 4000000000000069\n\n' +
    'Ingresa número de tarjeta:'
  )

  if (!numeroTarjeta) {
    alert('❌ Pago cancelado.')
    return
  }

  // Determinar si es tarjeta de prueba exitosa o fallida
  const tarjetasExitosas = ['4111111111111111', '4242424242424242', '5555555555554444']
  const tarjetasFallidas = ['4000000000000002', '4000000000009995', '4000000000000069']

  const esExitosa = tarjetasExitosas.includes(numeroTarjeta.trim())
  const esFallida = tarjetasFallidas.includes(numeroTarjeta.trim())
  const pagoExitoso = esExitosa || (!esFallida && Math.random() > 0.3)

  // Guardar datos del pago
  const datosPago = {
    carrito,
    cliente: datosCliente,
    direccion: datosDireccion,
    subtotal,
    envio,
    total,
    numeroOrden: `#${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}`,
    codigoOrden: 'ORDER' + Math.floor(Math.random() * 100000),
    exito: pagoExitoso
  }

  localStorage.setItem('datosPago', JSON.stringify(datosPago))

  if (pagoExitoso) {
    // Guardar boleta en historial
    const boleta = {
      id: Date.now(),
      fecha: new Date().toISOString(),
      numeroOrden: datosPago.numeroOrden,
      codigoOrden: datosPago.codigoOrden,
      cliente: datosCliente,
      direccion: datosDireccion,
      productos: carrito.map(item => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      })),
      subtotal,
      envio,
      total,
      estado: 'Completada'
    }

    // Guardar en historial de boletas
    try {
      const boletas = JSON.parse(localStorage.getItem('boletas') || '[]')
      boletas.unshift(boleta) // Agregar al inicio
      localStorage.setItem('boletas', JSON.stringify(boletas))
    } catch (e) {
      console.error('Error guardando boleta', e)
    }

    localStorage.setItem('carrito', '[]')
    if (window.actualizarContadorCarrito) window.actualizarContadorCarrito()
    
    setTimeout(() => {
      window.location.href = '/confirmacion-pago'
    }, 500)
  } else {
    setTimeout(() => {
      window.location.href = '/error-pago'
    }, 500)
  }
}

function Carrito() {
  const [carrito, setCarrito] = useState([])
  const [total, setTotal] = useState(0)
  const [datosCliente, setDatosCliente] = useState({
    nombre: '',
    apellidos: '',
    correo: ''
  })
  const [datosDireccion, setDatosDireccion] = useState({
    calle: '',
    numero: '',
    departamento: '',
    region: '',
    comuna: '',
    indicaciones: ''
  })

  // Cargar carrito y calcular total
  useEffect(() => {
    // Cargar script de carrito.js para tener acceso a las funciones
    function loadScript(src) {
      return new Promise((resolve, reject) => {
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

    const cargarCarrito = async () => {
      try {
        await loadScript('/js/carrito.js')
        document.dispatchEvent(new Event('DOMContentLoaded'))

        const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(carritoData)
        
        const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
        setTotal(totalCalc)
          } catch (e) {
        console.error('Error cargando carrito', e)
      }
    }

    cargarCarrito()
    
    // Suscribirse a cambios
    const handleStorage = (e) => {
      if (e.key === 'carrito') {
        const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(carritoData)
        const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
        setTotal(totalCalc)
      }
    }
    window.addEventListener('storage', handleStorage)
    window.addEventListener('carrito:updated', () => {
      const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
      setCarrito(carritoData)
      const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
      setTotal(totalCalc)
    })

    return () => {
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  // Funciones de control
  const handleIncrementar = async (id) => {
    try {
      if (typeof window.incrementarCantidad === 'function') {
        await window.incrementarCantidad(id)
        const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(carritoData)
        const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
        setTotal(totalCalc)
      }
    } catch (e) {
      console.error('Error incrementando cantidad', e)
    }
  }

  const handleDecrementar = async (id) => {
    try {
      if (typeof window.decrementarCantidad === 'function') {
        await window.decrementarCantidad(id)
        const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(carritoData)
        const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
        setTotal(totalCalc)
      }
    } catch (e) {
      console.error('Error decrementando cantidad', e)
    }
  }

  const handleEliminar = async (id) => {
    try {
      if (typeof window.eliminarItem === 'function') {
        await window.eliminarItem(id)
        const carritoData = JSON.parse(localStorage.getItem('carrito') || '[]')
        setCarrito(carritoData)
        const totalCalc = carritoData.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
        setTotal(totalCalc)
      }
    } catch (e) {
      console.error('Error eliminando item', e)
    }
  }

  const handleVaciarCarrito = () => {
    if (confirm('¿Estás seguro de vaciar todo el carrito?')) {
      localStorage.setItem('carrito', '[]')
      setCarrito([])
      setTotal(0)
      if (window.actualizarContadorCarrito) window.actualizarContadorCarrito()
    }
  }

  const seguirComprando = () => {
    window.location.href = '/productos'
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    procesarPago(datosCliente, datosDireccion)
  }

  return (
    <main className="carrito-page" style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', padding: '100px 20px 40px' }}>
      <section className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ color: '#39ff14', textAlign: 'center', marginBottom: '30px', fontFamily: 'var(--font-header)' }}>
          🛒 Carrito de compra
        </h1>

        {/* Tabla de productos */}
        <div className="cart-table-container" style={{ backgroundColor: '#fff', borderRadius: '8px', marginBottom: '30px', overflow: 'hidden' }}>
          <div style={{ borderBottom: '1px solid #ddd' }}>
            <h3 style={{ padding: '15px 20px', margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>
              Carrito de compra
            </h3>
          </div>
          <div className="table-responsive" style={{ padding: '20px', backgroundColor: '#fff' }}>
            {carrito.length === 0 ? (
              <p className="text-center" style={{ padding: '40px', color: '#666' }}>
                Tu carrito está vacío
              </p>
            ) : (
              <table className="table" style={{ width: '100%', margin: 0 }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Imagen</th>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Nombre</th>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Precio</th>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Cantidad</th>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Subtotal</th>
                    <th style={{ padding: '12px', fontWeight: 'bold' }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {carrito.map((item) => {
                    const img = (item.imagen || '').startsWith('/') ? item.imagen : `/${item.imagen}`
                    const totalItem = item.precio * item.cantidad
                    return (
                      <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
                        <td style={{ padding: '12px', verticalAlign: 'middle' }}>
                          <img 
                            src={img} 
                            alt={item.nombre} 
                            style={{ 
                              width: '80px', 
                              height: '80px', 
                              objectFit: 'contain', 
                              backgroundColor: '#f0f0f0',
                              padding: '5px',
                              borderRadius: '4px'
                            }}
                          />
                        </td>
                        <td style={{ padding: '12px', verticalAlign: 'middle', color: '#333', fontWeight: '500' }}>
                          {item.nombre}
                        </td>
                        <td style={{ padding: '12px', verticalAlign: 'middle', color: '#39ff14', fontWeight: 'bold' }}>
                          ${item.precio?.toLocaleString?.() || item.precio} CLP
                        </td>
                        <td style={{ padding: '12px', verticalAlign: 'middle' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                            <button
                              className="btn btn-sm"
                              onClick={() => handleDecrementar(item.id)}
                              style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              -
                            </button>
                            <span style={{ minWidth: '30px', textAlign: 'center', fontWeight: 'bold' }}>
                              {item.cantidad}
                            </span>
                            <button
                              className="btn btn-sm"
                              onClick={() => handleIncrementar(item.id)}
                              style={{ backgroundColor: '#39ff14', color: '#000', border: 'none', padding: '5px 12px', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td style={{ padding: '12px', verticalAlign: 'middle', color: '#333', fontWeight: 'bold' }}>
                          ${totalItem.toLocaleString()} CLP
                        </td>
                        <td style={{ padding: '12px', verticalAlign: 'middle' }}>
                          <button
                            className="btn btn-sm"
                            onClick={() => handleEliminar(item.id)}
                            style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}
                          >
                            Eliminar
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
        </div>
          <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderTop: '1px solid #ddd', textAlign: 'right' }}>
            <div style={{ marginBottom: '10px', fontSize: '1.2rem', fontWeight: 'bold', color: '#333' }}>
              Total a pagar: $ <span>{total.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={seguirComprando}
                style={{ backgroundColor: '#0066CC', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Seguir Comprando
              </button>
              <button
                onClick={handleVaciarCarrito}
                style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Borrar Carrito
              </button>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Información del cliente */}
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '1.2rem', color: '#333' }}>
              Información del cliente
            </h3>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={datosCliente.nombre}
                  onChange={(e) => setDatosCliente({...datosCliente, nombre: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Apellidos</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={datosCliente.apellidos}
                  onChange={(e) => setDatosCliente({...datosCliente, apellidos: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Correo</label>
                <input
                  type="email"
                  className="form-control"
                  required
                  value={datosCliente.correo}
                  onChange={(e) => setDatosCliente({...datosCliente, correo: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
            </div>
          </div>

          {/* Dirección de entrega */}
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '1.2rem', color: '#333' }}>
              Dirección de entrega de los productos
            </h3>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Calle</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={datosDireccion.calle}
                  onChange={(e) => setDatosDireccion({...datosDireccion, calle: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
              <div className="col-md-2 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>N°</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: 123"
                  value={datosDireccion.numero}
                  onChange={(e) => setDatosDireccion({...datosDireccion, numero: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Departamento (opcional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej: 603"
                  value={datosDireccion.departamento}
                  onChange={(e) => setDatosDireccion({...datosDireccion, departamento: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Región</label>
                <select
                  className="form-select"
                  required
                  value={datosDireccion.region}
                  onChange={(e) => setDatosDireccion({...datosDireccion, region: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                >
                  <option value="">Selecciona una región</option>
                  <option value="Arica y Parinacota">Arica y Parinacota</option>
                  <option value="Tarapacá">Tarapacá</option>
                  <option value="Antofagasta">Antofagasta</option>
                  <option value="Atacama">Atacama</option>
                  <option value="Coquimbo">Coquimbo</option>
                  <option value="Valparaíso">Valparaíso</option>
                  <option value="Metropolitana">Región Metropolitana de Santiago</option>
                  <option value="O'Higgins">O'Higgins</option>
                  <option value="Maule">Maule</option>
                  <option value="Ñuble">Ñuble</option>
                  <option value="Biobío">Biobío</option>
                  <option value="Araucanía">Araucanía</option>
                  <option value="Los Ríos">Los Ríos</option>
                  <option value="Los Lagos">Los Lagos</option>
                  <option value="Aysén">Aysén</option>
                  <option value="Magallanes">Magallanes</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Comuna</label>
                <select
                  className="form-select"
                  required
                  value={datosDireccion.comuna}
                  onChange={(e) => setDatosDireccion({...datosDireccion, comuna: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                >
                  <option value="">Selecciona una comuna</option>
                  <option value="Cerrillos">Cerrillos</option>
                  <option value="Cerro Navia">Cerro Navia</option>
                  <option value="Conchalí">Conchalí</option>
                  <option value="El Bosque">El Bosque</option>
                  <option value="Estación Central">Estación Central</option>
                  <option value="Huechuraba">Huechuraba</option>
                  <option value="Independencia">Independencia</option>
                  <option value="La Cisterna">La Cisterna</option>
                  <option value="La Florida">La Florida</option>
                  <option value="La Granja">La Granja</option>
                  <option value="La Pintana">La Pintana</option>
                  <option value="La Reina">La Reina</option>
                  <option value="Las Condes">Las Condes</option>
                  <option value="Lo Barnechea">Lo Barnechea</option>
                  <option value="Lo Espejo">Lo Espejo</option>
                  <option value="Lo Prado">Lo Prado</option>
                  <option value="Macul">Macul</option>
                  <option value="Maipú">Maipú</option>
                  <option value="Ñuñoa">Ñuñoa</option>
                  <option value="Pedro Aguirre Cerda">Pedro Aguirre Cerda</option>
                  <option value="Peñalolén">Peñalolén</option>
                  <option value="Providencia">Providencia</option>
                  <option value="Pudahuel">Pudahuel</option>
                  <option value="Quilicura">Quilicura</option>
                  <option value="Quinta Normal">Quinta Normal</option>
                  <option value="Recoleta">Recoleta</option>
                  <option value="Renca">Renca</option>
                  <option value="San Joaquín">San Joaquín</option>
                  <option value="San Miguel">San Miguel</option>
                  <option value="San Ramón">San Ramón</option>
                  <option value="Santiago">Santiago</option>
                  <option value="Vitacura">Vitacura</option>
                </select>
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label" style={{ color: '#333', fontWeight: '500' }}>Indicaciones para la entrega (opcional)</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Ej: Entre calles, color del edificio, no tiene timbre."
                  value={datosDireccion.indicaciones}
                  onChange={(e) => setDatosDireccion({...datosDireccion, indicaciones: e.target.value})}
                  style={{ backgroundColor: '#f8f9fa', border: '1px solid #ced4da' }}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Botón de pago */}
          <div style={{ textAlign: 'right', marginTop: '20px', marginBottom: '40px' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '12px 30px', fontSize: '1.1rem', backgroundColor: '#39ff14', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Pagar ahora $ {total.toLocaleString()}
            </button>
        </div>
        </form>
      </section>
    </main>
  )
}

export default Carrito
