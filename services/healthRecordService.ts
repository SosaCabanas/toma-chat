
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

import type {
  HealthRecord,
  NutritionRecord,
  PsychologyRecord,
} from "../types/healthRecord";

import type { Specialty } from "../types/appointment";

// ==========================================
// PACIENTES AUTORIZADOS
// ==========================================

export interface AuthorizedPatient {
  patientId: string;
  patientName: string;
}

export async function getAuthorizedPatients(
  professionalId: string
): Promise<AuthorizedPatient[]> {
  const patientsQuery = query(
    collection(db, "healthRecords"),
    where(
      "authorizedProfessionalIds",
      "array-contains",
      professionalId
    )
  );

  const snapshot = await getDocs(patientsQuery);

  const patients = snapshot.docs.map((item) => {
    const data = item.data();

    return {
      patientId: item.id,
      patientName:
        typeof data.patientName === "string"
          ? data.patientName
          : "Paciente",
    };
  });

  return patients.sort((a, b) =>
    a.patientName.localeCompare(b.patientName)
  );
}

// ==========================================
// ESPECIALIDAD DEL PROFESIONAL
// ==========================================

export async function getProfessionalSpecialty(
  professionalId: string
): Promise<Specialty | null> {
  const professionalRef = doc(db, "users", professionalId);
  const professionalSnap = await getDoc(professionalRef);

  if (!professionalSnap.exists()) return null;

  const data = professionalSnap.data();

  if (data.role !== "professional") return null;
  if (data.active !== true) return null;

  if (
    data.specialty !== "nutrition" &&
    data.specialty !== "psychology"
  ) {
    return null;
  }

  return data.specialty;
}

// ==========================================
// EXPEDIENTE GENERAL
// ==========================================

export async function getHealthRecord(
  patientId: string
): Promise<HealthRecord | null> {
  const recordRef = doc(db, "healthRecords", patientId);

  const recordSnap = await getDoc(recordRef);

  if (!recordSnap.exists()) {
    return null;
  }

  return {
    id: recordSnap.id,
    ...recordSnap.data(),
  } as HealthRecord;
}

// ==========================================
// REGISTROS DE NUTRICIÓN
// ==========================================

export async function getNutritionRecords(
  patientId: string
): Promise<NutritionRecord[]> {
  const recordsQuery = query(
    collection(db, "nutritionRecords"),
    where("patientId", "==", patientId)
  );

  const snapshot = await getDocs(recordsQuery);

  const records = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as NutritionRecord[];

  return records.sort((a, b) =>
    b.consultationDate.localeCompare(a.consultationDate)
  );
}

// ==========================================
// REGISTROS DE PSICOLOGÍA
// ==========================================

export async function getPsychologyRecords(
  patientId: string
): Promise<PsychologyRecord[]> {
  const recordsQuery = query(
    collection(db, "psychologyRecords"),
    where("patientId", "==", patientId)
  );

  const snapshot = await getDocs(recordsQuery);

  const records = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  })) as PsychologyRecord[];

  return records.sort((a, b) =>
    b.consultationDate.localeCompare(a.consultationDate)
  );
}

// ==========================================
// CREAR REGISTRO DE NUTRICIÓN
// ==========================================

export async function addNutritionRecord(
  data: Omit<NutritionRecord, "id" | "createdAt">
) {
  return addDoc(collection(db, "nutritionRecords"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}

// ==========================================
// CREAR REGISTRO DE PSICOLOGÍA
// ==========================================

export async function addPsychologyRecord(
  data: Omit<PsychologyRecord, "id" | "createdAt">
) {
  return addDoc(collection(db, "psychologyRecords"), {
    ...data,
    createdAt: serverTimestamp(),
  });
}
