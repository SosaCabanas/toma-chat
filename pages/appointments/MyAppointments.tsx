
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getPatientAppointments } from "../../services/appointmentService";
import type { Appointment } from "../../types/appointment";
import AppointmentCard from "../../components/appointments/AppointmentCard";

export default function MyAppointments() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    getPatientAppointments(user.uid)
      .then(setAppointments)
      .catch(() => setError("No se pudieron cargar tus citas."))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <main className="appointments-page">
      <header className="appointments-header">
        <Link to="/dashboard" className="appointments-back">
          <ArrowLeft size={18} /> Volver
        </Link>
        <Link to="/appointments/book" className="appointments-new">
          <Plus size={18} /> Nueva cita
        </Link>
      </header>

      <section className="appointments-container">
        <span className="dashboard-eyebrow">TU ATENCIÓN</span>
        <h1>Mis citas</h1>
        <p>Consulta el estado de tus solicitudes y citas.</p>

        {loading && <p>Cargando citas...</p>}
        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && appointments.length === 0 && (
          <div className="appointments-empty">
            <h2>Aún no tienes citas</h2>
            <p>Cuando solicites una cita, aparecerá aquí.</p>
            <Link to="/appointments/book" className="appointments-new">
              Solicitar mi primera cita
            </Link>
          </div>
        )}

        <div className="appointments-list">
          {appointments
            .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
            .map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
        </div>
      </section>
    </main>
  );
}