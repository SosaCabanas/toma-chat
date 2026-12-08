
import {
  UserRound,
  GraduationCap,
  BriefcaseMedical,
  Stethoscope,
} from "lucide-react";

import type { Professional } from "../../types/appointment";

interface Props {
  professional: Professional;
}

export default function ProfessionalPreview({ professional }: Props) {
  const specialtyName =
    professional.specialty === "nutrition"
      ? "Especialista en Nutrición"
      : professional.specialty === "psychology"
      ? "Especialista en Psicología"
      : professional.specialty;

  return (
    <article className="professional-preview">
      <div className="professional-preview-header">
        {professional.photoURL ? (
          <img
            src={professional.photoURL}
            alt={`Fotografía de ${professional.name}`}
            className="professional-photo"
          />
        ) : (
          <div className="professional-photo-placeholder">
            <UserRound size={32} />
          </div>
        )}

        <div className="professional-preview-info">
          <span className="professional-preview-label">
            PROFESIONAL SELECCIONADO
          </span>

          <h3>{professional.name}</h3>
          <p>{specialtyName}</p>
        </div>
      </div>

      {professional.description && (
        <p className="professional-description">
          {professional.description}
        </p>
      )}

      <div className="professional-preview-details">
        {professional.education && (
          <div className="professional-detail">
            <GraduationCap size={19} />
            <span>{professional.education}</span>
          </div>
        )}

        {professional.experience && (
          <div className="professional-detail">
            <BriefcaseMedical size={19} />
            <span>{professional.experience}</span>
          </div>
        )}

        {professional.consultationType && (
          <div className="professional-detail">
            <Stethoscope size={19} />
            <span>{professional.consultationType}</span>
          </div>
        )}
      </div>
    </article>
  );
}
