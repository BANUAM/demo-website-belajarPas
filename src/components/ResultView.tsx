"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import { QuizResult } from "@/types/quiz";

interface ResultViewProps {
  result: QuizResult;
  onRetake: () => void;
}

const BAR_COLORS: Record<string, string> = {
  visual: "bg-indigo-600",
  auditori: "bg-sky-500",
  kinestetik: "bg-orange-500",
  analitis: "bg-emerald-500",
};

export function ResultView({ result, onRetake }: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const { primaryPersona, secondaryPersona, breakdown } = result;

  const handleCopySummary = async () => {
    const summaryText = [
      `Hasil Kuis Gaya Belajar belajarPas`,
      `Nama: ${result.name} (${result.educationLevel})`,
      `Tipe Utama: ${primaryPersona.title} — ${primaryPersona.subtitle} (${result.matchPercentage}% Match)`,
      `Kombinasi Sekunder: ${secondaryPersona.title}`,
      ``,
      `Tips Cepat buat ${result.name}:`,
      ...primaryPersona.tips.slice(0, 3).map((tip, idx) => `${idx + 1}. ${tip}`),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Hero Persona Card */}
      <section
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${primaryPersona.accentBg} p-6 text-white shadow-xl sm:p-8`}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-black/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {primaryPersona.badge}
              </span>
              <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-medium">
                {result.name} &bull; {result.educationLevel}
              </span>
            </div>

            <div>
              <p className="text-sm font-medium text-white/85">
                Gaya Belajar Paling Pas Buatmu:
              </p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {primaryPersona.title}
              </h1>
              <p className="text-base font-semibold text-white/90">
                &ldquo;{primaryPersona.subtitle}&rdquo;
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
              {primaryPersona.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-row items-center gap-3 rounded-2xl bg-white/15 px-5 py-4 backdrop-blur-md sm:flex-col sm:text-center">
            <span className="font-mono text-3xl font-extrabold sm:text-4xl">
              {result.matchPercentage}%
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-white/85">
              Skor Kecocokan
            </span>
          </div>
        </div>
      </section>

      {/* Breakdown + Strengths Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* 4-Style Breakdown */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-slate-900">
            Komposisi Gaya Belajarmu
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Berdasarkan 8 jawaban yang kamu pilih
          </p>

          <div className="mt-5 space-y-4">
            {breakdown.map((item) => (
              <div key={item.style} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-600">
                    {item.percentage}% ({item.count}/8)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      BAR_COLORS[item.style] ?? "bg-indigo-600"
                    }`}
                    style={{ width: `${Math.max(item.percentage, 6)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-600">
            <span className="font-semibold text-slate-800">
              Kombinasi Sekunder:
            </span>{" "}
            Kamu juga punya kecenderungan{" "}
            <strong className="text-indigo-600">
              {secondaryPersona.title}
            </strong>{" "}
            ({secondaryPersona.subtitle}).
          </div>
        </section>

        {/* Strengths & Recommended Tools */}
        <section className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Kekuatan Utama Kamu
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Modal andalan buat hadapi tugas &amp; ujian
            </p>

            <ul className="mt-4 space-y-3">
              {primaryPersona.strengths.map((strength, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Wrench className="h-3.5 w-3.5 text-indigo-600" />
              Rekomendasi Tools Belajar
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {primaryPersona.recommendedTools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-1.5 text-xs font-semibold text-indigo-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Actionable Short Tips */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Tips Singkat Biar Belajarmu Makin Maksimal
            </h2>
            <p className="text-xs text-slate-500">
              Langsung praktikkan 4 langkah ini di sesi belajar berikutnya
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {primaryPersona.tips.map((tip, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-mono text-xs font-bold text-white">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-slate-700">{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Actions */}
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-center text-xs text-slate-500 sm:text-left">
          Hasil tercatat untuk <span className="font-medium">{result.email}</span>{" "}
          (ID: <span className="font-mono">{result.submissionId}</span>)
        </p>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Ringkasan Disalin!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-indigo-600" />
                Salin Ringkasan Hasil
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Kuis
          </button>
        </div>
      </div>
    </div>
  );
}
