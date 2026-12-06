import React from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Lock } from 'lucide-react';
import { BabMeta, MapelMeta, SubBabRef, UserProgress } from '../types/curriculum';
import { PixelStar, SubjectPixelIcon } from './PixelIcons';
import { playClickSound } from '../utils/sound';

interface ChapterSelectViewProps {
  mapel: MapelMeta;
  progress: UserProgress;
  soundEnabled: boolean;
  onBack: () => void;
  onOpenSubBab: (bab: BabMeta, subBab: SubBabRef) => void;
}

export function ChapterSelectView({
  mapel,
  progress,
  soundEnabled,
  onBack,
  onOpenSubBab,
}: ChapterSelectViewProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-16">
      <div className="mb-6">
        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onBack();
          }}
          className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Pilih Dunia</span>
        </button>
      </div>

      <div className="pixel-panel p-6 sm:p-8">
        {/* Header Mapel */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-6 mb-6 border-b-2 border-[#dfd9c8] dark:border-slate-700">
          <div className="p-2 bg-[#e6e0d0] dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700 w-fit">
            <SubjectPixelIcon icon={mapel.icon} size={52} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Peta Bab · Kelas 3 Semester Genap · Fase B
            </p>
            <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-0.5">
              {mapel.nama}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              Buku Acuan: <span className="font-bold">{mapel.bukuUtama.judul}</span> ({mapel.bukuUtama.penulis}, {mapel.bukuUtama.tahun})
            </p>
          </div>
        </div>

        {/* Chapter Level List */}
        <div className="flex flex-col gap-6">
          {mapel.bab.map((bab) => {
            const readySubs = bab.subBab.filter((s) => s.tersedia);
            const starsEarned = readySubs.reduce(
              (sum, s) => sum + (progress.bestScores[s.id]?.bintang ?? 0),
              0
            );
            const maxStars = readySubs.length * 3;

            return (
              <section
                key={bab.id}
                className="border-[3px] border-[#2b2924] dark:border-slate-700 bg-[#f7f4ec] dark:bg-[#222934] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs font-bold text-[#2f6e33] dark:text-emerald-400 font-pixel">
                      Level Bab {bab.babNo}
                    </p>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                      {bab.judul}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      {bab.ringkasan}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                      Halaman buku: {bab.halaman} · Status judul:{' '}
                      {bab.verifikasi ? 'Sesuai katalog buku resmi' : 'Perlu konfirmasi PDF sekolah'}
                    </p>
                  </div>

                  {readySubs.length > 0 && (
                    <div className="flex items-center gap-1.5 font-code text-sm font-bold text-slate-800 dark:text-slate-100">
                      <PixelStar size={18} filled={starsEarned > 0} />
                      <span>
                        {starsEarned}/{maxStars}
                      </span>
                    </div>
                  )}
                </div>

                {/* Sub-Bab Table / Cards */}
                <div className="mt-4 divide-y-2 divide-[#e0d9c6] dark:divide-slate-700 border-t-2 border-[#e0d9c6] dark:border-slate-700">
                  {bab.subBab.map((sb) => {
                    const best = progress.bestScores[sb.id];
                    const isRead = progress.materiDibaca.includes(sb.id);

                    return (
                      <div
                        key={sb.id}
                        className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                            <span className="font-code text-slate-800 dark:text-slate-200">{sb.kode}</span>
                            <span aria-hidden="true">·</span>
                            <span>{sb.tersedia ? 'Materi + 20 PG + 10 Uraian' : 'Tahap penulisan berikutnya'}</span>
                            {isRead && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1 text-[#2f6e33] dark:text-emerald-400">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  Sudah dibaca
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                            {sb.judul}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                            Tujuan: {sb.atp}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          {sb.tersedia && (
                            <div className="text-right">
                              <div className="flex items-center gap-0.5 justify-end">
                                {[1, 2, 3].map((n) => (
                                  <PixelStar
                                    key={n}
                                    size={16}
                                    filled={(best?.bintang ?? 0) >= n}
                                  />
                                ))}
                              </div>
                              <p className="text-[11px] font-code font-bold text-slate-600 dark:text-slate-400 mt-0.5">
                                {best ? `Skor terbaik: ${best.skor}` : 'Belum kuis'}
                              </p>
                            </div>
                          )}

                          {sb.tersedia ? (
                            <button
                              type="button"
                              onClick={() => {
                                playClickSound(soundEnabled);
                                onOpenSubBab(bab, sb);
                              }}
                              className="pixel-btn pixel-btn-emerald px-4 py-2 text-sm whitespace-nowrap shrink-0"
                            >
                              <BookOpen className="w-4 h-4" />
                              <span>Buka Sub Bab</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled
                              className="pixel-btn pixel-btn-paper px-4 py-2 text-xs whitespace-nowrap shrink-0"
                              title="Sub bab ini akan diisi pada tahap berikutnya"
                            >
                              <Lock className="w-3.5 h-3.5" />
                              <span>Segera Hadir</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Info Footer */}
        <div className="mt-6 pt-4 border-t border-[#dfd9c8] dark:border-slate-700 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#2f6e33] dark:text-emerald-400" />
          <p>
            Seluruh bab dan sub bab pada mata pelajaran ini sudah <strong>terbuka lengkap</strong> (Materi + 20 Pilihan Ganda + 10 Soal Uraian) dan siap dicetak ke lembar A4 melalui menu <strong>Pusat Cetak</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
