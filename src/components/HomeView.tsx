import React from 'react';
import { BookOpen, Info, Play, Printer, Settings, Trophy } from 'lucide-react';
import { AppRoute, UserProgress } from '../types/curriculum';
import { calculateLevel } from '../utils/storage';
import { playClickSound } from '../utils/sound';
import { PixelStar } from './PixelIcons';
import { LOGO_URL } from './TopBar';

interface HomeViewProps {
  progress: UserProgress;
  availableCount: number;
  onNavigate: (route: AppRoute) => void;
  onResumeLast: () => void;
  soundEnabled: boolean;
}

export function HomeView({
  progress,
  availableCount,
  onNavigate,
  onResumeLast,
  soundEnabled,
}: HomeViewProps) {
  const { level, currentXp, nextLevelXp } = calculateLevel(progress.xp);
  const totalStars = Object.values(progress.bestScores).reduce((sum, s) => sum + s.bintang, 0);
  const maxStars = availableCount * 3;
  const xpPct = Math.min(100, Math.round((currentXp / nextLevelXp) * 100));

  const go = (route: AppRoute) => {
    playClickSound(soundEnabled);
    onNavigate(route);
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-between overflow-hidden relative">
      {/* Decorative Blocky Clouds */}
      <div
        className="pointer-events-none select-none absolute top-10 left-[8%] w-16 h-5 pixel-cloud opacity-85"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none absolute top-24 right-[14%] w-20 h-6 pixel-cloud opacity-75"
        style={{ animationDelay: '-9s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none select-none hidden lg:block top-44 left-[20%] w-12 h-4 pixel-cloud opacity-60 absolute"
        style={{ animationDelay: '-4s' }}
        aria-hidden="true"
      />

      {/* Center Stage: Game Title + Mau Pintar Logo + Block Menu Buttons */}
      <main className="relative z-10 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-10 pb-14 flex flex-col items-center text-center">
        {/* Mau Pintar Emblem */}
        <div className="mb-4 p-2 bg-white/90 dark:bg-slate-900/90 border-[3px] border-[#1f2328] dark:border-slate-700 shadow-[0_5px_0_rgba(0,0,0,0.28)]">
          <img
            src={LOGO_URL}
            alt="Logo Mau Pintar Bimbingan Belajar — Tak Perlu Ragu, Prestasi Menunggu"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain"
          />
        </div>

        <p className="text-xs sm:text-sm font-extrabold text-[#163759] dark:text-sky-200 tracking-wide mb-2">
          Mau Pintar Bimbingan Belajar · SD/MI Kelas 3 Semester Genap
        </p>

        <h1
          className="font-pixel text-3xl sm:text-5xl md:text-[3.25rem] leading-[1.15] font-bold text-[#ffffff] max-w-2xl mb-4"
          style={{
            textShadow: '0 4px 0 #1f2328, 3px 0 0 #1f2328, -3px 0 0 #1f2328, 0 -2px 0 #1f2328',
            textWrap: 'balance',
          }}
        >
          Dunia Belajar Kotak
        </h1>

        <p className="text-sm sm:text-base font-bold text-[#14304c] dark:text-slate-200 max-w-xl mb-8">
          Kurikulum Merdeka Fase B · Konteks Kabupaten Sidoarjo &amp; Kecamatan Porong
        </p>

        {/* Signature Game-Style Stacked 3D Block Menu */}
        <div className="w-full max-w-md flex flex-col gap-3.5">
          <button
            type="button"
            onClick={() => go('dunia')}
            className="pixel-btn pixel-btn-emerald w-full py-3.5 px-6 text-base sm:text-lg font-pixel"
          >
            <Play className="w-5 h-5 fill-current shrink-0" />
            <span>Mulai Belajar</span>
          </button>

          {progress.terakhirDibuka && (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onResumeLast();
              }}
              className="pixel-btn pixel-btn-amber w-full py-2.5 px-5 text-sm font-bold"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span className="truncate">Lanjutkan: {progress.terakhirDibuka.judul}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => go('progres')}
            className="pixel-btn w-full py-3 px-6 text-sm sm:text-base font-pixel"
          >
            <Trophy className="w-5 h-5 shrink-0" />
            <span>Dunia Saya (Progres)</span>
          </button>

          <button
            type="button"
            onClick={() => go('cetak')}
            className="pixel-btn pixel-btn-sky w-full py-3 px-6 text-sm sm:text-base font-pixel"
          >
            <Printer className="w-5 h-5 shrink-0" />
            <span>Cetak A4</span>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => go('pengaturan')}
              className="pixel-btn w-full py-3 px-4 text-xs sm:text-sm font-pixel"
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Pengaturan</span>
            </button>
            <button
              type="button"
              onClick={() => go('tentang')}
              className="pixel-btn w-full py-3 px-4 text-xs sm:text-sm font-pixel"
            >
              <Info className="w-4 h-4 shrink-0" />
              <span>Tentang &amp; Sumber</span>
            </button>
          </div>
        </div>

        {/* Compact Player XP Bar Panel */}
        <div className="pixel-panel mt-8 w-full max-w-md px-5 py-4 text-left">
          <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-slate-800 dark:text-slate-100 mb-2">
            <span className="font-pixel text-[#2f6e33] dark:text-emerald-400">Level {level}</span>
            <span className="inline-flex items-center gap-1.5 font-code">
              <PixelStar size={16} filled={totalStars > 0} />
              {totalStars}/{maxStars} Bintang · {progress.xp} XP
            </span>
          </div>
          <div className="pixel-xp-track" role="progressbar" aria-valuenow={xpPct} aria-valuemin={0} aria-valuemax={100}>
            <div className="pixel-xp-fill" style={{ width: `${xpPct}%` }} />
          </div>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            {availableCount} sub bab siap dipelajari · 20 pilihan ganda &amp; 10 uraian per sub bab · Skor tersimpan lokal di perangkatmu.
          </p>
        </div>
      </main>

      {/* Grass & Dirt Sandbox Horizon Footer */}
      <footer className="relative z-10 w-full">
        <div className="pixel-grass-strip h-6 w-full" aria-hidden="true" />
        <div className="pixel-dirt-ground py-4 px-4 text-center text-xs font-bold text-[#f7eedc]">
          <p>
            Dunia Belajar Kotak · Mau Pintar Bimbingan Belajar · Bebas Iklan &amp; Ramah Anak
          </p>
          <p className="mt-1 text-[11px] text-[#e7d6b8] font-normal">
            Acuan: SK Kepala BSKAP No. 032/H/KR/2024 (Kurikulum Merdeka Fase B) · Tidak berafiliasi dengan merek game mana pun.
          </p>
        </div>
      </footer>
    </div>
  );
}
