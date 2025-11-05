import '../css/blogs.css'
import '../css/estilo.css'
function Blogs() {
  return (
    <main>
      <section className="hero-blog">
        <div className="hero-content">
          <h1>🎮 Blog Level-Up Gamer</h1>
          <p>Las últimas noticias, reviews y tips del mundo gaming</p>
        </div>
      </section>

      <section className="blog-container">
        <article className="blog-post destacado">
          <div className="post-image">
            <img src="img/CLICKBAIT.jpg" alt="El Futuro del Gaming" />
          </div>
          <div className="post-content">
            <span className="post-categoria">Tendencia</span>
            <h2>El Futuro del Gaming: ¿Qué nos espera en 2025?</h2>
            <p className="post-meta">Publicado el 15 de Marzo, 2025 • 5 min lectura</p>
            <p className="post-resumen">
              La inteligencia artificial, realidad virtual y cloud gaming están revolucionando
              la industria. Descubre las tendencias que marcarán el rumbo del gaming este año
              y cómo Level-Up Gamer se prepara para estos cambios.
            </p>
            <a href="/blog-detalle?id=1" className="btn-leer-mas">Leer Artículo Completo →</a>
          </div>
        </article>

        <div className="blog-grid">
          <article className="blog-post">
            <div className="post-image">
              <img src="img/CLICKBAIT2.jpg" alt="Setup Gamer Perfecto" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Guías</span>
              <h3>Cómo armar el setup gamer perfecto en 2025</h3>
              <p className="post-meta">12 de Marzo, 2025 • 3 min lectura</p>
              <p>Te guiamos paso a paso para crear el espacio gaming definitivo.</p>
              <a href="/blog-detalle?id=2" className="btn-leer-mas">Leer más</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="post-image">
              <img src="img/XD.jpg" alt="Review PlayStation 5" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Reviews</span>
              <h3>Review PlayStation 5: 6 meses de uso intensivo</h3>
              <p className="post-meta">8 de Marzo, 2025 • 4 min lectura</p>
              <p>Nuestra experiencia real después de medio año con la consola.</p>
              <a href="/blog-detalle?id=3" className="btn-leer-mas">Leer más</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="post-image">
              <img src="img/lol.jpg" alt="Esports Chile" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Esports</span>
              <h3>El crecimiento de los esports en Chile: Oportunidades 2025</h3>
              <p className="post-meta">3 de Marzo, 2025 • 6 min lectura</p>
              <p>Análisis del panorama competitivo nacional y proyecciones.</p>
              <a href="/blog-detalle?id=4" className="btn-leer-mas">Leer más</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="post-image">
              <img src="img/muyfacil.jpg" alt="Mantenimiento PC Gamer" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Tips</span>
              <h3>5 consejos esenciales para mantener tu PC gamer</h3>
              <p className="post-meta">28 de Febrero, 2025 • 2 min lectura</p>
              <p>Mantén tu equipo en óptimas condiciones con estos simples pasos.</p>
              <a href="/blog-detalle?id=5" className="btn-leer-mas">Leer más</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="post-image">
              <img src="img/indie.jpg" alt="Juegos Indie" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Descubrimientos</span>
              <h3>Los mejores juegos indie que no te puedes perder</h3>
              <p className="post-meta">22 de Febrero, 2025 • 3 min lectura</p>
              <p>Descubre joyas ocultas del desarrollo independiente.</p>
              <a href="/blog-detalle?id=6" className="btn-leer-mas">Leer más</a>
            </div>
          </article>

          <article className="blog-post">
            <div className="post-image">
              <img src="img/noXD.jpg" alt="Realidad Virtual" />
            </div>
            <div className="post-content">
              <span className="post-categoria">Tecnología</span>
              <h3>Realidad Virtual: ¿Vale la pena invertir en 2025?</h3>
              <p className="post-meta">18 de Febrero, 2025 • 5 min lectura</p>
              <p>Análisis del estado actual de la VR y su futuro próximo.</p>
              <a href="/blog-detalle?id=7" className="btn-leer-mas">Leer más</a>
            </div>
          </article>
        </div>
      </section>

      <section className="newsletter-blog">
        <div className="newsletter-content">
          <h2>📬 No te pierdas nada</h2>
          <p>Suscríbete y recibe los nuevos artículos directamente en tu correo</p>
          <form className="form-newsletter">
            <input type="email" placeholder="tu.email@ejemplo.com" required />
            <button type="submit">Suscribirme</button>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Blogs
