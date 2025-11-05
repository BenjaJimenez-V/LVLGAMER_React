import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import Footer from "../pages/Footer";

afterEach(cleanup)

describe("Footer", () => {
  it("muestra el texto de derechos reservados", () => {
    render(<Footer />)
    expect(screen.getByText(/Level-Up Gamer/i)).toBeInTheDocument()
    expect(screen.getByText(/Desafía tus límites/i)).toBeInTheDocument()
  })
})
