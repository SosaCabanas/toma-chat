
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, X, RefreshCw } from "lucide-react";
import {
  getAppointments,
  updateAppointmentStatus,
} from "../../services/appointmentService";
import type { Appointment, AppointmentStatus } from "../../types/appointment";
import AppointmentCard from "../../components/appointments/AppointmentCard";

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState("");

  async function loadAppointments() {
    setLoading(true);
    setError("");

    try {
      setAppointments(await getAppointments());
    } catch {
      setError("No se pudieron cargar las citas.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAppointments();
  }, []);

  async function changeStatus(id: string, status: AppointmentStatus) {
    setUpdating(id);
    setError("");

    try {
      await updateAppointmentStatus(id, status);
      await loadAppointments();
    } catch {
      setError("No se pudo actualizar la cita.");
    } finally {
      setUpdating("");
    }
  }

  return (
    <main className="appointments-page">
      <header className="appointments-header">
        <Link to="/dashboard" className="appointments-back">
          <ArrowLeft size={18} /> Volver al panel
        </Link>
        <button className="appointments-new" onClick={loadAppointments}>
          <RefreshCw size={17} /> Actualizar
        </button>
      </header>

      <section className="appointments-container">
        <span className="dashboard-eyebrow">ADMINISTRACIÓN</span>
        <h1>Gestión de citas</h1>
        <p>Revisa y administra las solicitudes de los clientes.</p>

        {loading && <p>Cargando solicitudes...</p>}
        {error && <p className="auth-error">{error}</p>}

        {!loading && appointments.length === 0 && (
          <p>No hay solicitudes registradas.</p>
        )}

        <div className="appointments-list">
          {appointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              actions={
                <>
                  {appointment.status === "pending" && (
                    <>
                      <button
                        disabled={updating === appointment.id}
                        onClick={() => changeStatus(appointment.id, "confirmed")}
                      >
                        <Check size={16} /> Confirmar
                      </button>
                      <button
                        className="appointment-cancel"
                        disabled={updating === appointment.id}
                        onClick={() => changeStatus(appointment.id, "cancelled")}
                      >
                        <X size={16} /> Cancelar
                      </button>
                    </>
                  )}

                  {appointment.status === "confirmed" && (
                    <button
                      disabled={updating === appointment.id}
                      onClick={() => changeStatus(appointment.id, "completed")}
                    >
                      <Check size={16} /> Marcar atendida
                    </button>
                  )}
                </>
              }
            />
          ))}
        </div>
      </section>
    </main>
  );
}