"use client";

import { useState } from "react";
import { Check, Copy, Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { QuizResult } from "@/types/quiz";

interface ResultViewProps {
  result: QuizResult;
  onRetake: () => void;
}

const BAR_COLORS: Record<string, string> = {
  visual: "bg-indigo-600 dark:bg-indigo-500",
  auditori: "bg-sky-500 dark:bg-sky-400",
  kinestetik: "bg-orange-500 dark:bg-orange-400",
};

export function ResultView({ result, onRetake }: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const { primaryPersona, breakdown } = result;

  const handleCopySummary = async () => {
    const summaryText = [
      `Hasil Kuis Gaya Belajar belajarPas`,
      `Nama: ${result.name}`,
      `Gaya Belajar: ${primaryPersona.title} — ${primaryPersona.subtitle} (${result.matchPercentage}% Match)`,
      ``,
      `Tips Singkat:`,
      ...primaryPersona.tips.map((tip, idx) => `${idx + 1}. ${tip}`),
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
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${primaryPersona.accentBg} p-6 text-white shadow-xl dark:shadow-black/50 sm:p-8`}
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-black/15 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                {primaryPersona.badge}
              </span>
              <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-medium">
                Halo, {result.name}!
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
              Kecocokan
            </span>
          </div>
        </div>
      </section>

      {/* Breakdown 3 Gaya Belajar */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900/95">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Komposisi Gaya Belajarmu
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Berdasarkan 8 jawaban yang kamu pilih
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {breakdown.map((item) => (
            <div
              key={item.style}
              className="space-y-2 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  {item.label}
                </span>
                <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                  {item.percentage}% ({item.count}/8)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-700/80">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    BAR_COLORS[item.style] ?? "bg-indigo-600"
                  }`}
                  style={{ width: `${Math.max(item.percentage, 8)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tips Singkat */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900/95 sm:p-7">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Tips Singkat Biar Belajarmu Makin Maksimal
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Langsung coba praktikkan langkah ini di sesi belajar berikutnya
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {primaryPersona.tips.map((tip, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-indigo-500/40 dark:hover:bg-indigo-950/30"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 font-mono text-xs font-bold text-white dark:bg-indigo-500">
                {index + 1}
              </span>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {tip}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Actions */}
      <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-center text-xs text-slate-500 dark:text-slate-400 sm:text-left">
          Ditampilkan untuk{" "}
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            {result.name}
          </span>{" "}
          ({result.email})
        </p>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-indigo-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-slate-800"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Ringkasan Disalin!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                Salin Ringkasan
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700 dark:bg-indigo-500 dark:shadow-indigo-950/60 dark:hover:bg-indigo-400"
          >
            <RotateCcw className="h-4 w-4" />
            Ulangi Kuis
          </button>
        </div>
      </div>
    </div>
  );
}
