import React, { useState } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { AgamaOption, AppSettings, MapelMeta, UserProgress } from '../types/curriculum';
import { kurikulumData } from '../data/loader';
import { SubjectPixelIcon, PixelStar } from './PixelIcons';
import { playClickSound } from '../utils/sound';

interface WorldSelectViewProps {
  progress: UserProgress;
  settings: AppSettings;
  onSelectMapel: (mapel: MapelMeta) => void;
  onChangeAgama: (agama: AgamaOption) => void;
  onBack: () => void;
}

export function WorldSelectView({
  progress,
  settings,
  onSelectMapel,
  onChangeAgama,
  onBack,
}: WorldSelectViewProps) {
  const [filter, setFilter] = useState<'semua' | 'tersedia'>('semua');

  const visibleMapel = kurikulumData.mapel.filter((m) => {
    if (m.opsional && !settings.tampilkanBahasaInggris) return false;
    if (filter === 'tersedia') {
      return m.bab.some((b) => b.subBab.some((sb) => sb.tersedia));
    }
    return true;
  });

  const getMapelStats = (mapel: MapelMeta) => {
    const allSub = mapel.bab.flatMap((b) => b.subBab);
    const readySub = allSub.filter((s) => s.tersedia);
    const completedQuiz = readySub.filter((s) => progress.bestScores[s.id] !== undefined);
    const stars = readySub.reduce((acc, s) => acc + (progress.bestScores[s.id]?.bintang ?? 0), 0);
    const pct = readySub.length > 0 ? Math.round((completedQuiz.length / readySub.length) * 100) : 0;
    return {
      totalBab: mapel.bab.length,
      totalSub: allSub.length,
      readyCount: readySub.length,
      completedCount: completedQuiz.length,
      stars,
      maxStars: readySub.length * 3,
      pct,
    };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            playClickSound(settings.suaraAktif);
            onBack();
          }}
          className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>

        {/* Functional Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-[#e8e3d5] dark:bg-slate-800 border-2 border-[#1f2328] dark:border-slate-700">
          <button
            type="button"
            onClick={() => {
              playClickSound(settings.suaraAktif);
              setFilter('semua');
            }}
            className={`px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              filter === 'semua'
                ? 'bg-[#2f6e33] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            Semua Mapel ({kurikulumData.mapel.filter((m) => !m.opsional || settings.tampilkanBahasaInggris).length})
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound(settings.suaraAktif);
              setFilter('tersedia');
            }}
            className={`px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              filter === 'tersedia'
                ? 'bg-[#2f6e33] text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            Materi Siap Dipelajari
          </button>
        </div>
      </div>

      <div className="pixel-panel p-6 sm:p-8">
        <div className="mb-6 pb-5 border-b-2 border-[#dfd9c8] dark:border-slate-700">
          <h1 className="font-pixel text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Pilih Dunia (Mata Pelajaran)
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            SD/MI Kelas 3 Semester Genap · Kurikulum Merdeka Fase B · Pilih kotak mata pelajaran untuk melihat peta bab, materi, kuis, dan soal uraian.
          </p>
        </div>

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleMapel.map((mapel) => {
            const stats = getMapelStats(mapel);
            return (
              <div
                key={mapel.id}
                className="pixel-slot p-5 flex flex-col justify-between gap-4 text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="p-1.5 bg-[#e6e0d0] dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700 shrink-0">
                      <SubjectPixelIcon icon={mapel.icon} size={42} />
                    </div>
                    <div className="text-right text-xs font-bold text-slate-600 dark:text-slate-400 font-code">
                      {stats.readyCount > 0 ? (
                        <span className="inline-flex items-center gap-1 text-slate-800 dark:text-slate-200">
                          <PixelStar size={14} filled={stats.stars > 0} />
                          {stats.stars}/{stats.maxStars}
                        </span>
                      ) : (
                        <span>Peta Bab</span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
                    {mapel.opsional
                      ? 'Mapel Opsional'
                      : mapel.muatanLokal
                      ? 'Muatan Lokal Jatim'
                      : 'Mapel Wajib'}
                    {' · '}
                    {stats.totalBab} Bab
                    {' · '}
                    {stats.readyCount > 0 ? `${stats.readyCount} Sub Bab Aktif` : 'Segera Hadir'}
                  </p>

                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                    {mapel.nama}
                  </h2>

                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 line-clamp-3">
                    {mapel.deskripsi}
                  </p>

                  {mapel.mendukungAgama && (
                    <div className="mt-3 pt-2.5 border-t border-slate-300/70 dark:border-slate-700">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                        Pilihan Agama:
                      </label>
                      <select
                        value={settings.agamaAktif}
                        onChange={(e) => {
                          playClickSound(settings.suaraAktif);
                          onChangeAgama(e.target.value as AgamaOption);
                        }}
                        className="w-full text-xs font-bold px-2.5 py-1.5 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-600 text-slate-900 dark:text-slate-100"
                      >
                        {kurikulumData.agamaTersedia.map((ag) => (
                          <option key={ag.id} value={ag.id}>
                            {ag.label} {ag.tersedia ? '(Tersedia)' : '(Struktur siap — belum diisi)'}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  {/* XP Bar */}
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                    <span>Progres Kuis</span>
                    <span className="font-code">{stats.pct}%</span>
                  </div>
                  <div className="pixel-xp-track mb-3">
                    <div className="pixel-xp-fill" style={{ width: `${stats.pct}%` }} />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(settings.suaraAktif);
                      onSelectMapel(mapel);
                    }}
                    className={`pixel-btn w-full py-2.5 px-4 text-sm ${
                      stats.readyCount > 0 ? 'pixel-btn-emerald' : 'pixel-btn-paper'
                    }`}
                  >
                    <span>{stats.readyCount > 0 ? 'Masuk Dunia' : 'Lihat Peta Bab'}</span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
