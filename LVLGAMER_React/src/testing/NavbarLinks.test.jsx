import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import Navbar from "../pages/Navbar";

afterEach(() => {
  cleanup()
})

describe("Navbar links", () => {
  it("tiene enlaces principales con href correctos", () => {
    render(<Navbar />)
    const links = screen.getAllByRole('link')
    const getByTextContent = (re) => links.find(a => re.test(a.textContent || ''))
    expect(getByTextContent(/Inicio/i)).toHaveAttribute('href', '/')
    expect(getByTextContent(/Productos/i)).toHaveAttribute('href', '/productos')
    expect(getByTextContent(/Nosotros/i)).toHaveAttribute('href', '/nosotros')
    expect(getByTextContent(/Blogs/i)).toHaveAttribute('href', '/blogs')
    expect(getByTextContent(/Contacto/i)).toHaveAttribute('href', '/contacto')
    expect(getByTextContent(/Carrito/i)).toHaveAttribute('href', '/carrito')
    expect(getByTextContent(/Login \/ Registro/i)).toHaveAttribute('href', '/login_register')
  }, 15000)

  it("muestra el logo con texto de marca", () => {
    render(<Navbar />)
    expect(screen.getByRole('img', { name: /Level-Up Gamer/i })).toBeInTheDocument()
    expect(screen.getByText(/Level-Up Gamer/i)).toBeInTheDocument()
  })
})
