import { NextResponse } from "next/server";
import { runAssessment } from "@/lib/agentOrchestrator";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await runAssessment(
      body.patientId,
      body.day
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Simulation failed",
      },
      {
        status: 500,
      }
    );
  }
}