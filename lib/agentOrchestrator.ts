import patients from "@/data/patients.json";

import {
  shouldEscalateEleanor,
  shouldEscalateArthur,
  shouldNudgeClara
} from "./thresholds";

import {
  sendEscalationAlert,
  sendGentleNudge
} from "./agentTools";

export async function runAssessment(
  patientId: string,
  dayNumber: number
) {
  const patient = patients.patients.find(
    (p) => p.id === patientId
  );

  if (!patient) {
    throw new Error("Patient not found");
  }

  const day = patient.days.find(
    (d: any) => d.day === dayNumber
  );

  if (!day) {
    throw new Error("Day not found");
  }

  // Eleanor

  if (patientId === "eleanor") {
    const eleanorDay = day as any;

    if (shouldEscalateEleanor(eleanorDay)) {
      return await sendEscalationAlert(
        patientId,
        "Medication adherence decline, elevated glucose, and caregiver fatigue.",
        [
          {
            metric: "blood_glucose",
            value: eleanorDay.blood_glucose,
            threshold: 250,
            date: `Day ${eleanorDay.day}`,
          },
          {
            metric: "med_adherence",
            value: eleanorDay.med_adherence,
            threshold: 50,
            date: `Day ${eleanorDay.day}`,
          },
          {
            metric: "caregiver_fatigue",
            value: eleanorDay.fatigue,
            threshold: 8,
            date: `Day ${eleanorDay.day}`,
          },
        ]
      );
    }
  }

  // Arthur

  if (patientId === "arthur") {
    const arthurDay = day as any;

    const twoDaysAgo =
      (patient.days.find(
        (d: any) => d.day === dayNumber - 2
      ) as any) || arthurDay;

    if (
      shouldEscalateArthur(
        arthurDay.weight_lbs,
        twoDaysAgo.weight_lbs,
        arthurDay.shortness_of_breath
      )
    ) {
      return await sendEscalationAlert(
        patientId,
        "Rapid weight gain and breathing difficulties.",
        [
          {
            metric: "weight_lbs",
            value: arthurDay.weight_lbs,
            threshold: "+5 lbs / 48h",
            date: `Day ${arthurDay.day}`,
          },
          {
            metric: "shortness_of_breath",
            value: arthurDay.shortness_of_breath,
            threshold: true,
            date: `Day ${arthurDay.day}`,
          },
        ]
      );
    }
  }

  // Clara

  if (patientId === "clara") {
    const claraDay = day as any;

    if (shouldNudgeClara(claraDay.fatigue)) {
      return await sendGentleNudge(
        patientId,
        "Caregiver may benefit from taking a short break and prioritizing rest.",
        [
          {
            metric: "caregiver_fatigue",
            value: claraDay.fatigue,
            threshold: 5,
            date: `Day ${claraDay.day}`,
          },
        ]
      );
    }
  }

  return {
    action: "NO_ACTION",
    citations: [],
  };
}