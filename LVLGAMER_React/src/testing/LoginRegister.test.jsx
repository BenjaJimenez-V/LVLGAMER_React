import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import Login_register from "../pages/Login_register";

afterEach(() => {
  cleanup()
})

describe("Login/Register", () => {
  it("renderiza formulario de inicio de sesión con botón de ingresar", () => {
    render(<Login_register />)
    expect(screen.getByText(/Iniciar Sesión/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Ingresar al Nivel/i })).toBeInTheDocument()
  })

  it("renderiza formulario de registro con botón de subir de nivel", () => {
    render(<Login_register />)
    expect(screen.getByText(/Crear Cuenta/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Subir de Nivel/i })).toBeInTheDocument()
  })
})
