
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import {
  HeartPulse,
  CalendarDays,
  FileText,
  UserRound,
  LogOut,
  ArrowRight,
  ClipboardList,
} from "lucide-react";

import { auth } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const { profile } = useAuth();

  async function handleLogout() {
    await signOut(auth);
    navigate("/login");
  }

  const roleNames = {
    patient: "Cliente",
    professional: "Profesional",
    admin: "Administrador",
  };

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link to="/" className="auth-logo">
          <HeartPulse size={28} />
          <span>VITALIS</span>
        </Link>

        <button className="dashboard-logout" onClick={handleLogout}>
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <span className="dashboard-eyebrow">
            PANEL DE {profile?.role?.toUpperCase()}
          </span>

          <h1>
            Hola, {profile?.name?.split(" ")[0] || "bienvenido"}.
          </h1>

          <p>
            Este es tu espacio personal de salud y bienestar.
          </p>
        </div>

        <div className="dashboard-profile">
          <div className="dashboard-avatar">
            <UserRound size={26} />
          </div>

          <div>
            <h3>{profile?.name}</h3>
            <p>{profile?.email}</p>
            <span className="dashboard-role">
              {profile?.role
                ? roleNames[profile.role]
                : "Usuario"}
            </span>
          </div>
        </div>

        <div className="dashboard-grid">

          {/* PANEL DEL CLIENTE */}
          {profile?.role === "patient" && (
            <>
              <article className="dashboard-card">
                <span className="dashboard-card-icon">
                  <CalendarDays size={24} />
                </span>

                <h2>Mis citas</h2>
                <p>Consulta tus próximas citas y solicitudes.</p>

                <Link to="/appointments/mine" className="dashboard-link">
                  Ver mis citas <ArrowRight size={16} />
                </Link>
              </article>

              <article className="dashboard-card">
                <span className="dashboard-card-icon">
                  <FileText size={24} />
                </span>

                <h2>Mi expediente</h2>
                <p>
                  Consulta tu información general y el seguimiento
                  de tus consultas.
                </p>

                <Link to="/records" className="dashboard-link">
                  Ver expediente <ArrowRight size={16} />
                </Link>
              </article>

              <article className="dashboard-card">
                <span className="dashboard-card-icon">
                  <HeartPulse size={24} />
                </span>

                <h2>Solicitar cita</h2>
                <p>
                  Agenda una consulta de nutrición o psicología.
                </p>

                <Link to="/appointments/book" className="dashboard-link">
                  Agendar ahora <ArrowRight size={16} />
                </Link>
              </article>
            </>
          )}

          {/* PANEL DEL PROFESIONAL */}
          {profile?.role === "professional" && (
            <>
              <article className="dashboard-card">
                <span className="dashboard-card-icon">
                  <CalendarDays size={24} />
                </span>

                <h2>Mis consultas</h2>
                <p>
                  Revisa las citas asignadas y el seguimiento de tus pacientes.
                </p>

                <Link
                  to="/professional/appointments"
                  className="dashboard-link"
                >
                  Ver consultas <ArrowRight size={16} />
                </Link>
              </article>

              <article className="dashboard-card">
                <span className="dashboard-card-icon">
                  <ClipboardList size={24} />
                </span>

                <h2>Registrar consulta</h2>
                <p>
                  Registra observaciones, objetivos y recomendaciones
                  en el expediente de un paciente.
                </p>

                <Link
                  to="/professional/records/new"
                  className="dashboard-link"
                >
                  Abrir formulario <ArrowRight size={16} />
                </Link>
              </article>
            </>
          )}

          {/* PANEL DEL ADMINISTRADOR */}
          {profile?.role === "admin" && (
            <article className="dashboard-card">
              <span className="dashboard-card-icon">
                <ClipboardList size={24} />
              </span>

              <h2>Administrar citas</h2>
              <p>
                Consulta las solicitudes y administra las citas
                de los clientes.
              </p>

              <Link
                to="/admin/appointments"
                className="dashboard-link"
              >
                Administrar <ArrowRight size={16} />
              </Link>
            </article>
          )}

        </div>
      </section>
    </main>
  );
}