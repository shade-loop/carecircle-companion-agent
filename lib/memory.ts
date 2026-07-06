import fs from "fs";
import path from "path";

const memoryPath = path.join(
  process.cwd(),
  "data",
  "memory.json"
);

export function getMemory() {
  const raw = fs.readFileSync(
    memoryPath,
    "utf-8"
  );

  return JSON.parse(raw);
}

export function saveMemory(
  memory: any
) {
  fs.writeFileSync(
    memoryPath,
    JSON.stringify(memory, null, 2),
    "utf-8"
  );
}

export function addAction(
  patientId: string,
  action: any
) {
  const memory = getMemory();

  memory.patients[
    patientId
  ].past_actions_taken.push(action);

  saveMemory(memory);
}

export function getPatientMemory(
  patientId: string
) {
  const memory = getMemory();

  return memory.patients[patientId];
}

export function hasRecentAction(
  patientId: string,
  actionType: string,
  reason: string
) {
  const memory = getMemory();

  const actions =
    memory.patients?.[patientId]
      ?.past_actions_taken || [];

  return actions.some(
    (action: any) =>
      action.type === actionType &&
      (
        action.reason === reason ||
        action.message === reason
      )
  );
}