import { NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@/data/quizData";
import { getTotalParticipants } from "@/data/dummyDb";

export async function GET() {
  return NextResponse.json({
    questions: QUIZ_QUESTIONS,
    totalParticipants: getTotalParticipants(),
  });
}
