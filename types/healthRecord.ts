
export interface HealthRecord {
  id: string;
  patientId: string;
  patientName: string;
  birthDate?: string;
  emergencyContact?: string;
  allergies: string[];
  medicalBackground: string;
  authorizedProfessionalIds: string[];
  updatedAt?: string;
}

export interface NutritionRecord {
  id: string;
  patientId: string;
  patientName: string;
  professionalId: string;
  professionalName: string;
  consultationDate: string;
  generalObservations: string;
  goals: string[];
  recommendations: string;
  createdAt?: string;
}

export interface PsychologyRecord {
  id: string;
  patientId: string;
  patientName: string;
  professionalId: string;
  professionalName: string;
  consultationDate: string;
  generalSummary: string;
  goals: string[];
  followUp: string;
  createdAt?: string;
}

export type ClinicalRecord = NutritionRecord | PsychologyRecord;
