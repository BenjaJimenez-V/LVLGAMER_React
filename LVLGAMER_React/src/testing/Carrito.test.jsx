import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup(); localStorage.clear() })

describe("Carrito", () => {
  it("muestra mensaje de carrito vacío", async () => {
    localStorage.setItem('carrito', '[]')
    setPath('/carrito')
    render(<App />)
    expect(await screen.findByText(/Tu carrito está vacío/i)).toBeInTheDocument()
  })

  it("muestra el bloque de total a pagar", async () => {
    const carrito = [
      { id: 1, nombre: 'Mouse', precio: 10000, cantidad: 2, imagen: 'img/m.jpg' },
      { id: 2, nombre: 'Pad', precio: 5000, cantidad: 1, imagen: 'img/p.jpg' },
    ]
    localStorage.setItem('carrito', JSON.stringify(carrito))
    setPath('/carrito')
    render(<App />)
    // Verificamos la presencia del texto principal del total
    expect(await screen.findByText(/Total a pagar:/i)).toBeInTheDocument()
  })
})
