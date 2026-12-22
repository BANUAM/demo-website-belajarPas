import { NextResponse } from "next/server";
import { getSubmissions, getTotalParticipants } from "@/data/dummyDb";

export async function GET() {
  const submissions = getSubmissions().slice(0, 10).map((item) => ({
    id: item.id,
    name: item.name,
    educationLevel: item.educationLevel,
    primaryStyle: item.primaryStyle,
    createdAt: item.createdAt,
  }));

  return NextResponse.json({
    totalParticipants: getTotalParticipants(),
    recentSubmissions: submissions,
  });
}
