import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup(); localStorage.clear() })

describe("DetalleProducto", () => {
  it("muestra datos del producto cuando existe en localStorage", async () => {
    const productos = [
      { id: 1, nombre: 'Teclado Gamer', categoria: 'Perifericos', descripcion: 'RGB', precio: 19990, imagen: 'img/t.jpg' }
    ]
    localStorage.setItem('productos', JSON.stringify(productos))
    setPath('/producto/1')
    render(<App />)
    expect(await screen.findByText(/Teclado Gamer/i)).toBeInTheDocument()
    expect(screen.getByText(/Perifericos/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Agregar al carrito/i })).toBeInTheDocument()
  })

  it("muestra 'Cargando producto...' cuando no se encuentra", () => {
    setPath('/producto/999')
    render(<App />)
    expect(screen.getByText(/Cargando producto/i)).toBeInTheDocument()
  })
})
