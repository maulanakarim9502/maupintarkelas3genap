import React, { useState } from 'react';
import { ArrowLeft, BookOpen, RotateCcw, Trash2 } from 'lucide-react';
import { UserProgress } from '../types/curriculum';
import { kurikulumData, getAvailableSubBabCount } from '../data/loader';
import { calculateLevel } from '../utils/storage';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';
import { PixelChest, PixelStar, SubjectPixelIcon } from './PixelIcons';

interface ProgressViewProps {
  progress: UserProgress;
  soundEnabled: boolean;
  teacherPin: string;
  onBack: () => void;
  onJumpToSubBab: (subBabId: string) => void;
  onResetProgress: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ProgressView({
  progress,
  soundEnabled,
  teacherPin,
  onBack,
  onJumpToSubBab,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const { level, currentXp, nextLevelXp } = calculateLevel(progress.xp);
  const availableCount = getAvailableSubBabCount();
  const totalStars = Object.values(progress.bestScores).reduce((s, x) => s + x.bintang, 0);
  const maxStars = availableCount * 3;
  const quizDoneCount = Object.keys(progress.bestScores).length;
  const xpPct = Math.min(100, Math.round((currentXp / nextLevelXp) * 100));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onBack();
          }}
          className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            setConfirmReset(true);
          }}
          className="pixel-btn pixel-btn-rose px-3.5 py-2 text-xs sm:text-sm"
        >
          <Trash2 className="w-4 h-4" />
          <span>Hapus Progres Lokal</span>
        </button>
      </div>

      <div className="pixel-panel p-6 sm:p-8 space-y-8">
        {/* Player Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b-2 border-[#dfd9c8] dark:border-slate-700">
          <div className="flex items-center gap-4">
            <PixelChest size={56} />
            <div>
              <p className="text-xs font-bold text-[#2f6e33] dark:text-emerald-400 font-pixel">
                Dunia Saya · Tersimpan Lokal
              </p>
              <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
                Level {level}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                Total <strong className="font-code">{progress.xp} XP</strong> · Butuh{' '}
                <strong className="font-code">{nextLevelXp - currentXp} XP</strong> lagi untuk Level {level + 1}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-56">
            <div className="flex justify-between text-xs font-code font-bold text-slate-600 dark:text-slate-400 mb-1">
              <span>XP Level {level}</span>
              <span>
                {currentXp}/{nextLevelXp}
              </span>
            </div>
            <div className="pixel-xp-track">
              <div className="pixel-xp-fill" style={{ width: `${xpPct}%` }} />
            </div>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="pixel-slot p-4">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Bintang</p>
            <p className="mt-1 text-2xl font-extrabold font-code text-slate-900 dark:text-white flex items-center gap-1.5">
              <PixelStar size={22} filled={totalStars > 0} />
              {totalStars}/{maxStars}
            </p>
          </div>
          <div className="pixel-slot p-4">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Kuis Selesai</p>
            <p className="mt-1 text-2xl font-extrabold font-code text-slate-900 dark:text-white">
              {quizDoneCount}/{availableCount}
            </p>
          </div>
          <div className="pixel-slot p-4">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Materi Dibaca</p>
            <p className="mt-1 text-2xl font-extrabold font-code text-slate-900 dark:text-white">
              {progress.materiDibaca.length}/{availableCount}
            </p>
          </div>
          <div className="pixel-slot p-4">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Total Latihan</p>
            <p className="mt-1 text-2xl font-extrabold font-code text-slate-900 dark:text-white">
              {progress.riwayatKuis.length}x
            </p>
          </div>
        </div>

        {/* Per Subject Progress */}
        <section>
          <h2 className="font-pixel text-lg font-bold text-slate-900 dark:text-white mb-4">
            Progres per Mata Pelajaran
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kurikulumData.mapel
              .filter((m) => m.bab.some((b) => b.subBab.some((s) => s.tersedia)))
              .map((mapel) => {
                const ready = mapel.bab.flatMap((b) => b.subBab).filter((s) => s.tersedia);
                const done = ready.filter((s) => progress.bestScores[s.id] !== undefined);
                const stars = ready.reduce(
                  (sum, s) => sum + (progress.bestScores[s.id]?.bintang ?? 0),
                  0
                );
                const pct = ready.length > 0 ? Math.round((done.length / ready.length) * 100) : 0;

                return (
                  <div
                    key={mapel.id}
                    className="p-4 border-2 border-[#2b2924] dark:border-slate-700 bg-[#f7f4ec] dark:bg-[#222934] flex items-center gap-3.5"
                  >
                    <SubjectPixelIcon icon={mapel.icon} size={36} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                        <span className="truncate">{mapel.namaSingkat}</span>
                        <span className="font-code text-xs inline-flex items-center gap-1 shrink-0">
                          <PixelStar size={13} filled={stars > 0} />
                          {stars}/{ready.length * 3}
                        </span>
                      </div>
                      <div className="pixel-xp-track my-1.5">
                        <div className="pixel-xp-fill" style={{ width: `${pct}%` }} />
                      </div>
                      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                        {done.length} dari {ready.length} sub bab aktif telah dikerjakan
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>

        {/* Recent Quiz Attempts */}
        <section>
          <h2 className="font-pixel text-lg font-bold text-slate-900 dark:text-white mb-3">
            Riwayat Kuis Terakhir
          </h2>
          {progress.riwayatKuis.length === 0 ? (
            <div className="p-8 border-2 border-dashed border-slate-400 dark:border-slate-600 text-center space-y-2">
              <BookOpen className="w-7 h-7 mx-auto text-slate-400" />
              <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                Belum ada riwayat kuis. Yuk mulai kerjakan latihan pilihan ganda untuk mengumpulkan bintang dan XP!
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-700 text-sm">
                <thead>
                  <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">
                      Tanggal
                    </th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">
                      Sub Bab
                    </th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">
                      Benar
                    </th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">
                      Nilai
                    </th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {progress.riwayatKuis.map((att, idx) => (
                    <tr key={`${att.subBabId}-${idx}`} className="bg-white dark:bg-slate-900">
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 text-xs font-code whitespace-nowrap">
                        {formatDate(att.tanggal)}
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {att.subBabJudul}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {att.mapelNama}
                        </span>
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-code">
                        {att.benar}/{att.total}
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-code font-bold">
                        {att.skor}
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        <button
                          type="button"
                          onClick={() => {
                            playClickSound(soundEnabled);
                            onJumpToSubBab(att.subBabId);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#2f6e33] dark:text-emerald-400 hover:underline cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Buka
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {/* Confirm Reset Modal (Protected by Teacher PIN) */}
      {confirmReset && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setConfirmReset(false);
            setPinInput('');
            setPinError('');
          }}
        >
          <form
            className="pixel-panel w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => {
              e.preventDefault();
              if (pinInput.trim() !== teacherPin) {
                playWrongSound(soundEnabled);
                setPinError('PIN Guru salah. PIN bawaan adalah 1234.');
                return;
              }
              playCorrectSound(soundEnabled);
              onResetProgress();
              setConfirmReset(false);
              setPinInput('');
              setPinError('');
            }}
          >
            <h3 className="font-pixel text-lg font-bold text-slate-900 dark:text-white">
              Hapus Semua Progres? (PIN Guru)
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Semua XP, bintang, tanda selesai dibaca, riwayat kuis, dan kunci ujian di perangkat ini akan dihapus. Masukkan <strong>PIN Guru / Orang Tua</strong> untuk melanjutkan.
            </p>
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              placeholder="Masukkan PIN Guru (bawaan: 1234)"
              className="w-full px-3.5 py-2.5 border-2 border-[#1f2328] dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-code text-base"
            />
            {pinError && <p className="text-xs font-bold text-rose-600 dark:text-rose-400">{pinError}</p>}
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setConfirmReset(false);
                  setPinInput('');
                  setPinError('');
                }}
                className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
              >
                Batal
              </button>
              <button type="submit" className="pixel-btn pixel-btn-rose px-4 py-2 text-sm">
                Verifikasi &amp; Hapus
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
