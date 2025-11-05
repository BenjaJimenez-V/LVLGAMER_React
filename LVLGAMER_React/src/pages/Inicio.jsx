import "../css/estilo.css";
import { useEffect } from "react";

const Inicio = () => {
    useEffect(() => {
        function loadScript(src) {
            return new Promise((resolve, reject) => {
                if (document.querySelector(`script[src='${src}']`)) return resolve()
                const sc = document.createElement("script");
                sc.src = src;
                sc.async = true;
                sc.onload = () => resolve();
                sc.onerror = (e) => reject(e);
                document.body.appendChild(sc);
            })
        }
        function loadStyle(href){
            return new Promise((resolve,reject)=>{
                if (document.querySelector(`link[href='${href}']`)) return resolve()
                const l = document.createElement('link')
                l.rel = 'stylesheet'
                l.href = href
                l.onload = () => resolve()
                l.onerror = (e) => reject(e)
                document.head.appendChild(l)
            })
        }

        async function bootstrap() {
            try {
                // jQuery + migrate + slick
                await loadScript("https://code.jquery.com/jquery-1.11.0.min.js")
                await loadScript("https://code.jquery.com/jquery-migrate-1.2.1.min.js")
                // Cargar CSS de Slick ANTES del JS para que renderice correctamente
                await loadStyle("https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css")
                await loadStyle("https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css")
                await loadScript("https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js")

                // Legacy productos (render destacados)
                await loadScript("/js/producto.js")
                await loadScript("/js/carga_producto.js")

                // Inicializar slider
                if (window.$ && typeof window.$.fn?.slick === 'function') {
                    window.$('.single-item').slick({
                        dots: true,
                        arrows: true,
                        autoplay: true,
                        autoplaySpeed: 4000,
                    })
                }

                // Disparar DOMContentLoaded para inicializar renderProductosDestacados
                document.dispatchEvent(new Event('DOMContentLoaded'))

                // Llamar explícitamente tras la carga por si el evento llega antes
                if (typeof window.renderProductosDestacados === 'function') {
                    try { window.renderProductosDestacados() } catch(e) {}
                }
                // Reintento breve por condiciones de carrera
                setTimeout(() => {
                    const cont = document.getElementById('productos-destacados')
                    if (cont && cont.children.length === 0 && typeof window.renderProductosDestacados === 'function') {
                        try { window.renderProductosDestacados() } catch(e) {}
                    }
                }, 150)

                // Shim: redirigir botones/enlaces legacy de 'productos.html' a '/productos'
                try {
                    let fixed = 0
                    // inputs tipo botón que en legacy hacen window.location.href='productos.html'
                    document.querySelectorAll("input[type='button']").forEach(btn => {
                        const v = (btn.getAttribute('value') || '').toLowerCase()
                        const onclk = btn.getAttribute('onclick') || ''
                        if (v.includes('comprar') || onclk.includes('productos.html')) {
                            btn.onclick = () => { window.location.href = '/productos' }
                            fixed++
                        }
                    })
                    // anchors a productos.html
                    document.querySelectorAll("a[href$='productos.html']").forEach(a => {
                        a.setAttribute('href', '/productos')
                        fixed++
                    })
                    if (fixed) console.log(`[Inicio] Shim enlaces a /productos aplicado. Elementos corregidos: ${fixed}`)
                } catch (e) {
                    console.warn('[Inicio] Error aplicando shim de enlaces a /productos', e)
                }

                console.log('[Inicio] Scripts cargados y slider inicializado', {
                    jquery: typeof window.$,
                    slick: typeof window.$?.fn?.slick,
                    renderProductosDestacados: typeof window.renderProductosDestacados,
                })
            } catch (err) {
                console.error('[Inicio] Error cargando scripts', err)
            }
        }

        bootstrap()
    }, [])
    return (
        <main>
            {/* Aviso informativo con Bootstrap */}
            <div className="container mt-3">
                <div className="alert alert-info" role="alert">
                    Bienvenido a <strong>Level-Up Gamer</strong>. ¡Explora nuestras ofertas destacadas!
                </div>
            </div>

            {/* Slider principal: imágenes responsivas */}
            <div className="single-item">
                <div><img className="img-fluid w-100" src="/img/PCGAMERBANNER.jpg" alt="PC Gamer - Máximo Rendimiento"/></div>
                <div><img className="img-fluid w-100" src="/img/ACCESORIOSBANNER.jpg" alt="Accesorios Gamer - Mejora tu Setup"/></div>
                <div><img className="img-fluid w-100" src="/img/SILLASGAMERBANNER.jpg" alt="Sillas Gamer - Comodidad Extrema"/></div>
            </div>

            {/* Productos destacados con grid de Bootstrap conservando el id legado */}
            <section className="container my-4">
                <h2 className="h4 mb-3">🎮 Productos Destacados</h2>
                <div className="row g-3" id="productos-destacados">
                    {/* Los productos se renderizan dinámicamente con el script legacy */}
                </div>
            </section>
        </main>
    )
}

export default Inicio;

