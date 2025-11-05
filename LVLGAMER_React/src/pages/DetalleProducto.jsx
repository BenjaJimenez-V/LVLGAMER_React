import '../css/detalle.css'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function DetalleProducto() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    try {
      const productos = JSON.parse(localStorage.getItem('productos') || '[]')
      const producto = productos.find(p => String(p.id) === String(id))
      setProduct(producto)
    } catch (e) {
      console.error('Error cargando producto', e)
    }
  }, [id])

  const handleAgregarCarrito = () => {
    if (window.agregarAlCarrito && product) {
      window.agregarAlCarrito(product.id)
    } else {
      alert('Por favor espera a que la página cargue completamente.')
    }
  }

  if (!product) {
    return (
      <main className="container py-4">
        <p className="text-muted">Cargando producto...</p>
      </main>
    )
  }

  return (
    <main className="container py-4">
      <div className="row g-4">
        <div className="col-md-6">
          <img src={`/${product.imagen}`.replace('//','/')} alt={product.nombre} className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h2>{product.nombre}</h2>
          <p className="text-muted">{product.categoria}</p>
          <p>{product.descripcion}</p>
          <h4 className="mb-3">${product.precio?.toLocaleString()} CLP</h4>
          <button className="btn btn-success" onClick={handleAgregarCarrito}>Agregar al carrito</button>
        </div>
      </div>
    </main>
  )
}

export default DetalleProducto
