import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup(); localStorage.clear() })

describe("App admin access", () => {
  it("permite acceder a /admin con rol admin y muestra menú admin", async () => {
    localStorage.setItem('session_user', JSON.stringify({ email: 'admin@duoc.cl', role: 'admin' }))
    setPath('/admin')
    render(<App />)
    expect(await screen.findByRole('img', { name: /Level-Up Gamer/i })).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: /Cerrar sesión/i })).toBeInTheDocument()
  })
})
