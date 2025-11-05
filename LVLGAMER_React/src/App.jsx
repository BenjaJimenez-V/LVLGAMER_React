import './App.css'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'
import Inicio from './pages/Inicio'
import { Route,Routes,BrowserRouter as Router, Outlet, useLocation, Navigate } from 'react-router-dom'
import Contacto from './pages/Contacto'
import Productos from './pages/Productos'
import Carrito from './pages/Carrito'
import Nosotros from './pages/Nosotros'
import Blogs from './pages/Blogs'
import DetalleProducto from './pages/DetalleProducto'
import BlogDetalle from './pages/BlogDetalle'
import Admin_navbar from './pages/Admin_navbar'
import Admin_index from './pages/Admin_index'
import Admin_Productos from './pages/Admin_Productos'
import Admin_usuarios from './pages/Admin_usuarios'
import Login_register from './pages/Login_register'
import ConfirmacionPago from './pages/ConfirmacionPago'
import ErrorPago from './pages/ErrorPago'

function AdminLayout() {
  return (
    <>
      <Admin_navbar />
      <Outlet />
    </>
  )
}

function RequireAdmin({ children }) {
  // Guardia simple que lee la sesión desde localStorage como se define en public/js/auth.js
  let session = null
  try {
    session = JSON.parse(localStorage.getItem('session_user'))
  } catch (_) {}

  const isAdmin = session && session.role === 'admin'
  if (!isAdmin) {
    return <Navigate to="/login_register" replace />
  }
  return children
}

function AppShell() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<DetalleProducto />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/confirmacion-pago" element={<ConfirmacionPago />} />
        <Route path="/error-pago" element={<ErrorPago />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/blogs" element={<Blogs/>} />
        <Route path="/login_register" element={<Login_register/>} />
        <Route path="/blog-detalle" element={<BlogDetalle/>} />
        <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
          <Route index element={<Admin_index />} />
          <Route path="productos" element={<Admin_Productos />} />
          <Route path="usuarios" element={<Admin_usuarios />} />
        </Route>
      </Routes>
      {!isAdmin && <Footer />}
    </>
  )
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  )
}

export default App
