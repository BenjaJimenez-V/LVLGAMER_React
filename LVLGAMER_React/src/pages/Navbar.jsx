import '../css/estilo.css'
function Navbar() {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <a className="navbar-brand d-flex align-items-center" href="/" id="logo">
                        <img src="/img/level-up-icono.jpg" alt="Level-Up Gamer" width="36" height="36" className="me-2 rounded" />
                        <span className="fw-semibold">Level-Up Gamer</span>
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="mainNavbar">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a href="/" className="nav-link">Inicio</a>
                            </li>
                            <li className="nav-item">
                                <a href="/productos" className="nav-link">Productos</a>
                            </li>
                            <li className="nav-item">
                                <a href="/nosotros" className="nav-link">Nosotros</a>
                            </li>
                            <li className="nav-item">
                                <a href="/blogs" className="nav-link">Blogs</a>
                            </li>
                            <li className="nav-item">
                                <a href="/contacto" className="nav-link">Contacto</a>
                            </li>
                            <li className="nav-item">
                                <a href="/carrito" className="nav-link">Carrito</a>
                            </li>
                        </ul>
                        <div className="d-flex">
                            <a href="/login_register" className="btn btn-primary">Login / Registro</a>
                        </div>
                    </div>
                </div>
            </nav>
        </header>

    )
}

export default Navbar;

