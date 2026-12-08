
import {
  useEffect,
  useState,
  type FormEvent,
  type CSSProperties,
} from "react";

import { useAuth } from "../../context/AuthContext";

import {
  addNutritionRecord,
  addPsychologyRecord,
  getAuthorizedPatients,
  getProfessionalSpecialty,
  type AuthorizedPatient,
} from "../../services/healthRecordService";

import type { Specialty } from "../../types/appointment";

import {
  FilePlus2,
  UserRound,
  CalendarDays,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// FECHA LOCAL
// ==========================================

function getLocalDate() {
  const date = new Date();
  const offset = date.getTimezoneOffset();

  return new Date(
    date.getTime() - offset * 60 * 1000
  )
    .toISOString()
    .slice(0, 10);
}

// ==========================================
// ESTILOS
// ==========================================

const fieldStyle: CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #E6E7DF",
  borderRadius: "10px",
  background: "#FFFFFF",
  color: "#183D32",
  font: "inherit",
  boxSizing: "border-box",
};

const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: "8px",
  color: "#183D32",
  fontWeight: 600,
};

const groupStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const specialtyNames: Record<Specialty, string> = {
  nutrition: "Nutrición",
  psychology: "Psicología",
};

// ==========================================
// COMPONENTE
// ==========================================

export default function ProfessionalRecordEntry() {
  const { user, profile } = useAuth();

  const [patients, setPatients] = useState<AuthorizedPatient[]>([]);
  const [patientId, setPatientId] = useState("");

  const [specialty, setSpecialty] = useState<Specialty | null>(null);

  const [consultationDate, setConsultationDate] = useState(
    getLocalDate()
  );

  const [summary, setSummary] = useState("");
  const [goals, setGoals] = useState("");
  const [additionalInformation, setAdditionalInformation] = useState("");

  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ==========================================
  // CARGAR PACIENTES Y ESPECIALIDAD
  // ==========================================

  useEffect(() => {
    let active = true;

    async function loadData() {
      if (!user) {
        setLoadingData(false);
        return;
      }

      try {
        setLoadingData(true);
        setError("");

        const [authorizedPatients, professionalSpecialty] =
          await Promise.all([
            getAuthorizedPatients(user.uid),
            getProfessionalSpecialty(user.uid),
          ]);

        if (!active) return;

        setPatients(authorizedPatients);
        setPatientId(
          authorizedPatients[0]?.patientId ?? ""
        );

        setSpecialty(professionalSpecialty);

        if (!professionalSpecialty) {
          setError(
            "No se encontró una especialidad activa para tu cuenta profesional."
          );
        }
      } catch (err) {
        console.error("Error al cargar datos:", err);

        if (active) {
          setError(
            "No se pudieron cargar los pacientes y la especialidad."
          );
        }
      } finally {
        if (active) {
          setLoadingData(false);
        }
      }
    }

    loadData();

    return () => {
      active = false;
    };
  }, [user?.uid]);

  // ==========================================
  // GUARDAR CONSULTA
  // ==========================================

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!user || !specialty) {
      setError("No se pudo identificar tu cuenta profesional.");
      return;
    }

    const selectedPatient = patients.find(
      (patient) => patient.patientId === patientId
    );

    if (!selectedPatient) {
      setError("Selecciona un paciente autorizado.");
      return;
    }

    if (!consultationDate) {
      setError("Selecciona la fecha de la consulta.");
      return;
    }

    if (!summary.trim()) {
      setError(
        specialty === "nutrition"
          ? "Ingresa las observaciones generales."
          : "Ingresa el resumen de la consulta."
      );
      return;
    }

    setSaving(true);

    try {
      const commonData = {
        patientId: selectedPatient.patientId,
        patientName: selectedPatient.patientName,
        professionalId: user.uid,
        professionalName:
          profile?.name || user.displayName || "Profesional",
        consultationDate,
        goals: goals
          .split(/\r?\n/)
          .map((goal) => goal.trim())
          .filter(Boolean),
      };

      if (specialty === "nutrition") {
        await addNutritionRecord({
          ...commonData,
          generalObservations: summary.trim(),
          recommendations: additionalInformation.trim(),
        });
      } else {
        await addPsychologyRecord({
          ...commonData,
          generalSummary: summary.trim(),
          followUp: additionalInformation.trim(),
        });
      }

      setMessage("La consulta se registró correctamente.");

      setSummary("");
      setGoals("");
      setAdditionalInformation("");
      setConsultationDate(getLocalDate());
    } catch (err) {
      console.error("Error al guardar consulta:", err);

      setError(
        "No se pudo guardar la consulta. Verifica que el paciente esté autorizado y vuelve a intentarlo."
      );
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // VISTA
  // ==========================================

  return (
    <main
      className="record-page"
      style={{
        minHeight: "70vh",
        padding: "40px 20px",
        background: "#F7F6F0",
      }}
    >
      <section
        className="record-container"
        style={{
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <header style={{ marginBottom: "28px" }}>
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              color: "#A88B53",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "1px",
              marginBottom: "12px",
            }}
          >
            <FilePlus2 size={17} />
            EXPEDIENTES CLÍNICOS
          </span>

          <h1
            style={{
              color: "#183D32",
              fontSize: "30px",
              margin: "0 0 10px",
            }}
          >
            Registrar consulta
          </h1>

          <p style={{ color: "#68736C", margin: 0 }}>
            Registra la información de la consulta del paciente.
          </p>
        </header>

        {loadingData ? (
          <div className="record-section">
            Cargando información...
          </div>
        ) : error && !specialty ? (
          <div className="record-error">
            {error}
          </div>
        ) : patients.length === 0 ? (
          <div
            className="record-section"
            style={{
              background: "#FFFFFF",
              borderRadius: "14px",
              padding: "24px",
              border: "1px solid #E6E7DF",
            }}
          >
            <UserRound size={28} color="#A88B53" />

            <h3 style={{ color: "#183D32" }}>
              No hay pacientes autorizados
            </h3>

            <p style={{ color: "#68736C", lineHeight: 1.6 }}>
              Actualmente no tienes pacientes autorizados para
              consultar sus expedientes. Cuando se te autorice
              un paciente, aparecerá aquí.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              background: "#FFFFFF",
              padding: "26px",
              borderRadius: "16px",
              border: "1px solid #E6E7DF",
            }}
          >
            {/* ESPECIALIDAD */}

            <div style={groupStyle}>
              <label style={labelStyle}>
                Especialidad
              </label>

              <div
                style={{
                  ...fieldStyle,
                  background: "#F0F1EA",
                  fontWeight: 600,
                }}
              >
                {specialty ? specialtyNames[specialty] : "No asignada"}
              </div>
            </div>

            {/* PACIENTE */}

            <div style={groupStyle}>
              <label
                htmlFor="patient"
                style={labelStyle}
              >
                <UserRound
                  size={17}
                  style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: "7px",
                  }}
                />
                Paciente autorizado
              </label>

              <select
                id="patient"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                style={fieldStyle}
                required
              >
                <option value="">
                  Selecciona un paciente
                </option>

                {patients.map((patient) => (
                  <option
                    key={patient.patientId}
                    value={patient.patientId}
                  >
                    {patient.patientName}
                  </option>
                ))}
              </select>
            </div>

            {/* FECHA */}

            <div style={groupStyle}>
              <label
                htmlFor="consultationDate"
                style={labelStyle}
              >
                <CalendarDays
                  size={17}
                  style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: "7px",
                  }}
                />
                Fecha de consulta
              </label>

              <input
                id="consultationDate"
                type="date"
                value={consultationDate}
                onChange={(e) => setConsultationDate(e.target.value)}
                style={fieldStyle}
                required
              />
            </div>

            {/* OBSERVACIONES O RESUMEN */}

            <div style={groupStyle}>
              <label
                htmlFor="summary"
                style={labelStyle}
              >
                {specialty === "nutrition"
                  ? "Observaciones generales"
                  : "Resumen de la consulta"}
              </label>

              <textarea
                id="summary"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder={
                  specialty === "nutrition"
                    ? "Escribe las observaciones generales..."
                    : "Escribe el resumen de la consulta..."
                }
                rows={5}
                style={{
                  ...fieldStyle,
                  resize: "vertical",
                }}
                required
              />
            </div>

            {/* OBJETIVOS */}

            <div style={groupStyle}>
              <label
                htmlFor="goals"
                style={labelStyle}
              >
                <ClipboardList
                  size={17}
                  style={{
                    display: "inline",
                    verticalAlign: "middle",
                    marginRight: "7px",
                  }}
                />
                Objetivos
              </label>

              <textarea
                id="goals"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder={
                  "Escribe un objetivo por línea..."
                }
                rows={4}
                style={{
                  ...fieldStyle,
                  resize: "vertical",
                }}
              />

              <small style={{ color: "#7A827C" }}>
                Puedes escribir varios objetivos, uno por línea.
              </small>
            </div>

            {/* RECOMENDACIONES O SEGUIMIENTO */}

            <div style={groupStyle}>
              <label
                htmlFor="additionalInformation"
                style={labelStyle}
              >
                {specialty === "nutrition"
                  ? "Recomendaciones"
                  : "Seguimiento"}
              </label>

              <textarea
                id="additionalInformation"
                value={additionalInformation}
                onChange={(e) =>
                  setAdditionalInformation(e.target.value)
                }
                placeholder={
                  specialty === "nutrition"
                    ? "Escribe las recomendaciones..."
                    : "Escribe la información de seguimiento..."
                }
                rows={4}
                style={{
                  ...fieldStyle,
                  resize: "vertical",
                }}
              />
            </div>

            {/* MENSAJES */}

            {error && (
              <p className="record-error">
                {error}
              </p>
            )}

            {message && (
              <p
                style={{
                  color: "#246B47",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <CheckCircle2 size={18} />
                {message}
              </p>
            )}

            {/* BOTÓN */}

            <button
              type="submit"
              disabled={saving || !patientId || !specialty}
              style={{
                width: "100%",
                padding: "14px",
                border: "none",
                borderRadius: "10px",
                background: "#183D32",
                color: "#FFFFFF",
                font: "inherit",
                fontWeight: 700,
                cursor: saving ? "wait" : "pointer",
                opacity: saving ? 0.7 : 1,
              }}
            >
              {saving
                ? "Guardando consulta..."
                : "Guardar consulta"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
