
import type { Appointment } from "../../types/appointment";

interface Props {
  appointment: Appointment;
  actions?: React.ReactNode;
}

const statusLabels = {
  pending: "Pendiente",
  confirmed: "Confirmada",
  cancelled: "Cancelada",
  completed: "Completada",
};

export default function AppointmentCard({ appointment, actions }: Props) {
  return (
    <article className="appointment-card">
      <div className="appointment-card-top">
        <span className="appointment-specialty">
          {appointment.specialty === "nutrition" ? "Nutrición" : "Psicología"}
        </span>
        <span className={`appointment-status ${appointment.status}`}>
          {statusLabels[appointment.status]}
        </span>
      </div>

      <h3>{appointment.professionalName}</h3>
      <p>Cliente: {appointment.patientName}</p>
      <p>Correo: {appointment.patientEmail}</p>

      <div className="appointment-date">
        <span>{appointment.date}</span>
        <span>{appointment.time} h</span>
      </div>

      {actions && <div className="appointment-actions">{actions}</div>}
    </article>
  );
}