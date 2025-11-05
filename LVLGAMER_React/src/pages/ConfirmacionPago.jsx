import { useEffect, useState } from 'react'

function ConfirmacionPago() {
  const [datosPago, setDatosPago] = useState(null)

  useEffect(() => {
    const datos = JSON.parse(localStorage.getItem('datosPago') || 'null')
    if (datos && datos.exito) {
      setDatosPago(datos)
    } else {
      // Si no hay datos de pago o no fue exitoso, redirigir al carrito
      window.location.href = '/carrito'
    }
  }, [])

  if (!datosPago) {
    return (
      <main style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', padding: '100px 20px 40px' }}>
        <div className="container">
          <p className="text-center text-muted">Cargando...</p>
        </div>
      </main>
    )
  }

  return (
    <main style={{ backgroundColor: '#0a0a0a', minHeight: '100vh', padding: '100px 20px 40px' }}>
      <section className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header de confirmación */}
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ fontSize: '3rem', color: '#28a745' }}>✅</div>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#28a745' }}>
                  Se ha realizado la compra. nro {datosPago.numeroOrden}
                </h2>
              </div>
            </div>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>
              Código orden: {datosPago.codigoOrden}
            </div>
          </div>
        </div>

        {/* Información del cliente */}
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '1.2rem' }}>
            Completa la siguiente información
          </h3>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Nombre</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.cliente.nombre}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Apellidos</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.cliente.apellidos}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Correo</label>
              <input
                type="email"
                className="form-control"
                value={datosPago.cliente.correo}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
          </div>
        </div>

        {/* Dirección de entrega */}
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '25px', marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '20px', fontWeight: 'bold', fontSize: '1.2rem' }}>
            Dirección de entrega de los productos
          </h3>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Calle</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.direccion.calle}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Departamento (opcional)</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.direccion.departamento || ''}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Región</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.direccion.region}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Comuna</label>
              <input
                type="text"
                className="form-control"
                value={datosPago.direccion.comuna}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              />
            </div>
            <div className="col-md-12 mb-3">
              <label className="form-label">Indicaciones para la entrega (opcional)</label>
              <textarea
                className="form-control"
                rows="3"
                value={datosPago.direccion.indicaciones || ''}
                readOnly
                style={{ backgroundColor: '#e9ecef', border: '1px solid #ced4da' }}
              ></textarea>
            </div>
          </div>
        </div>

        {/* Tabla de productos */}
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', marginBottom: '30px', overflow: 'hidden' }}>
          <div style={{ borderBottom: '1px solid #ddd' }}>
            <h3 style={{ padding: '15px 20px', margin: 0, fontSize: '1.2rem', fontWeight: 'bold' }}>
              Detalle de compra
            </h3>
          </div>
          <div className="table-responsive" style={{ padding: '20px' }}>
            <table className="table" style={{ width: '100%', margin: 0 }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                  <th style={{ padding: '12px', fontWeight: 'bold' }}>Imagen</th>
                  <th style={{ padding: '12px', fontWeight: 'bold' }}>Nombre</th>
                  <th style={{ padding: '12px', fontWeight: 'bold' }}>Precio</th>
                  <th style={{ padding: '12px', fontWeight: 'bold' }}>Cantidad</th>
                  <th style={{ padding: '12px', fontWeight: 'bold' }}>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {datosPago.carrito.map((item) => {
                  const img = (item.imagen || '').startsWith('/') ? item.imagen : `/${item.imagen}`
                  const total = item.precio * item.cantidad
                  return (
                    <tr key={item.id}>
                      <td><img src={img} alt={item.nombre} style={{ width: '60px', height: '60px', objectFit: 'contain', backgroundColor: '#f0f0f0', padding: '5px', borderRadius: '4px' }}/></td>
                      <td>{item.nombre}</td>
                      <td>${item.precio?.toLocaleString?.() || item.precio} CLP</td>
                      <td>{item.cantidad}</td>
                      <td>${total.toLocaleString()} CLP</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderTop: '1px solid #ddd' }}>
            <div style={{ textAlign: 'right', fontSize: '1.3rem', fontWeight: 'bold', color: '#28a745' }}>
              Total pagado: $ {datosPago.total.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
          <button
            className="btn btn-danger"
            onClick={() => window.print()}
            style={{ padding: '12px 25px' }}
          >
            Imprimir boleta en PDF
          </button>
          <button
            className="btn btn-success"
            onClick={() => {
              alert('📧 La boleta será enviada a: ' + datosPago.cliente.correo)
            }}
            style={{ padding: '12px 25px' }}
          >
            Enviar boleta por email
          </button>
        </div>
      </section>
    </main>
  )
}

export default ConfirmacionPago

