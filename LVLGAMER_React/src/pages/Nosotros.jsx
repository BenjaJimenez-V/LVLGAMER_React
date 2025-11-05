import '../css/estilo.css'
function Nosotros() {
  return (
    <main>

    <section className="single-item">
        <div><img src="/img/autismannouncementcover.png" alt="Nuestro Equipo Level-Up Gamer"/></div>
    </section>


    <section className="seccion-postulacion">
        <h2>🎯 Nuestra Misión</h2>
        <p>
            En <strong>Level-Up Gamer</strong> nos dedicamos a proporcionar productos de alta calidad 
            para gamers en todo Chile, ofreciendo una experiencia de compra única y personalizada. 
            Nuestro enfoque está en la satisfacción del cliente y el crecimiento de la comunidad gamer.
        </p>
    </section>

    <section className="seccion-postulacion">
        <h2>🚀 Nuestra Visión</h2>
        <p>
            Ser la tienda online líder en productos para gamers en Chile, reconocida por su innovación, 
            servicio al cliente excepcional, y un programa de fidelización basado en gamificación 
            que recompense a nuestros clientes más fieles.
        </p>
    </section>


    <section className="seccion-postulacion">
        <h2>👥 Nuestro Equipo</h2>
        <div className="equipo-grid">
            <div className="ficha-equipo">
                <img src="/img/AndresIRL.jpg" alt="Fundador 1"/>
                <h3>Andres Salinas</h3>
                <p>CEO & Fundador</p>
                <p>Apasionado gamer con más de 10 dias de experiencia en el rubro</p>
            </div>
            <div className="ficha-equipo">
                <img src="/img/YO.jpg" alt="Fundador 2"/>
                <h3>Benjamín Jiménez</h3>
                <p>CTO & Co-Fundador</p>
                <p>Especialista en tecnología y experiencia de usuario</p>
            </div>
        </div>
    </section>

    <section className="seccion-postulacion">
        <h2>⭐ Nuestros Valores</h2>
        <div className="valores">
            <div className="valor-item">
                <h3>🎮 Pasión por el Gaming</h3>
                <p>Vivimos y respiramos gaming, entendemos lo que necesitas</p>
            </div>
            <div className="valor-item">
                <h3>⚡ Innovación Constante</h3>
                <p>Siempre a la vanguardia de las últimas tendencias y tecnologías</p>
            </div>
            <div className="valor-item">
                <h3>🤝 Comunidad First</h3>
                <p>Nuestra comunidad es el corazón de todo lo que hacemos</p>
            </div>
        </div>
    </section>
</main>
  )
}

export default Nosotros

