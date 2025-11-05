import { Link, useNavigate } from 'react-router-dom'
import '../css/admin.css'

function Admin_navbar() {
  const navigate = useNavigate()

  function useLogout() {
    // simple util hook inside component scope to use navigate without importing globally
    // we import useNavigate at top by adjusting import line below
    return () => {
      try {
        localStorage.removeItem('session_user')
      } catch (_) {}
      alert('se ha cerrado su sesion')
      navigate('/')
    }
  }

  const logout = useLogout()
  return (
    <header>
      <nav className="sidebar">
        <h2>
          <img src="/img/level-up-icono.jpg" alt="Level-Up Gamer" width="150" />
        </h2>
        <ul>
          <li><Link to="/admin">🏠 Inicio</Link></li>
          <li><Link to="/admin/productos">🎮 Productos</Link></li>
          <li><Link to="/admin/usuarios">👥 Usuarios</Link></li>
        </ul>
        <hr />
        <ul>
          <li><Link to="/">🌐 Sitio Web</Link></li>
          <li>
            <button type="button" className="btn btn-outline-danger w-100 mt-2" onClick={logout}>
              🔒 Cerrar sesión
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Admin_navbar