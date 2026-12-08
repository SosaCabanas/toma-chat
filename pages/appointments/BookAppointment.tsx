
import { Link } from "react-router-dom";
import { ArrowLeft, HeartPulse } from "lucide-react";
import AppointmentForm from "../../components/appointments/AppointmentForm";

export default function BookAppointment() {
  return (
    <main className="appointments-page">
      <header className="appointments-header">
        <Link to="/dashboard" className="appointments-back">
          <ArrowLeft size={18} /> Volver al panel
        </Link>
        <Link to="/" className="auth-logo">
          <HeartPulse size={26} /> VITALIS
        </Link>
      </header>

      <section className="appointments-container">
        <span className="dashboard-eyebrow">ATENCIÓN PERSONALIZADA</span>
        <h1>Agenda tu cita</h1>
        <p>Elige el servicio y al profesional que te acompañará.</p>
        <AppointmentForm />
      </section>
    </main>
  );
}