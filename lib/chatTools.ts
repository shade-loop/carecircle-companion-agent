import patients from "@/data/patients.json";

export function getRecentPatientData(
  patientId: string
) {
  const patient = patients.patients.find(
    (p) => p.id === patientId
  );

  if (!patient) return null;

  return patient.days.slice(-7);
}