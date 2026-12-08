import { HeartPulse, ArrowUpRight } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer" id="contacto">

      <div className="container">

        <div className="footer-content">

          <div className="footer-brand">

            <a href="#inicio" className="brand">
              <div className="brand-icon">
                <HeartPulse size={25} />
              </div>

              <div className="brand-text">
                <h2>VITALIS</h2>
                <span>Salud integral</span>
              </div>
            </a>

            <p>
              Un espacio dedicado al cuidado de tu salud física
              y emocional.
            </p>

          </div>

          <div className="footer-column">

            <h3>Explora</h3>

            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>

          </div>

          <div className="footer-column">

            <h3>Especialidades</h3>

            <a href="#servicios">
              Nutrición
              <ArrowUpRight size={15} />
            </a>

            <a href="#servicios">
              Psicología
              <ArrowUpRight size={15} />
            </a>

          </div>

          <div className="footer-column">

            <h3>Acceso</h3>

            <a href="/login">Iniciar sesión</a>
            <a href="/registro">Crear cuenta</a>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} VITALIS.
            Todos los derechos reservados.
          </p>

          <p>
            Tu bienestar comienza contigo.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;