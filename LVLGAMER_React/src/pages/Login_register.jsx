import { useEffect } from 'react'
import '../css/login.css'
function Login_register() {
  useEffect(() => {
    function loadScript(src) {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src='${src}']`)) return resolve()
        const s = document.createElement('script')
        s.async = true
        s.src = src
        s.onload = () => resolve()
        s.onerror = (e) => reject(e)
        document.body.appendChild(s)
      })
    }

    async function bootstrap() {
      try {
        await loadScript('/js/auth.js')
        document.dispatchEvent(new Event('DOMContentLoaded'))
        console.log('[Login] auth.js cargado', {
          login: typeof window.login,
          registerUser: typeof window.registerUser,
        })
      } catch (err) {
        console.error('[Login] Error cargando auth.js', err)
      }
    }

    bootstrap()
  }, [])

  return (
    <main className="login-main">
      <div className="contenedor">
        <input type="checkbox" id="cambiar-formulario" />

        <div className="formulario inicio-sesion">
          <header> Iniciar Sesión</header>
          <form onSubmit={(e) => e.preventDefault()}>
            <input id="login-email" type="email" placeholder="Correo electrónico" required />
            <input id="login-pass" type="password" placeholder="Contraseña" required />
            <a href="#">¿Olvidaste tu contraseña?</a>
            <input type="button" className="boton" value="Ingresar al Nivel" onClick={() => window.login && window.login()} />
          </form>
          <div className="texto-registro">
            <span>
              ¿Nuevo en Level-Up Gamer?
              <label htmlFor="cambiar-formulario">Crea tu Cuenta</label>
            </span>
          </div>
        </div>

        <div className="formulario registro">
          <header> Crear Cuenta</header>
          <form onSubmit={(e) => e.preventDefault()}>
            <input id="reg-email" type="email" placeholder="Correo electrónico" required />
            <input id="reg-pass" type="password" placeholder="Crear contraseña (4-10)" minLength={4} maxLength={10} required />
            <input id="reg-pass2" type="password" placeholder="Confirmar contraseña" minLength={4} maxLength={10} required />
            <input type="button" className="boton" value="Subir de Nivel" onClick={() => window.registerUser && window.registerUser()} />
          </form>
          <div className="texto-registro">
            <span>
              ¿Ya tienes una cuenta?
              <label htmlFor="cambiar-formulario">Inicia Sesión</label>
            </span>
          </div>
        </div>

        <div className="formulario" style={{ marginTop: '12px' }}>
          <header> Claves de ejemplo</header>
          <div style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.6 }}>
            <p>
              <strong>Admin</strong>: admin@duoc.cl (o admin@duoc,cl) / <strong>admin</strong>
            </p>
            <p>
              <strong>Usuario</strong>: prueba@gmail.com / <strong>prueba 123</strong>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Login_register