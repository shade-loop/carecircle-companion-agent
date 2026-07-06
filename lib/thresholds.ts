export const THRESHOLDS = {
  GLUCOSE_HIGH: 250,
  MED_ADHERENCE_CRITICAL: 45,
  CAREGIVER_FATIGUE_CRITICAL: 9,

  RAPID_WEIGHT_GAIN_48H: 5,
  CAREGIVER_FATIGUE_NUDGE: 5
};

export type Citation = {
  metric: string;
  value: number | string;
  date: string;
  threshold: number | string;
};

export type AgentAction =
  | "NO_ACTION"
  | "GENTLE_NUDGE"
  | "ESCALATION";

export function shouldEscalateEleanor(day: {
  blood_glucose: number;
  med_adherence: number;
  fatigue: number;
}) {
return (
  day.blood_glucose >= THRESHOLDS.GLUCOSE_HIGH ||
  day.med_adherence <= THRESHOLDS.MED_ADHERENCE_CRITICAL ||
  day.fatigue >= THRESHOLDS.CAREGIVER_FATIGUE_CRITICAL
);
}

export function shouldEscalateArthur(
  currentWeight: number,
  weight48HoursAgo: number,
  shortnessOfBreath: boolean
) {
  const gain = currentWeight - weight48HoursAgo;

  return (
    gain >= THRESHOLDS.RAPID_WEIGHT_GAIN_48H ||
    shortnessOfBreath
  );
}

export function shouldNudgeClara(fatigue: number) {
  return fatigue >= THRESHOLDS.CAREGIVER_FATIGUE_NUDGE;
}