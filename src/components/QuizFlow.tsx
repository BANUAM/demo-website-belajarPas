"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Headphones,
  Loader2,
  Mail,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import { QuizQuestion, QuizResult } from "@/types/quiz";
import { Navbar } from "./Navbar";
import { ResultView } from "./ResultView";

type FlowStep = "intro" | "quiz" | "lead-form" | "result";

const OPTION_LETTERS = ["A", "B", "C"];

const PERSONA_PREVIEWS = [
  {
    title: "Visual",
    tag: "Diagram, Warna & Mind Map",
    icon: Compass,
    color:
      "text-indigo-600 bg-indigo-50 border-indigo-100 dark:text-indigo-300 dark:bg-indigo-950/60 dark:border-indigo-800/60",
  },
  {
    title: "Auditori",
    tag: "Diskusi, Suara & Cerita",
    icon: Headphones,
    color:
      "text-sky-600 bg-sky-50 border-sky-100 dark:text-sky-300 dark:bg-sky-950/60 dark:border-sky-800/60",
  },
  {
    title: "Kinestetik",
    tag: "Praktik Langsung & Latihan",
    icon: Wrench,
    color:
      "text-orange-600 bg-orange-50 border-orange-100 dark:text-orange-300 dark:bg-orange-950/60 dark:border-orange-800/60",
  },
];

export function QuizFlow() {
  const [step, setStep] = useState<FlowStep>("intro");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState<boolean>(true);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Dummy form state (filled before showing results, no database storage)
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    let active = true;
    async function loadQuiz() {
      try {
        const res = await fetch("/api/quiz");
        if (!res.ok) throw new Error("Gagal memuat kuis");
        const data = await res.json();
        if (active) {
          setQuestions(data.questions ?? []);
        }
      } catch {
        // Keep empty state gracefully if fetch fails
      } finally {
        if (active) setIsLoadingQuiz(false);
      }
    }
    loadQuiz();
    return () => {
      active = false;
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPercent =
    questions.length > 0
      ? Math.round(((currentIndex + 1) / questions.length) * 100)
      : 0;

  const handleSelectOption = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((idx) => idx + 1);
      } else {
        setStep("lead-form");
      }
    }, 200);
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError("Yuk isi nama lengkapmu dulu (minimal 2 karakter).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Format emailnya belum pas nih. Contoh: nama@email.com");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          answers,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error ?? "Gagal memproses hasil kuis.");
        return;
      }

      setResult(data as QuizResult);
      setStep("result");
    } catch {
      setFormError("Koneksi bermasalah. Coba kirim ulang sebentar lagi ya.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setFormError("");
    setStep("intro");
  };

  return (
    <div className="flex min-h-screen flex-col bg-dot-pattern">
      <Navbar onLogoClick={handleReset} />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-8 sm:px-6 sm:py-12">
        {/* STEP 1: INTRO */}
        {step === "intro" && (
          <div className="space-y-8">
            <section className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/40 sm:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-100/80 blur-3xl dark:bg-indigo-900/30" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-cyan-100/70 blur-3xl dark:bg-cyan-900/20" />

              <div className="relative z-10 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 dark:border-indigo-800/70 dark:bg-indigo-950/70 dark:text-indigo-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Kuis Gaya Belajar untuk Siswa SMA &amp; Mahasiswa
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
                    Belajar udah lama, tapi kok{" "}
                    <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
                      nggak nyantol?
                    </span>
                  </h1>
                  <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
                    Bisa jadi{" "}
                    <strong className="font-semibold text-slate-800 dark:text-slate-100">
                      metode belajarmu aja yang belum pas
                    </strong>
                    . Jawab 8 pertanyaan singkat ini buat tahu apakah kamu tipe{" "}
                    <strong className="text-slate-800 dark:text-slate-100">
                      Visual
                    </strong>
                    ,{" "}
                    <strong className="text-slate-800 dark:text-slate-100">
                      Auditori
                    </strong>
                    , atau{" "}
                    <strong className="text-slate-800 dark:text-slate-100">
                      Kinestetik
                    </strong>
                    , lengkap dengan tips singkatnya!
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-600 dark:text-slate-300 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800/90">
                    <Brain className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    8 Pertanyaan Singkat
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800/90">
                    <Clock className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                    Cuma ~2 Menit
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-2 dark:bg-slate-800/90">
                    <GraduationCap className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    Tanpa Login
                  </span>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    disabled={isLoadingQuiz || questions.length === 0}
                    onClick={() => setStep("quiz")}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl bg-indigo-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-500 dark:shadow-indigo-950/60 dark:hover:bg-indigo-400 sm:w-auto"
                  >
                    {isLoadingQuiz ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Menyiapkan Pertanyaan...
                      </>
                    ) : (
                      <>
                        Mulai Kuis Sekarang
                        <ArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* 3 Persona Preview Grid */}
            <section className="space-y-3">
              <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3 Tipe Gaya Belajar
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {PERSONA_PREVIEWS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
                    >
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border ${item.color}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.tag}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* STEP 2: 8-QUESTION QUIZ */}
        {step === "quiz" && currentQuestion && (
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition-colors dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/40 sm:p-8">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                  {currentQuestion.category}
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  Pertanyaan {currentIndex + 1} / {questions.length}
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-300 dark:from-indigo-500 dark:to-violet-400"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="mt-7">
              <h2 className="text-xl font-bold leading-snug text-slate-900 dark:text-slate-50 sm:text-2xl">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      handleSelectOption(currentQuestion.id, option.id)
                    }
                    className={`group flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-600/20 dark:border-indigo-400 dark:bg-indigo-950/60 dark:ring-indigo-400/20"
                        : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800/70"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-indigo-600 text-white dark:bg-indigo-500"
                          : "bg-slate-100 text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:group-hover:bg-indigo-950 dark:group-hover:text-indigo-300"
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span className="flex-1 text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-200 sm:text-base">
                      {option.label}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  if (currentIndex === 0) {
                    setStep("intro");
                  } else {
                    setCurrentIndex((idx) => idx - 1);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <ArrowLeft className="h-4 w-4" />
                {currentIndex === 0 ? "Beranda" : "Sebelumnya"}
              </button>

              {answers[currentQuestion.id] && (
                <button
                  type="button"
                  onClick={() => {
                    if (currentIndex < questions.length - 1) {
                      setCurrentIndex((idx) => idx + 1);
                    } else {
                      setStep("lead-form");
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  {currentIndex === questions.length - 1
                    ? "Lanjut ke Form"
                    : "Selanjutnya"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </section>
        )}

        {/* STEP 3: DUMMY NAME & EMAIL FORM (BEFORE RESULT) */}
        {step === "lead-form" && (
          <section className="mx-auto w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 transition-colors dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-black/40 sm:p-8">
            <div className="space-y-2 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {answeredCount} dari {questions.length} Pertanyaan Selesai!
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 sm:text-3xl">
                Isi nama &amp; email untuk lihat hasil
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Isian ini hanya untuk menampilkan hasil gaya belajarmu di layar
                berikutnya.
              </p>
            </div>

            <form onSubmit={handleLeadSubmit} className="mt-7 space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="lead-name"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Nama
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Putri"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-800 dark:focus:ring-indigo-400/15"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="lead-email"
                  className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Contoh: nadia@email.com"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-800 dark:focus:ring-indigo-400/15"
                  />
                </div>
              </div>

              {formError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/60 dark:text-rose-300">
                  {formError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep("quiz")}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Cek Jawaban
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-65 dark:bg-indigo-500 dark:shadow-indigo-950/60 dark:hover:bg-indigo-400"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Menghitung Hasilmu...
                    </>
                  ) : (
                    <>
                      Lihat Hasil &amp; Tips Singkat
                      <Sparkles className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* STEP 4: RESULT & SHORT TIPS */}
        {step === "result" && result && (
          <ResultView result={result} onRetake={handleReset} />
        )}
      </main>

      <footer className="border-t border-slate-200/70 bg-white/70 py-4 text-center text-xs text-slate-500 transition-colors dark:border-slate-800/80 dark:bg-slate-950/70 dark:text-slate-400">
        &copy; {new Date().getFullYear()}{" "}
        <strong className="text-slate-700 dark:text-slate-200">
          belajarPas
        </strong>{" "}
        &bull; Kuis gaya belajar untuk siswa SMA &amp; mahasiswa.
      </footer>
    </div>
  );
}
