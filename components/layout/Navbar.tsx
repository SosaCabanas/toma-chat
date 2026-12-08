import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-content">

        <Link to="/" className="brand" onClick={closeMenu}>
          <div className="brand-icon">
            <HeartPulse size={25} />
          </div>

          <div className="brand-text">
            <h2>VITALIS</h2>
            <span>Salud integral</span>
          </div>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#inicio" onClick={closeMenu}>
            Inicio
          </a>

          <a href="#servicios" onClick={closeMenu}>
            Servicios
          </a>

          <a href="#nosotros" onClick={closeMenu}>
            Nosotros
          </a>

          <a href="#contacto" onClick={closeMenu}>
            Contacto
          </a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-link">
            Iniciar sesión
          </Link>

          <Link to="/registro" className="register-button">
            Registrarme
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;