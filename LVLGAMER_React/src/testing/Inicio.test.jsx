import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import App from "../App";

function setPath(path) { window.history.pushState({}, "Test", path) }

afterEach(() => { cleanup() })

describe("Inicio", () => {
  it("muestra aviso informativo y sección de productos destacados", () => {
    setPath('/')
    render(<App />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByText(/Productos Destacados/i)).toBeInTheDocument()
  })
})
