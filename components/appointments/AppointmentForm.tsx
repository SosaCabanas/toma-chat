
import { useEffect, useState, type FormEvent } from "react";
import { CalendarDays, Clock, Apple, Brain } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import {
  createAppointment,
  getProfessionals,
} from "../../services/appointmentService";

import type {
  Professional,
  Specialty,
} from "../../types/appointment";

import ProfessionalPreview from "./ProfessionalPreview";

export default function AppointmentForm() {
  const { user, profile } = useAuth();

  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [specialty, setSpecialty] = useState<Specialty>("nutrition");
  const [professionalId, setProfessionalId] = useState("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");

  const [loading, setLoading] = useState(false);
  const [loadingProfessionals, setLoadingProfessionals] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadProfessionals() {
      try {
        setLoadingProfessionals(true);
        const data = await getProfessionals();
        setProfessionals(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los profesionales.");
      } finally {
        setLoadingProfessionals(false);
      }
    }

    loadProfessionals();
  }, []);

  const filteredProfessionals = professionals.filter(
    (professional) => professional.specialty === specialty
  );

  const selectedProfessional =
    filteredProfessionals.find(
      (professional) => professional.id === professionalId
    ) || null;

  useEffect(() => {
    setProfessionalId("");
  }, [specialty]);

  const minimumDate = new Date().toLocaleDateString("en-CA");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!user || !profile || !selectedProfessional) {
      setError("Completa los datos y selecciona un profesional.");
      return;
    }

    if (!date || !time) {
      setError("Selecciona una fecha y un horario.");
      return;
    }

    setLoading(true);

    try {
      await createAppointment({
        patientId: user.uid,
        patientName: profile.name,
        patientEmail: profile.email,
        professionalId: selectedProfessional.id,
        professionalName: selectedProfessional.name,
        specialty,
        date,
        time,
      });

      setSuccess("Tu solicitud fue registrada correctamente.");

      setDate("");
      setTime("09:00");
      setProfessionalId("");
    } catch (err) {
      if (
        err instanceof Error &&
        err.message === "SLOT_UNAVAILABLE"
      ) {
        setError("Ese horario ya está ocupado.");
      } else if (
        err instanceof Error &&
        err.message === "INVALID_DATE"
      ) {
        setError("Selecciona una fecha y hora futuras.");
      } else {
        console.error(err);
        setError("No se pudo registrar la solicitud.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Solicitar una cita</h2>

      <p>
        Selecciona el servicio y el profesional que prefieras.
      </p>

      <label>Especialidad</label>

      <div className="specialty-options">
        <button
          type="button"
          className={specialty === "nutrition" ? "selected" : ""}
          onClick={() => {
            setSpecialty("nutrition");
            setError("");
            setSuccess("");
          }}
        >
          <Apple size={20} />
          Nutrición
        </button>

        <button
          type="button"
          className={specialty === "psychology" ? "selected" : ""}
          onClick={() => {
            setSpecialty("psychology");
            setError("");
            setSuccess("");
          }}
        >
          <Brain size={20} />
          Psicología
        </button>
      </div>

      <label htmlFor="professional">
        Profesional
      </label>

      <select
        id="professional"
        value={professionalId}
        onChange={(event) => {
          setProfessionalId(event.target.value);
          setError("");
          setSuccess("");
        }}
        required
        disabled={loadingProfessionals}
      >
        <option value="">
          {loadingProfessionals
            ? "Cargando profesionales..."
            : "Selecciona un profesional"}
        </option>

        {filteredProfessionals.map((professional) => (
          <option key={professional.id} value={professional.id}>
            {professional.name}
          </option>
        ))}
      </select>

      {!loadingProfessionals &&
        filteredProfessionals.length === 0 && (
          <p className="record-empty">
            No hay profesionales disponibles para esta especialidad.
          </p>
        )}

      {selectedProfessional && (
        <ProfessionalPreview
          professional={selectedProfessional}
        />
      )}

      <label htmlFor="date">
        <CalendarDays size={16} />
        Fecha
      </label>

      <input
        id="date"
        type="date"
        min={minimumDate}
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />

      <label htmlFor="time">
        <Clock size={16} />
        Horario
      </label>

      <select
        id="time"
        value={time}
        onChange={(event) => setTime(event.target.value)}
        required
      >
        {[
          "09:00",
          "10:00",
          "11:00",
          "12:00",
          "13:00",
          "16:00",
          "17:00",
          "18:00",
        ].map((hour) => (
          <option key={hour} value={hour}>
            {hour}
          </option>
        ))}
      </select>

      {error && <p className="auth-error">{error}</p>}

      {success && <p className="auth-success">{success}</p>}

      <button
        className="auth-submit"
        type="submit"
        disabled={
          loading ||
          loadingProfessionals ||
          !selectedProfessional
        }
      >
        {loading ? "Enviando solicitud..." : "Solicitar cita"}
      </button>
    </form>
  );
}