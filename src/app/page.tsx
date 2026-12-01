import Formulario from "@/src/components/Formulario";
import Contactos from "@/src/components/Contactos";

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <header className="navbar">
        <a href="#inicio" className="logo">
          <img src="/logotipo.png" alt="WAREVA Digital" /><span>.</span>
        </a>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre nós</a>
          <a href="#servicos">Serviços</a>
          <a href="#evento">Evento</a>
          <a href="#contactos">Contactos</a>
        </nav>

        <a href="#inscricao" className="nav-button">
          Participar
        </a>
      </header>

      {/*  Secção Hero */}
      <section className="hero" id="inicio">
        <div className="hero-content">
          <span className="hero-tag">
            LANÇAMENTO OFICIAL
          </span>

          <h1>
            O futuro digital
            <br />
            começa <span>aqui.</span>
          </h1>

          <p>
            Conheça a WAREVA Digital.
            Uma nova visão tecnológica para
            conectar pessoas, transformar negócios
            e criar soluções digitais.
          </p>

          <div className="hero-buttons">
            <a href="#inscricao" className="primary-button">
              Participar do lançamento
            </a>

            <a href="#sobre" className="secondary-button">
              Conhecer a WAREVA
            </a>
          </div>

          <div className="event-info">
            <span>Evento online</span>
            <span>Data: 17/12/2026</span>
          </div>
        </div>

        <div className="hero-image">
               < img src="/logo&slogan.png" alt="Tecnologia e inovação" />

        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="section">
        <h2>Sobre a WAREVA Digital</h2>
        <p>
          Somos uma empresa dedicada ao desenvolvimento
          de soluções tecnológicas, à inovação e à
          transformação digital.
        </p>

        <a href="http://938851106" target="_blank"><h2>Entar em  contacto no whatsApp</h2></a>
      </section>

      {/* Serviços */}
      <section id="servicos" className="section">
        <h2>O que fazemos</h2>
        <p>
          Desenvolvemos websites, aplicações e sistemas
          digitais para responder às necessidades de
          empresas e empreendedores.
        </p>
      </section>

      {/* Evento */}
      <section id="evento" className="section">
        <h2>O nosso lançamento</h2>
        <p>
          Junta-te a nós na apresentação oficial da
          WAREVA Digital.
        </p>
        <p>Data: 17/12/2026</p>
        <p>Local: Online</p>
      </section>


      {/* Inscrição */}
      <section id="inscricao" className="section">
        
        <Formulario />
      </section>

            {/* Contactos */}
      <section id="contactos" className="section">
        <h2>Entre em contacto</h2>
        <Contactos />
      </section>


      {/* Footer */}
      <footer className="footer">
        <p>© 2026 WAREVA Digital. Todos os direitos reservados.</p>
        <p>Tecnologia que conecta. Inovação que transforma.</p>
      </footer>
    </main>
  );
}
