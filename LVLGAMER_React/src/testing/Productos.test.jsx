import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup(); localStorage.clear() })

describe("Productos", () => {
  it("muestra título del catálogo", async () => {
    setPath('/productos')
    render(<App />)
    expect(await screen.findByText(/Catálogo de Productos/i)).toBeInTheDocument()
  })

  it("renderiza botones de filtro", async () => {
    setPath('/productos')
    render(<App />)
    expect(await screen.findByRole('button', { name: /Todos los Productos/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Consolas/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /PC Gaming/i })).toBeInTheDocument()
  })

  it("muestra sección Resumen del Carrito", async () => {
    setPath('/productos')
    render(<App />)
    expect(await screen.findByText(/Resumen del Carrito/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Ver Carrito/i })).toBeInTheDocument()
  })
})
