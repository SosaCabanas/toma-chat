
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Apple,
  Brain,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import {
  getHealthRecord,
  getNutritionRecords,
  getPsychologyRecords,
} from "../../services/healthRecordService";

import type {
  HealthRecord,
  NutritionRecord,
  PsychologyRecord,
} from "../../types/healthRecord";

export default function MyHealthRecord() {
  const { user } = useAuth();

  const [healthRecord, setHealthRecord] =
    useState<HealthRecord | null>(null);

  const [nutritionRecords, setNutritionRecords] =
    useState<NutritionRecord[]>([]);

  const [psychologyRecords, setPsychologyRecords] =
    useState<PsychologyRecord[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadRecords() {
      if (!user) return;

      try {
        setLoading(true);
        setError("");

        const [health, nutrition, psychology] = await Promise.all([
          getHealthRecord(user.uid),
          getNutritionRecords(user.uid),
          getPsychologyRecords(user.uid),
        ]);

        setHealthRecord(health);
        setNutritionRecords(nutrition);
        setPsychologyRecords(psychology);
      } catch (err) {
        console.error(err);
        setError(
          "No se pudo cargar tu expediente. Intenta nuevamente."
        );
      } finally {
        setLoading(false);
      }
    }

    loadRecords();
  }, [user]);

  if (loading) {
    return (
      <main className="record-loading">
        <LoaderCircle size={28} className="loading-spinner" />
        <p>Cargando expediente...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="record-page">
        <div className="record-error">
          <AlertCircle size={22} />
          <p>{error}</p>
        </div>

        <Link to="/dashboard" className="record-back-link">
          <ArrowLeft size={18} />
          Volver al panel
        </Link>
      </main>
    );
  }

  return (
    <main className="record-page">
      <header className="record-header">
        <Link to="/dashboard" className="record-back-link">
          <ArrowLeft size={18} />
          Volver al panel
        </Link>

        <span className="record-eyebrow">
          VITALIS · SALUD Y BIENESTAR
        </span>

        <h1>Mi expediente</h1>

        <p>
          Consulta tu información general y el seguimiento de tus
          consultas.
        </p>
      </header>

      <div className="record-container">
        <section className="record-profile">
          <div className="record-profile-icon">
            <FileText size={26} />
          </div>

          <div>
            <h2>
              {healthRecord?.patientName || "Mi expediente personal"}
            </h2>

            <p>
              Información general de tu expediente digital.
            </p>
          </div>
        </section>

        <section className="record-section">
          <h2>Información general</h2>

          {healthRecord ? (
            <div className="record-grid">
              <div className="record-data">
                <span>Fecha de nacimiento</span>
                <strong>
                  {healthRecord.birthDate || "No registrada"}
                </strong>
              </div>

              <div className="record-data">
                <span>Contacto de emergencia</span>
                <strong>
                  {healthRecord.emergencyContact || "No registrado"}
                </strong>
              </div>

              <div className="record-data record-data-wide">
                <span>Alergias</span>
                <strong>
                  {healthRecord.allergies?.length
                    ? healthRecord.allergies.join(", ")
                    : "No registradas"}
                </strong>
              </div>

              <div className="record-data record-data-wide">
                <span>Antecedentes generales</span>
                <p>
                  {healthRecord.medicalBackground ||
                    "No hay antecedentes registrados."}
                </p>
              </div>
            </div>
          ) : (
            <p className="record-empty">
              Tu expediente general todavía no ha sido creado.
            </p>
          )}
        </section>

        <section className="record-section">
          <div className="record-section-heading">
            <span className="record-specialty-icon nutrition">
              <Apple size={22} />
            </span>

            <div>
              <h2>Nutrición</h2>
              <p>Consultas y seguimiento nutricional</p>
            </div>
          </div>

          {nutritionRecords.length === 0 ? (
            <p className="record-empty">
              Todavía no tienes consultas de Nutrición registradas.
            </p>
          ) : (
            <div className="record-entries">
              {nutritionRecords.map((record) => (
                <article className="record-entry" key={record.id}>
                  <div className="record-entry-top">
                    <span>{record.consultationDate}</span>
                    <strong>{record.professionalName}</strong>
                  </div>

                  <h3>Observaciones</h3>
                  <p>{record.generalObservations}</p>

                  {record.goals.length > 0 && (
                    <>
                      <h3>Objetivos</h3>
                      <ul>
                        {record.goals.map((goal, index) => (
                          <li key={`${record.id}-goal-${index}`}>
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <h3>Recomendaciones</h3>
                  <p>{record.recommendations}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="record-section">
          <div className="record-section-heading">
            <span className="record-specialty-icon psychology">
              <Brain size={22} />
            </span>

            <div>
              <h2>Psicología</h2>
              <p>Consultas y seguimiento psicológico</p>
            </div>
          </div>

          {psychologyRecords.length === 0 ? (
            <p className="record-empty">
              Todavía no tienes consultas de Psicología registradas.
            </p>
          ) : (
            <div className="record-entries">
              {psychologyRecords.map((record) => (
                <article className="record-entry" key={record.id}>
                  <div className="record-entry-top">
                    <span>{record.consultationDate}</span>
                    <strong>{record.professionalName}</strong>
                  </div>

                  <h3>Resumen de consulta</h3>
                  <p>{record.generalSummary}</p>

                  {record.goals.length > 0 && (
                    <>
                      <h3>Objetivos</h3>
                      <ul>
                        {record.goals.map((goal, index) => (
                          <li key={`${record.id}-goal-${index}`}>
                            {goal}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <h3>Seguimiento</h3>
                  <p>{record.followUp}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}