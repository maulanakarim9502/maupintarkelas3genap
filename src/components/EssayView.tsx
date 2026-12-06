import React, { useState } from 'react';
import { Lock, Printer, Unlock } from 'lucide-react';
import { SubBabData } from '../types/curriculum';
import { playClickSound, playCorrectSound, playWrongSound } from '../utils/sound';

interface EssayViewProps {
  data: SubBabData;
  teacherPin: string;
  soundEnabled: boolean;
  onPrintEssay: (withKey: boolean) => void;
}

export function EssayView({ data, teacherPin, soundEnabled, onPrintEssay }: EssayViewProps) {
  const [teacherMode, setTeacherMode] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const totalScore = data.uraian.reduce((sum, u) => sum + u.skor, 0);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === teacherPin) {
      playCorrectSound(soundEnabled);
      setTeacherMode(true);
      setPinModalOpen(false);
      setPinInput('');
      setPinError('');
    } else {
      playWrongSound(soundEnabled);
      setPinError('PIN salah. PIN bawaan adalah 1234 (dapat diubah di menu Pengaturan).');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-[#dfd9c8] dark:border-slate-700">
        <div>
          <h2 className="font-pixel text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            Soal Uraian ({data.uraian.length} Soal)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Total Skor: <strong className="font-code">{totalScore}</strong> · Kerjakan di buku tulis atau cetak lembar A4 bergaris.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {teacherMode ? (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setTeacherMode(false);
              }}
              className="pixel-btn pixel-btn-amber px-3.5 py-2 text-xs sm:text-sm"
            >
              <Unlock className="w-4 h-4" />
              <span>Kunci Mode Guru</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setPinError('');
                setPinInput('');
                setPinModalOpen(true);
              }}
              className="pixel-btn pixel-btn-paper px-3.5 py-2 text-xs sm:text-sm"
            >
              <Lock className="w-4 h-4" />
              <span>Mode Guru (Kunci)</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onPrintEssay(teacherMode);
            }}
            className="pixel-btn pixel-btn-sky px-4 py-2 text-xs sm:text-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Uraian A4</span>
          </button>
        </div>
      </div>

      {teacherMode && (
        <div className="p-3.5 bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-600 text-xs sm:text-sm text-amber-950 dark:text-amber-200 font-bold">
          Mode Guru aktif: Kunci jawaban dan pedoman penskoran ditampilkan di bawah setiap soal.
        </div>
      )}

      {/* Essay List */}
      <ol className="space-y-4">
        {data.uraian.map((u, idx) => (
          <li
            key={u.id}
            className="border-2 border-[#2b2924] dark:border-slate-700 bg-white dark:bg-[#1e2530] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              <span>
                <span className="font-code text-slate-900 dark:text-white">Soal {idx + 1}</span>
                {' · '}
                {u.indikator}
              </span>
              <span className="font-code text-slate-800 dark:text-slate-200">
                Skor maks: {u.skor}
              </span>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
              {u.soal}
            </p>

            {/* Preview answer lines */}
            <div className="mt-4 space-y-3" aria-hidden="true">
              {Array.from({ length: u.jumlahGaris ?? 3 }).map((_, lineIdx) => (
                <div
                  key={lineIdx}
                  className="border-b border-dashed border-slate-400 dark:border-slate-600 h-5"
                />
              ))}
            </div>

            {teacherMode && (
              <div className="mt-4 pt-3 border-t-2 border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-sm space-y-1.5">
                <p className="text-slate-900 dark:text-amber-100">
                  <strong>Kunci Jawaban:</strong> {u.kunci}
                </p>
                <p className="text-slate-700 dark:text-amber-200/90 text-xs sm:text-sm">
                  <strong>Pedoman Penskoran:</strong> {u.pedoman}
                </p>
              </div>
            )}
          </li>
        ))}
      </ol>

      {/* PIN Modal */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Masukkan PIN Mode Guru"
          onClick={() => setPinModalOpen(false)}
        >
          <form
            onSubmit={handleUnlock}
            onClick={(e) => e.stopPropagation()}
            className="pixel-panel w-full max-w-sm p-6"
          >
            <h3 className="font-pixel text-lg font-bold text-slate-900 dark:text-white">
              Buka Mode Guru
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Masukkan PIN guru/orang tua untuk melihat kunci jawaban dan pedoman skor. (PIN bawaan:{' '}
              <span className="font-code font-bold">1234</span>)
            </p>
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError('');
              }}
              autoFocus
              placeholder="Masukkan PIN..."
              className="mt-4 w-full px-3.5 py-2.5 text-base font-code font-bold bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-600 text-slate-900 dark:text-white focus:outline-none focus:border-[#2f6e33]"
            />
            {pinError && (
              <p className="mt-2 text-xs font-bold text-rose-600 dark:text-rose-400">{pinError}</p>
            )}
            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setPinModalOpen(false);
                }}
                className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
              >
                Batal
              </button>
              <button type="submit" className="pixel-btn pixel-btn-emerald px-4 py-2 text-sm">
                Buka Kunci
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
