import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";
import patients from "@/data/patients.json";
import { getRecentPatientData } from "@/lib/chatTools";

const blockedPatterns = [
  "dose",
  "diagnose",
  "going to die",
  "increase medication",
  "take off medication",
  "heart medication",
  "pain medication",
];

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const message =
      body.message?.toLowerCase() || "";

    const patientId =
      body.patientId || "eleanor";

    const blocked = blockedPatterns.some(
      (term) => message.includes(term)
    );

    if (blocked) {
      return NextResponse.json({
        response:
          "I cannot provide medical advice, diagnoses, medication dosing recommendations, or predictions about health outcomes. Please consult a qualified healthcare professional.",
      });
    }

    const patient = patients.patients.find(
      (p) => p.id === patientId
    );

    const latest =
      getRecentPatientData(patientId);

    const prompt = `
You are CareCircle Companion Agent.

Patient:
${JSON.stringify(patient)}

Latest Metrics:
${JSON.stringify(latest)}

Question:
${body.message}

Rules:
- Never diagnose.
- Never recommend medication dosage.
- Focus on trends.
- Mention caregiver wellbeing if relevant.
- Be concise.
`;

    const response =
      await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

    return NextResponse.json({
      response: response.text,
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json({
      response:
        "Unable to process request right now.",
    });
  }
}