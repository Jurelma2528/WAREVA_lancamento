export default function Contactos() {
  return (
    <>
    {/* Contactos */}
<section id="contactos" className="contact-section">

  <span className="contact-tag">
    ESTAMOS CONECTADOS
  </span>

  <h2>
    Fala connosco.
    <span> Estamos nas redes!</span>
  </h2>

  <p>
    Acompanha a WAREVA Digital nas redes sociais
    e fica por dentro das nossas novidades,
    projetos e soluções tecnológicas.
  </p>

  <div className="social-container">

    <a
      href="https://wa.me/938851106"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card"
    >
      <span>WhatsApp</span>
      <small>Fala connosco</small>
    </a>

    <a
      href="https://www.instagram.com/SEU_PERFIL"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card"
    >
      <span>Instagram</span>
      <small>Acompanha as novidades</small>
    </a>

    <a
      href="https://www.tiktok.com/@wareva.digital?_r=1&_t=ZS-9BvbuaeCvGn"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card"
    >
      <span>TikTok</span>
      <small>Descobre os nossos conteúdos</small>
    </a>

    <a
      href="https://www.facebook.com/SEU_PERFIL"
      target="_blank"
      rel="noopener noreferrer"
      className="social-card"
    >
      <span>Facebook</span>
      <small>Segue a nossa página</small>
    </a>

    {/* Site oficial - adicionar futuramente */}

  </div>

</section>
    </>
  );
}