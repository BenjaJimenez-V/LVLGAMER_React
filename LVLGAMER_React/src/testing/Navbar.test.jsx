import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, afterEach, expect } from "vitest";
import Navbar from "../pages/Navbar";

afterEach(cleanup);

describe("Navbar", () => {
  it("renderiza el logo y el botón de Login / Registro", () => {
    render(<Navbar />);
    expect(screen.getByRole('img', { name: /Level-Up Gamer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Level-Up Gamer/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Login \/ Registro/i })).toBeInTheDocument();
  });
});
