
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  getProfessionalAppointments,
  updateAppointmentStatus,
} from "../../services/appointmentService";
import type { Appointment } from "../../types/appointment";
import AppointmentCard from "../../components/appointments/AppointmentCard";

export default function ProfessionalAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAppointments() {
    if (!user) return;

    setLoading(true);
    try {
      setAppointments(await getProfessionalAppointments(user.uid));
    } catch {
      setError("No se pudo cargar tu agenda.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, [user]);

  async function markCompleted(id: string) {
    try {
      await updateAppointmentStatus(id, "completed");
      await loadAppointments();
    } catch {
      setError("No se pudo actualizar la cita.");
    }
  }

  return (
    <main className="appointments-page">
      <header className="appointments-header">
        <Link to="/dashboard" className="appointments-back">
          <ArrowLeft size={18} /> Volver al panel
        </Link>
      </header>

      <section className="appointments-container">
        <span className="dashboard-eyebrow">ÁREA PROFESIONAL</span>
        <h1>Mi agenda</h1>
        <p>Consulta las citas que tienes asignadas.</p>

        {loading && <p>Cargando agenda...</p>}
        {error && <p className="auth-error">{error}</p>}

        {!loading && appointments.length === 0 && (
          <p>No tienes citas asignadas todavía.</p>
        )}

        <div className="appointments-list">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              actions={
                appointment.status === "confirmed" ? (
                  <button onClick={() => markCompleted(appointment.id)}>
                    <Check size={16} /> Marcar atendida
                  </button>
                ) : null
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}