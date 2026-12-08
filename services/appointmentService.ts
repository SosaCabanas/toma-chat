
import {
  collection,
  doc,
  getDocs,
  query,
  where,
  updateDoc,
  serverTimestamp,
  runTransaction,
} from "firebase/firestore";

import { db } from "../firebase";

import type {
  Appointment,
  AppointmentStatus,
  Professional,
  Specialty,
} from "../types/appointment";

// ==========================================
// COLECCIONES
// ==========================================

const appointmentsRef = collection(db, "appointments");
const usersRef = collection(db, "users");

// ==========================================
// OBTENER PROFESIONALES ACTIVOS
// ==========================================

export async function getProfessionals(): Promise<Professional[]> {
  const professionalsQuery = query(
    usersRef,
    where("role", "==", "professional"),
    where("active", "==", true)
  );

  const snapshot = await getDocs(professionalsQuery);

  const professionals: Professional[] = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  } as Professional));

  return professionals.filter(
    (professional) =>
      professional.specialty === "nutrition" ||
      professional.specialty === "psychology"
  );
}

// ==========================================
// OBTENER TODAS LAS CITAS
// ==========================================

export async function getAppointments(): Promise<Appointment[]> {
  const snapshot = await getDocs(appointmentsRef);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Appointment[];
}

// ==========================================
// CITAS DEL PACIENTE
// ==========================================

export async function getPatientAppointments(
  patientId: string
): Promise<Appointment[]> {
  const q = query(
    appointmentsRef,
    where("patientId", "==", patientId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Appointment[];
}

// ==========================================
// CITAS DEL PROFESIONAL
// ==========================================

export async function getProfessionalAppointments(
  professionalId: string
): Promise<Appointment[]> {
  const q = query(
    appointmentsRef,
    where("professionalId", "==", professionalId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Appointment[];
}

// ==========================================
// CREAR CITA Y RESERVAR HORARIO
// ==========================================

export async function createAppointment(data: {
  patientId: string;
  patientName: string;
  patientEmail: string;
  professionalId: string;
  professionalName: string;
  specialty: Specialty;
  date: string;
  time: string;
}) {
  const selectedDate = new Date(`${data.date}T${data.time}:00`);

  if (
    Number.isNaN(selectedDate.getTime()) ||
    selectedDate <= new Date()
  ) {
    throw new Error("INVALID_DATE");
  }

  // El ID único evita reservar dos veces
  // el mismo horario con el mismo profesional.
  const slotId =
    `${data.professionalId}_${data.date}_${data.time}`;

  const slotRef = doc(db, "appointmentSlots", slotId);
  const appointmentRef = doc(appointmentsRef);

  await runTransaction(db, async (transaction) => {
    // Comprobar si el horario ya está reservado.
    const slotSnapshot = await transaction.get(slotRef);

    if (slotSnapshot.exists()) {
      throw new Error("SLOT_UNAVAILABLE");
    }

    // Crear la cita.
    transaction.set(appointmentRef, {
      ...data,
      slotId,
      status: "pending",
      createdAt: new Date().toISOString(),
      createdAtServer: serverTimestamp(),
    });

    // Reservar el horario.
    transaction.set(slotRef, {
      appointmentId: appointmentRef.id,
      professionalId: data.professionalId,
      date: data.date,
      time: data.time,
      status: "reserved",
      createdAtServer: serverTimestamp(),
    });
  });

  return appointmentRef;
}

// ==========================================
// ACTUALIZAR ESTADO DE CITA
// ==========================================

export async function updateAppointmentStatus(
  appointmentId: string,
  status: AppointmentStatus
) {
  await updateDoc(doc(db, "appointments", appointmentId), {
    status,
  });
}
