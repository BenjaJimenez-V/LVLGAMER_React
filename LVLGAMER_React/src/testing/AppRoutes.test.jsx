import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect, vi, beforeEach } from "vitest";
import App from "../App";

// Helper para navegar antes de renderizar BrowserRouter
function setPath(path) {
  window.history.pushState({}, "Test", path)
}

afterEach(() => {
  cleanup()
  // limpiar localStorage entre tests
  localStorage.clear()
})

describe("App routing & layout", () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("muestra Navbar en rutas públicas (/) ", () => {
    setPath('/')
    render(<App />)
    expect(screen.getByRole('img', { name: /Level-Up Gamer/i })).toBeInTheDocument()
  })

  it("oculta Navbar en rutas de /admin", () => {
    localStorage.setItem('session_user', JSON.stringify({ email: 'admin@duoc.cl', role: 'admin' }))
    setPath('/admin')
    render(<App />)
    // No debe estar el navbar público (bootstrap)
    expect(document.querySelector('nav.navbar')).toBeNull()
    // Sí debe estar la sidebar admin
    expect(document.querySelector('nav.sidebar')).not.toBeNull()
  })

  it("redirige a /login_register cuando entras a /admin sin sesión admin", async () => {
    setPath('/admin')
    render(<App />)
    // La página de login contiene el header "Iniciar Sesión"
    expect(await screen.findByText(/Iniciar Sesión/i)).toBeInTheDocument()
  })

  it("renderiza la página de Inicio en /", () => {
    setPath('/')
    render(<App />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getAllByText(/Level-Up Gamer/i).length).toBeGreaterThan(0)
  })
})
