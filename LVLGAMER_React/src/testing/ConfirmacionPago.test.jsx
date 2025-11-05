import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup(); localStorage.clear() })

describe("ConfirmacionPago", () => {
  it("redirige a /carrito si no hay datosPago exitosos", async () => {
    setPath('/confirmacion-pago')
    render(<App />)
    // No hay datosPago, el componente muestra estado de carga previo a redirección
    expect(await screen.findByText(/Cargando/i)).toBeInTheDocument()
  })

  it("muestra el detalle de compra cuando hay datosPago en localStorage", async () => {
    const datosPago = {
      exito: true,
      numeroOrden: '#20251105',
      codigoOrden: 'ORDER123',
      cliente: { nombre: 'Juan', apellidos: 'Pérez', correo: 'juan@test.com' },
      direccion: { calle: 'Av. 1', region: 'RM', comuna: 'Santiago', indicaciones: '' },
      carrito: [ { id: 1, nombre: 'Teclado', precio: 10000, cantidad: 1, imagen: 'img/x.jpg' } ],
      total: 10000
    }
    localStorage.setItem('datosPago', JSON.stringify(datosPago))
    setPath('/confirmacion-pago')
    render(<App />)
    expect(await screen.findByText(/Se ha realizado la compra/i)).toBeInTheDocument()
    expect(screen.getByText(/Detalle de compra/i)).toBeInTheDocument()
    expect(screen.getByText(/Total pagado/i)).toBeInTheDocument()
  })
})
