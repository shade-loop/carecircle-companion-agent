import patients from "@/data/patients.json";
import {
  addAction,
  hasRecentAction
} from "./memory";

export async function getVitalsLogs(
  patientId: string,
  days: number
) {
  const patient = patients.patients.find(
    (p) => p.id === patientId
  );

  return patient?.days.slice(-days);
}

export async function getMedicationAdherenceLogs(
  patientId: string,
  days: number
) {
  const patient = patients.patients.find(
    (p) => p.id === patientId
  );

  return patient?.days.slice(-days);
}

export async function getCaregiverCheckins(
  patientId: string,
  days: number
) {
  const patient = patients.patients.find(
    (p) => p.id === patientId
  );

  return patient?.days.slice(-days);
}

export async function sendEscalationAlert(
  patientId: string,
  reason: string,
  dataCitations: any[]
) {
  const action = {
    type: "ESCALATION",
    reason,
    dataCitations,
    timestamp: new Date().toISOString()
  };

  if (
    !hasRecentAction(
      patientId,
      "ESCALATION",
      reason
    )
  ) {
    addAction(patientId, action);
  }

  return action;
}

export async function sendGentleNudge(
  patientId: string,
  message: string,
  dataCitations: any[]
) {
  const action = {
    type: "GENTLE_NUDGE",
    message,
    dataCitations,
    timestamp: new Date().toISOString()
  };

  if (
    !hasRecentAction(
      patientId,
      "GENTLE_NUDGE",
      message
    )
  ) {
    addAction(patientId, action);
  }

  return action;
}