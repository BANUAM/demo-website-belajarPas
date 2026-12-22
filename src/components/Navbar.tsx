"use client";

import { BookOpenCheck, Users } from "lucide-react";

interface NavbarProps {
  totalParticipants: number;
  onLogoClick?: () => void;
}

export function Navbar({ totalParticipants, onLogoClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onLogoClick}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 transition-transform group-hover:scale-105">
            <BookOpenCheck className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">
                belajar<span className="text-indigo-600">Pas</span>
              </span>
              <span className="hidden rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 sm:inline-block">
                SMA &amp; Mahasiswa
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Temukan strategi belajar yang klik sama kamu
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
          <Users className="h-3.5 w-3.5 text-indigo-600" />
          <span>
            <strong className="font-bold text-slate-900">
              {totalParticipants.toLocaleString("id-ID")}+
            </strong>{" "}
            <span className="hidden sm:inline">pelajar ikut tes</span>
          </span>
        </div>
      </div>
    </header>
  );
}
