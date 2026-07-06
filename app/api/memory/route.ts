import { NextResponse } from "next/server";
import memory from "@/data/memory.json";

export async function GET() {
  return NextResponse.json(memory);
}