import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Brain,
  Apple,
  ShieldCheck,
  CalendarDays,
  Activity,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

function Home() {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}

        <section className="hero" id="inicio">

          <div className="container hero-grid">

            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                Cuidado integral de la salud
              </div>

              <h1>
                Tu salud,
                <br />
                <span>en un solo lugar.</span>
              </h1>

              <p className="hero-description">
                Encuentra el equilibrio entre tu bienestar físico
                y emocional con atención profesional y un
                seguimiento pensado para ti.
              </p>

              <div className="hero-actions">

                <a href="/registro" className="primary-button">
                  Comenzar ahora
                  <ArrowRight size={19} />
                </a>

                <a href="#servicios" className="secondary-button">
                  Conocer servicios
                </a>

              </div>

              <div className="hero-trust">

                <div className="trust-icon">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <strong>Tu bienestar es nuestra prioridad</strong>
                  <span>Atención y seguimiento integral</span>
                </div>

              </div>

            </div>

            <div className="hero-visual">

              <div className="hero-image-frame">

                <div className="hero-image-placeholder">

                  <div className="hero-image-decoration decoration-one"></div>
                  <div className="hero-image-decoration decoration-two"></div>

                  <div className="hero-main-icon">
                    <HeartPulse size={90} strokeWidth={1.2} />
                  </div>

                  <div className="hero-image-label">
                    <span>VITALIS</span>
                    <p>Salud integral</p>
                  </div>

                </div>

              </div>

              <div className="floating-card floating-card-top">

                <div className="floating-icon green-icon">
                  <Activity size={21} />
                </div>

                <div>
                  <strong>Bienestar integral</strong>
                  <span>Cuida de ti</span>
                </div>

              </div>

              <div className="floating-card floating-card-bottom">

                <div className="floating-icon gold-icon">
                  <CalendarDays size={21} />
                </div>

                <div>
                  <strong>Agenda tu consulta</strong>
                  <span>Da el primer paso</span>
                </div>

              </div>

              <div className="hero-circle"></div>

            </div>

          </div>

        </section>

        {/* BENEFICIOS */}

        <section className="benefits-section">

          <div className="container benefits-grid">

            <div className="benefit-item">

              <div className="benefit-icon">
                <HeartPulse size={22} />
              </div>

              <div>
                <h3>Salud integral</h3>
                <p>Atención física y emocional</p>
              </div>

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                <ShieldCheck size={22} />
              </div>

              <div>
                <h3>Atención profesional</h3>
                <p>Acompañamiento especializado</p>
              </div>

            </div>

            <div className="benefit-item">

              <div className="benefit-icon">
                <CalendarDays size={22} />
              </div>

              <div>
                <h3>Fácil seguimiento</h3>
                <p>Organiza tus consultas</p>
              </div>

            </div>

          </div>

        </section>

        {/* SERVICIOS */}

        <section className="services-section" id="servicios">

          <div className="container">

            <div className="section-heading">

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                Nuestros servicios
              </div>

              <h2>
                Cuida cada parte
                <br />
                <span>de tu bienestar.</span>
              </h2>

              <p>
                Te acompañamos en diferentes áreas de tu salud
                para ayudarte a construir hábitos y mantener
                un equilibrio integral.
              </p>

            </div>

            <div className="services-grid">

              {/* NUTRICIÓN */}

              <article className="service-card nutrition-card">

                <div className="service-card-top">

                  <div className="service-icon nutrition-icon">
                    <Apple size={31} strokeWidth={1.5} />
                  </div>

                  <span className="service-number">01</span>

                </div>

                <h3>Nutrición</h3>

                <p>
                  Aprende a cuidar tu alimentación y desarrolla
                  hábitos saludables con orientación nutricional
                  profesional.
                </p>

                <div className="service-features">

                  <span>
                    <CheckCircle2 size={17} />
                    Orientación nutricional
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Hábitos saludables
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Seguimiento personalizado
                  </span>

                </div>

                <a href="/registro" className="service-link">
                  Conocer más
                  <ArrowUpRight size={19} />
                </a>

              </article>

              {/* PSICOLOGÍA */}

              <article className="service-card psychology-card">

                <div className="service-card-top">

                  <div className="service-icon psychology-icon">
                    <Brain size={31} strokeWidth={1.5} />
                  </div>

                  <span className="service-number">02</span>

                </div>

                <h3>Psicología</h3>

                <p>
                  Encuentra un espacio de acompañamiento
                  emocional para fortalecer tu bienestar
                  y desarrollo personal.
                </p>

                <div className="service-features">

                  <span>
                    <CheckCircle2 size={17} />
                    Bienestar emocional
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Desarrollo personal
                  </span>

                  <span>
                    <CheckCircle2 size={17} />
                    Acompañamiento profesional
                  </span>

                </div>

                <a href="/registro" className="service-link">
                  Conocer más
                  <ArrowUpRight size={19} />
                </a>

              </article>

            </div>

          </div>

        </section>

        {/* NOSOTROS */}

        <section className="about-section" id="nosotros">

          <div className="container about-grid">

            <div className="about-visual">

              <div className="about-visual-card">

                <div className="about-visual-top">
                  <Sparkles size={24} />
                  <span>VITALIS</span>
                </div>

                <div className="about-visual-center">
                  <HeartPulse size={100} strokeWidth={1.1} />
                </div>

                <div className="about-visual-bottom">
                  <span>Salud</span>
                  <span>Equilibrio</span>
                  <span>Bienestar</span>
                </div>

              </div>

              <div className="about-decorative-circle"></div>

            </div>

            <div className="about-content">

              <div className="eyebrow">
                <span className="eyebrow-dot"></span>
                Conoce VITALIS
              </div>

              <h2>
                Cuidar de ti
                <br />
                <span>es nuestra prioridad.</span>
              </h2>

              <p>
                VITALIS es una plataforma de salud integral
                que busca facilitar el acceso a servicios de
                nutrición y psicología.
              </p>

              <p>
                Nuestro propósito es ofrecer un espacio donde
                las personas puedan organizar sus consultas,
                dar seguimiento a su bienestar y mantener
                un registro de su atención.
              </p>

              <div className="about-values">

                <div className="about-value">
                  <div className="value-check">
                    <CheckCircle2 size={19} />
                  </div>

                  <span>Atención integral</span>
                </div>

                <div className="about-value">
                  <div className="value-check">
                    <CheckCircle2 size={19} />
                  </div>

                  <span>Seguimiento organizado</span>
                </div>

                <div className="about-value">
                  <div className="value-check">
                    <CheckCircle2 size={19} />
                  </div>

                  <span>Bienestar personal</span>
                </div>

              </div>

              <a href="/registro" className="primary-button about-button">
                Conoce nuestra plataforma
                <ArrowRight size={19} />
              </a>

            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="cta-section">

          <div className="container">

            <div className="cta-card">

              <div className="cta-decoration"></div>

              <div className="cta-content">

                <div className="eyebrow cta-eyebrow">
                  <span className="eyebrow-dot"></span>
                  Empieza hoy
                </div>

                <h2>
                  Tu bienestar merece
                  <br />
                  <span>un espacio especial.</span>
                </h2>

                <p>
                  Crea tu cuenta y comienza a organizar
                  tu cuidado de salud con VITALIS.
                </p>

                <a href="/registro" className="cta-button">
                  Crear mi cuenta
                  <ArrowRight size={19} />
                </a>

              </div>

              <div className="cta-icon">
                <HeartPulse size={115} strokeWidth={1} />
              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;