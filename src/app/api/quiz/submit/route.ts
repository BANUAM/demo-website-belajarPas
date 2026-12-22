import { NextRequest, NextResponse } from "next/server";
import {
  LEARNING_PERSONAS,
  QUIZ_QUESTIONS,
  STYLE_LABELS,
} from "@/data/quizData";
import { saveSubmission } from "@/data/dummyDb";
import {
  EducationLevel,
  LearningStyleId,
  QuizResult,
  StyleBreakdown,
} from "@/types/quiz";

interface SubmitPayload {
  name?: string;
  email?: string;
  educationLevel?: EducationLevel;
  answers?: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SubmitPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const educationLevel: EducationLevel =
      body.educationLevel === "Mahasiswa" ? "Mahasiswa" : "SMA";
    const answers = body.answers ?? {};

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Nama lengkap minimal 2 karakter ya." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Format email belum valid. Contoh: kamu@email.com" },
        { status: 400 }
      );
    }

    const counts: Record<LearningStyleId, number> = {
      visual: 0,
      auditori: 0,
      kinestetik: 0,
      analitis: 0,
    };

    const normalizedAnswers: Record<number, string> = {};

    for (const question of QUIZ_QUESTIONS) {
      const selectedOptionId = answers[String(question.id)];
      if (!selectedOptionId) {
        return NextResponse.json(
          { error: `Pertanyaan nomor ${question.id} belum dijawab.` },
          { status: 400 }
        );
      }

      const matchedOption = question.options.find(
        (opt) => opt.id === selectedOptionId
      );

      if (!matchedOption) {
        return NextResponse.json(
          { error: `Pilihan untuk pertanyaan ${question.id} tidak valid.` },
          { status: 400 }
        );
      }

      normalizedAnswers[question.id] = selectedOptionId;
      counts[matchedOption.style] += 1;
    }

    const totalQuestions = QUIZ_QUESTIONS.length;
    const sortedStyles = (Object.keys(counts) as LearningStyleId[]).sort(
      (a, b) => counts[b] - counts[a]
    );

    const primaryStyle = sortedStyles[0];
    const secondaryStyle = sortedStyles[1];

    const breakdown: StyleBreakdown[] = sortedStyles.map((style) => ({
      style,
      label: STYLE_LABELS[style],
      count: counts[style],
      percentage: Math.round((counts[style] / totalQuestions) * 100),
    }));

    // Match percentage feels encouraging and reflects dominance + consistency
    const topCount = counts[primaryStyle];
    const matchPercentage = Math.min(98, Math.round(68 + (topCount / totalQuestions) * 30));

    const saved = saveSubmission({
      name,
      email,
      educationLevel,
      answers: normalizedAnswers,
      primaryStyle,
    });

    const result: QuizResult = {
      submissionId: saved.id,
      name: saved.name,
      email: saved.email,
      educationLevel: saved.educationLevel,
      primaryPersona: LEARNING_PERSONAS[primaryStyle],
      secondaryPersona: LEARNING_PERSONAS[secondaryStyle],
      matchPercentage,
      breakdown,
      createdAt: saved.createdAt,
    };

    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses jawabanmu." },
      { status: 500 }
    );
  }
}
