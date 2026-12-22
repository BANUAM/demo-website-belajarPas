import { EducationLevel, LearningStyleId, QuizSubmissionRecord } from "@/types/quiz";

// In-memory dummy database seeded with sample student submissions
const dummySubmissions: QuizSubmissionRecord[] = [
  {
    id: "sub-1001",
    name: "Nadia Putri",
    email: "nadia.putri@example.com",
    educationLevel: "SMA",
    answers: {
      1: "q1-a",
      2: "q2-a",
      3: "q3-a",
      4: "q4-a",
      5: "q5-a",
      6: "q6-a",
      7: "q7-a",
      8: "q8-a",
    },
    primaryStyle: "visual",
    createdAt: "2026-12-20T09:15:00.000Z",
  },
  {
    id: "sub-1002",
    name: "Rizky Pratama",
    email: "rizky.pratama@example.com",
    educationLevel: "Mahasiswa",
    answers: {
      1: "q1-c",
      2: "q2-c",
      3: "q3-c",
      4: "q4-c",
      5: "q5-c",
      6: "q6-c",
      7: "q7-c",
      8: "q8-c",
    },
    primaryStyle: "kinestetik",
    createdAt: "2026-12-21T14:30:00.000Z",
  },
  {
    id: "sub-1003",
    name: "Alya Rahma",
    email: "alya.rahma@example.com",
    educationLevel: "Mahasiswa",
    answers: {
      1: "q1-d",
      2: "q2-d",
      3: "q3-d",
      4: "q4-d",
      5: "q5-d",
      6: "q6-d",
      7: "q7-d",
      8: "q8-d",
    },
    primaryStyle: "analitis",
    createdAt: "2026-12-21T19:45:00.000Z",
  },
];

export function saveSubmission(data: {
  name: string;
  email: string;
  educationLevel: EducationLevel;
  answers: Record<number, string>;
  primaryStyle: LearningStyleId;
}): QuizSubmissionRecord {
  const record: QuizSubmissionRecord = {
    id: `sub-${Date.now()}`,
    name: data.name,
    email: data.email,
    educationLevel: data.educationLevel,
    answers: data.answers,
    primaryStyle: data.primaryStyle,
    createdAt: new Date().toISOString(),
  };

  dummySubmissions.unshift(record);
  return record;
}

export function getSubmissions(): QuizSubmissionRecord[] {
  return dummySubmissions;
}

export function getTotalParticipants(): number {
  // Base dummy count + live session submissions
  return 1240 + dummySubmissions.length;
}
