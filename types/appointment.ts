
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type Specialty = "nutrition" | "psychology";

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  professionalId: string;
  professionalName: string;
  specialty: Specialty;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
}


export interface Professional {
  id: string;
  name: string;
  email: string;
  specialty: Specialty;
  active: boolean;
  photoURL?: string;
  description?: string;
  education?: string;
  experience?: string;
  consultationType?: string;
}


