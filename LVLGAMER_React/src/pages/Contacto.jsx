import '../css/contacto.css'

function Contacto() {
    return (
        <main>
        <section className="hero-contacto">
            <div className="hero-contacto-content">
                <h1>📞 Contáctanos</h1>
                <p>Estamos aquí para ayudarte. ¡Hablemos!</p>
            </div>
        </section>

        <div className="contacto-container">
            <section className="info-contacto">
                <h2>💬 Nuestros Canales</h2>
                
                <div className="canales-contacto">
                    <div className="canal">
                        <div className="icono-canal">📧</div>
                        <h3>Email</h3>
                        <p>info@levelupgamer.cl</p>
                        <p>ventas@levelupgamer.cl</p>
                        <small>Respuesta en 24 horas</small>
                    </div>
                    
                    <div className="canal">
                        <div className="icono-canal">📱</div>
                        <h3>WhatsApp</h3>
                        <p>+56 9 1234 5678</p>
                        <small>Lunes a Viernes 9:00 - 18:00</small>
                    </div>
                    
                    <div className="canal">
                        <div className="icono-canal">💬</div>
                        <h3>Chat Online</h3>
                        <p>Disponible en horario comercial</p>
                        <small>Haz clic en el botón de chat</small>
                    </div>
                    
                    <div className="canal">
                        <div className="icono-canal">🌐</div>
                        <h3>Redes Sociales</h3>
                        <p>@LevelUpGamerCL</p>
                        <small>Síguenos para novedades</small>
                    </div>
                </div>

                
                <div className="horario-atencion">
                    <h3>🕒 Horario de Atención</h3>
                    <ul>
                        <li><strong>Lunes a Viernes:</strong> 9:00 - 18:00 hrs</li>
                        <li><strong>Sábados:</strong> 10:00 - 14:00 hrs</li>
                        <li><strong>Domingos:</strong> Cerrado</li>
                    </ul>
                </div>

                
                <div className="faq-rapida">
                    <h3>❓ Preguntas Frecuentes</h3>
                    <div className="preguntas">
                        <details>
                            <summary>¿Realizan envíos a regiones?</summary>
                            <p>Sí, realizamos envíos a todo Chile con diferentes opciones de transporte.</p>
                        </details>
                        <details>
                            <summary>¿Tienen garantía en los productos?</summary>
                            <p>Todos nuestros productos tienen garantía del fabricante y soporte técnico.</p>
                        </details>
                        <details>
                            <summary>¿Aceptan devoluciones?</summary>
                            <p>Sí, dentro de los 10 días posteriores a la compra, según términos y condiciones.</p>
                        </details>
                    </div>
                </div>
            </section>

            
            <section className="formulario-contacto">
                <h2>📝 Envíanos un Mensaje</h2>
                <form id="formContacto" className="form-contacto">
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre Completo *</label>
                        <input type="text" id="nombre" name="nombre" required maxLength={100}/>
                        <span className="error-msg" id="errorNombre"></span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Correo Electrónico *</label>
                        <input type="email" id="email" name="email" required maxLength={100}/>
                        <span className="error-msg" id="errorEmail"></span>
                    </div>

                    <div className="form-group">
                        <label htmlFor="telefono">Teléfono (Opcional)</label>
                        <input type="tel" id="telefono" name="telefono" maxLength={20}/>
                    </div>

                    <div className="form-group">
                        <label htmlFor="asunto">Asunto *</label>
                        <select id="asunto" name="asunto" required>
                            <option value="">Selecciona un asunto</option>
                            <option value="consulta">Consulta general</option>
                            <option value="soporte">Soporte técnico</option>
                            <option value="ventas">Consulta de ventas</option>
                            <option value="devolucion">Devolución o garantía</option>
                            <option value="sugerencia">Sugerencia o feedback</option>
                            <option value="otros">Otros</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="mensaje">Mensaje *</label>
                        <textarea id="mensaje" name="mensaje" rows="6" required maxLength={500} 
                                  placeholder="Describe tu consulta en detalle..."></textarea>
                        <div className="contador-caracteres">
                            <span id="contador">0</span>/500 caracteres
                        </div>
                        <span className="error-msg" id="errorMensaje"></span>
                    </div>

                    <div className="form-group">
                        <label className="checkbox">
                            <input type="checkbox" id="newsletter" name="newsletter"/>
                            <span>Deseo recibir novedades y ofertas especiales</span>
                        </label>
                    </div>

                    <button type="submit" className="btn-enviar">🚀 Enviar Mensaje</button>
                </form>
            </section>
        </div>

       
        <section className="seccion-mapa">
          <h2>📍 Donde Estamos</h2>
          <div className="mapa-placeholder">
            <div className="mapa-info">
              <h3>Level-Up Gamer Chile</h3>
              <p>📌 Av. Principal 1234, Santiago</p>
              <p>🏢 Edificio Tech, Oficina 501</p>
              <p>📞 +56 2 2345 6789</p>
            </div>
            <div className="mapa-imagen">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d349.9304961806087!2d-70.6527756092834!3d-33.446214240747935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c509fd6cc52f%3A0x8f51743b3bd8bc4!2sPadre%20Alonso%20de%20Ovalle%2C%20Santiago%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses!2scl!4v1758763273755!5m2!1ses!2scl" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
          </div>
        </section>
    </main>
    )
}

export default Contacto
