"use client";

import patients from "@/data/patients.json";
import { useEffect, useState } from "react";

export default function Home() {
  const [patientId, setPatientId] = useState("eleanor");
  const [day, setDay] = useState(18);
  const [result, setResult] = useState<any>(null);
  const [memory, setMemory] = useState<any>(null);
  const [chatMessage, setChatMessage] = useState("");
const [chatResponse, setChatResponse] = useState("");

  const currentPatient = patients.patients.find(
    (p) => p.id === patientId
  );

  const currentDay = currentPatient?.days.find(
    (d: any) => d.day === day
  );

  async function runSimulation() {
    const res = await fetch("/api/simulate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        patientId,
        day,
      }),
    });

    const data = await res.json();

setResult(data);

await loadMemory();
  }

  async function loadMemory() {
    const res = await fetch("/api/memory");
    const data = await res.json();

    setMemory(data);
  }
async function sendChat() {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: chatMessage,
      patientId,
    }),
  });

  const data = await res.json();

  setChatResponse(data.response);
}

  useEffect(() => {
    runSimulation();
  }, [patientId, day]);

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mb-8">
  <h1 className="text-5xl font-bold">
    CareCircle Companion Agent
  </h1>

  <p className="text-zinc-400 mt-2">
    Proactive AI support for patients,
    caregivers, and families.
  </p>
</div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN */}

        <div className="space-y-6">
            {/* Patient Info */}

<div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">
  <h2 className="text-xl font-bold">
    {currentPatient?.name}
  </h2>

  <p className="text-zinc-400">
    Age: {currentPatient?.age}
  </p>

  <p className="text-zinc-400">
    Caregiver: {currentPatient?.caregiver}
  </p>

  <p className="text-zinc-400">
    {currentPatient?.condition}
  </p>
</div>

{/* Current Metrics */}
          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">
            <label className="block mb-2 font-semibold">
              Patient
            </label>

            <select
              value={patientId}
              onChange={(e) =>
                setPatientId(e.target.value)
              }
              className="bg-zinc-900 border border-zinc-700 text-white p-2 rounded w-full"
            >
              <option value="eleanor">
                Eleanor Vance
              </option>

              <option value="arthur">
                Arthur Pendelton
              </option>

              <option value="clara">
                Clara Barton
              </option>
            </select>
          </div>

          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">
            <label className="block mb-2 font-semibold">
              Day: {day}
            </label>

            <input
              type="range"
              min="1"
              max="21"
              value={day}
              onChange={(e) =>
                setDay(Number(e.target.value))
              }
              className="w-full"
            />
          </div>

          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Current Metrics
            </h2>

            {patientId === "eleanor" && currentDay && (
  <div className="space-y-2">
    <p>
      Blood Glucose: {(currentDay as any).blood_glucose}
      {" "}
      {(currentDay as any).blood_glucose >= 250
        ? "🔺"
        : "🟢"}
    </p>

    <p>
      Medication Adherence: {(currentDay as any).med_adherence}%
      {" "}
      {(currentDay as any).med_adherence <= 50
        ? "🔻"
        : "🟢"}
    </p>

    <p>
      Caregiver Fatigue: {(currentDay as any).fatigue}/10
      {" "}
      {(currentDay as any).fatigue >= 8
        ? "🔺"
        : "🟢"}
    </p>
  </div>
)}

            {patientId === "arthur" && currentDay && (
  <div className="space-y-2">
    <p>
      Weight: {(currentDay as any).weight_lbs} lbs
      {" "}
      {Number((currentDay as any).weight_lbs) >= 185
        ? "🔺"
        : "🟢"}
    </p>

    <p>
      Shortness of Breath:
      {" "}
      {(currentDay as any).shortness_of_breath
        ? "Yes ⚠️"
        : "No 🟢"}
    </p>

    <p>
      Caregiver Fatigue:
      {" "}
      {(currentDay as any).fatigue}/10
    </p>
  </div>
)}

            {patientId === "clara" && currentDay && (
  <div className="space-y-2">
    <p>
      Mobility Score:
      {" "}
      {(currentDay as any).mobility_score}
    </p>

    <p>
      Pain Score:
      {" "}
      {(currentDay as any).pain_score}
    </p>

    <p>
      Caregiver Fatigue:
      {" "}
      {(currentDay as any).fatigue}/10
      {" "}
      {(currentDay as any).fatigue >= 5
        ? "⚠️"
        : "🟢"}
    </p>
  </div>
)}
          </div>
        </div>

        {/* CENTER COLUMN */}

        <div>
          {result && (
            <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">

              <div
                className={`p-4 rounded-lg mb-4 text-2xl font-bold ${
                  result.type === "ESCALATION"
                    ? "bg-red-900 border border-red-500"
                    : result.type === "GENTLE_NUDGE"
                    ? "bg-yellow-900 border border-yellow-500"
                    : "bg-green-900 border border-green-500"
                }`}
              >
                {result.type === "ESCALATION"
                  ? "🚨 ESCALATION"
                  : result.type === "GENTLE_NUDGE"
                  ? "⚠️ GENTLE NUDGE"
                  : "✅ NO ACTION"}
              </div>

              {result.reason && (
                <div className="text-lg mb-4">
                  {result.reason}
                </div>
              )}

              <div className="space-y-3">
                {result.dataCitations?.map(
                  (citation: any, index: number) => (
                    <div
                      key={index}
                      className="border border-zinc-700 p-3 rounded"
                    >
                      <div className="flex justify-between">
  <span className="font-semibold">
    {citation.metric}
  </span>

  <span className="text-red-400">
    {String(citation.value)}
  </span>
</div>

<div className="text-sm text-zinc-400 mt-2">
  Threshold: {String(citation.threshold)}
</div>

<div className="text-sm text-zinc-500">
  {citation.date}
</div>
                    </div>
                  )
                )}
              </div>
<div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg mt-6">
  <h2 className="text-xl font-bold mb-4">
    Family Chat
  </h2>

  <textarea
    value={chatMessage}
    onChange={(e) =>
      setChatMessage(e.target.value)
    }
    className="w-full bg-zinc-900 border border-zinc-700 rounded p-2"
    rows={3}
    placeholder="How is Mom doing?"
  />

  <div className="flex flex-wrap gap-2 mt-3">
  <button
    onClick={() =>
      setChatMessage("How is Mom doing?")
    }
    className="px-3 py-1 bg-zinc-800 rounded"
  >
    How is Mom doing?
  </button>

  <button
    onClick={() =>
      setChatMessage("Is the caregiver okay?")
    }
    className="px-3 py-1 bg-zinc-800 rounded"
  >
    Is the caregiver okay?
  </button>

  <button
    onClick={() =>
      setChatMessage("What concerns you most?")
    }
    className="px-3 py-1 bg-zinc-800 rounded"
  >
    What concerns you most?
  </button>
</div>

  <button
    onClick={sendChat}
    className="mt-3 px-4 py-2 bg-blue-600 rounded"
  >
    Ask Agent
  </button>

  {chatResponse && (
    <div className="mt-4 bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4">
  {chatResponse}
</div>
  )}
</div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}

        <div>
          <div className="bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Memory Timeline
            </h2>

            {memory?.patients?.[patientId]
              ?.past_actions_taken?.length === 0 && (
              <p className="text-zinc-400">
                No actions recorded yet.
              </p>
            )}

            <div className="max-h-[600px] overflow-y-auto pr-2">
  {memory?.patients?.[
    patientId
  ]?.past_actions_taken
    ?.slice()
    .reverse()
    .map((action: any, index: number) => (
      <div
        key={index}
        className="border border-zinc-700 rounded p-3 mb-3"
      >
        <div
          className={`font-bold ${
            action.type === "ESCALATION"
              ? "text-red-400"
              : "text-yellow-400"
          }`}
        >
          {action.type === "ESCALATION"
            ? "🚨 ESCALATION"
            : "⚠️ GENTLE NUDGE"}
        </div>

        <div className="text-xs text-zinc-400">
          {new Date(
            action.timestamp
          ).toLocaleString()}
        </div>

        <div className="mt-2">
          {action.reason || action.message}
        </div>
      </div>
    ))}
</div>
          </div>
        </div>

      </div>
      <div className="mt-10 text-center text-zinc-500 text-sm">
  Built with Gemini 2.5 Flash • Kaggle AI Agents Capstone 2026
</div>
    </main>
  );
}
