import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Lightbulb,
  Printer,
  Volume2,
} from 'lucide-react';
import {
  AppSettings,
  BabMeta,
  GambarMeta,
  MapelMeta,
  QuizAttempt,
  SubBabData,
  SubBabRef,
  UserProgress,
} from '../types/curriculum';
import { loadSubBabData } from '../data/loader';
import { playClickSound } from '../utils/sound';
import { speakAsRaka } from '../utils/voiceGuide';
import { PixelStar, SubjectPixelIcon } from './PixelIcons';
import { QuizEngine } from './QuizEngine';
import { EssayView } from './EssayView';
import { hasInlineDiagram, LessonDiagramSvg } from './LessonDiagramSvg';

type TabKey = 'materi' | 'pilgan' | 'uraian';

interface ChapterWorkspaceViewProps {
  mapel: MapelMeta;
  bab: BabMeta;
  subBabRef: SubBabRef;
  settings: AppSettings;
  progress: UserProgress;
  initialTab?: TabKey;
  examLocked: boolean;
  onExamLockChange: (locked: boolean, info?: { subBabId: string; title: string }) => void;
  onSelectSubBab: (sb: SubBabRef) => void;
  onBackToChapters: () => void;
  onMarkRead: (subBabId: string) => void;
  onFinishQuiz: (attempt: QuizAttempt) => number;
  onOpenPrint: (subBabId: string, docType: 'materi' | 'pilgan' | 'uraian', withKey?: boolean) => void;
}

function ImageSlot({ meta }: { meta: GambarMeta }) {
  const [failed, setFailed] = useState(false);
  const hasFile = Boolean(meta.file && meta.file.trim().length > 0 && !failed);
  const hasSvg = !hasFile && hasInlineDiagram(meta.id);

  return (
    <figure className="my-5 border-[3px] border-[#2b2924] dark:border-slate-700 bg-[#f1ede2] dark:bg-slate-800/70 overflow-hidden">
      {hasFile ? (
        <img
          src={meta.file}
          alt={meta.alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full max-h-96 object-cover bg-white"
        />
      ) : hasSvg ? (
        <div className="p-2 bg-white border-b-2 border-[#cfc7b2] dark:border-slate-700">
          <LessonDiagramSvg id={meta.id} />
        </div>
      ) : (
        <div className="py-8 px-6 flex flex-col items-center justify-center text-center bg-[#e7e1d1] dark:bg-slate-900/70 border-b-2 border-[#cfc7b2] dark:border-slate-700">
          <div className="w-12 h-12 flex items-center justify-center border-2 border-[#1f2328] dark:border-slate-600 bg-[#f7f4ec] dark:bg-slate-800 mb-3">
            <ImageIcon className="w-6 h-6 text-slate-500 dark:text-slate-400" />
          </div>
          <p className="font-pixel text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
            Ilustrasi Sedang Disiapkan
          </p>
        </div>
      )}
      <figcaption className="px-4 py-2.5 text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
        <p className="font-bold">{meta.caption}</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Sumber: {meta.pembuat} · {meta.lisensi}
        </p>
      </figcaption>
    </figure>
  );
}

function QuickCheckBox({
  judul,
  pertanyaan,
  petunjuk,
  jawaban,
  soundEnabled,
}: {
  judul: string;
  pertanyaan: string;
  petunjuk: string;
  jawaban: string;
  soundEnabled: boolean;
}) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="my-5 border-2 border-[#2f6e33] dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 sm:p-5">
      <p className="font-pixel text-xs font-bold text-[#2f6e33] dark:text-emerald-400 mb-1.5">
        {judul}
      </p>
      <p className="font-bold text-slate-900 dark:text-white">{pertanyaan}</p>
      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        Petunjuk: {petunjuk}
      </p>
      <button
        type="button"
        onClick={() => {
          playClickSound(soundEnabled);
          setShowAnswer((v) => !v);
        }}
        className="mt-3 pixel-btn pixel-btn-paper px-3.5 py-1.5 text-xs min-h-[36px]"
      >
        {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
        <span>{showAnswer ? 'Sembunyikan Jawaban' : 'Lihat Jawaban'}</span>
      </button>
      {showAnswer && (
        <p className="mt-3 pt-2.5 border-t border-emerald-300 dark:border-emerald-800 text-sm font-bold text-emerald-950 dark:text-emerald-200">
          Jawaban: {jawaban}
        </p>
      )}
    </div>
  );
}

export function ChapterWorkspaceView({
  mapel,
  bab,
  subBabRef,
  settings,
  progress,
  initialTab = 'materi',
  examLocked,
  onExamLockChange,
  onSelectSubBab,
  onBackToChapters,
  onMarkRead,
  onFinishQuiz,
  onOpenPrint,
}: ChapterWorkspaceViewProps) {
  const [tab, setTab] = useState<TabKey>(initialTab);
  const [data, setData] = useState<SubBabData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setTab(initialTab);
    if (!subBabRef.dataPath) {
      setData(null);
      setLoading(false);
      setError('Materi sub bab ini belum tersedia.');
      return;
    }
    setLoading(true);
    setError('');
    loadSubBabData(subBabRef.dataPath)
      .then((loaded) => {
        if (!active) return;
        if (!loaded) {
          setError('Berkas data sub bab tidak ditemukan.');
        } else {
          setData(loaded);
        }
      })
      .catch(() => {
        if (active) setError('Gagal memuat data sub bab.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialTab, subBabRef]);

  const readingClass = `reading-${settings.ukuranHuruf}`;
  const isRead = progress.materiDibaca.includes(subBabRef.id);
  const bestQuiz = progress.bestScores[subBabRef.id];

  // Contextual Raka voice guide for Materi & Uraian tabs
  useEffect(() => {
    if (!data || loading || examLocked) return;
    if (tab === 'materi') {
      void speakAsRaka(
        `Sekarang kita belajar ${data.subBabJudul}. Materinya sudah diringkas jadi poin-poin penting supaya gampang kamu pahami. Baca pelan-pelan ya, atau tekan tombol Dengarkan Rangkuman kalau mau aku bacakan!`,
        'ramah',
        settings.pemanduSuaraAktif
      );
    } else if (tab === 'uraian') {
      void speakAsRaka(
        `Ini sepuluh soal uraian untuk latihan menulis di buku tulismu. Kalau mau melihat kunci jawaban, panggil guru atau orang tua untuk membuka Mode Guru ya!`,
        'ramah',
        settings.pemanduSuaraAktif
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.id, loading, tab]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-20">
      {/* Top Back + Breadcrumb (hidden while exam is locked) */}
      {!examLocked && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <button
            type="button"
            onClick={() => {
              playClickSound(settings.suaraAktif);
              onBackToChapters();
            }}
            className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Daftar Bab {mapel.namaSingkat}</span>
          </button>

          {bestQuiz && (
            <div className="flex items-center gap-1.5 text-xs font-bold font-code text-slate-800 dark:text-slate-100 bg-[#f7f4ec] dark:bg-slate-800 px-3 py-1.5 border-2 border-[#1f2328] dark:border-slate-700">
              {[1, 2, 3].map((n) => (
                <PixelStar key={n} size={14} filled={bestQuiz.bintang >= n} />
              ))}
              <span className="ml-1">Terbaik: {bestQuiz.skor}</span>
            </div>
          )}
        </div>
      )}

      {/* Main Paper Workspace Panel */}
      <div className="pixel-panel overflow-hidden">
        {/* Chapter Head */}
        <div className="p-5 sm:p-7 bg-[#f2ede0] dark:bg-[#232b36] border-b-[3px] border-[#1f2328] dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="p-1.5 bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-700 w-fit shrink-0">
              <SubjectPixelIcon icon={mapel.icon} size={46} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                {mapel.nama} · Bab {bab.babNo}: {bab.judul} · {subBabRef.kode}
              </p>
              <h1 className="font-pixel text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1 leading-snug">
                {subBabRef.judul}
              </h1>
            </div>
          </div>

          {/* 4 Action Tabs (hidden during locked exam so student cannot peek at Materi) */}
          {!examLocked && (
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  setTab('materi');
                }}
                className={`pixel-btn px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                  tab === 'materi' ? 'pixel-btn-emerald' : 'pixel-btn-paper'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Materi</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  setTab('pilgan');
                }}
                disabled={!data}
                className={`pixel-btn px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                  tab === 'pilgan' ? 'pixel-btn-emerald' : 'pixel-btn-paper'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Ujian Pilihan Ganda ({data?.pilgan.length ?? 20})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  setTab('uraian');
                }}
                disabled={!data}
                className={`pixel-btn px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                  tab === 'uraian' ? 'pixel-btn-emerald' : 'pixel-btn-paper'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>Soal Uraian ({data?.uraian.length ?? 10})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  onOpenPrint(subBabRef.id, tab === 'pilgan' ? 'pilgan' : tab === 'uraian' ? 'uraian' : 'materi');
                }}
                disabled={!data}
                className="pixel-btn pixel-btn-sky px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak A4</span>
              </button>
              {tab === 'materi' && data && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(settings.suaraAktif);
                    const ringkas = data.rangkuman.slice(0, 4).join(' ');
                    void speakAsRaka(
                      `Oke! Ini rangkuman penting ${data.subBabJudul}. ${ringkas}`,
                      'ceria',
                      true
                    );
                  }}
                  className="pixel-btn pixel-btn-amber px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Bacakan Rangkuman</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Workspace Body */}
        <div className="p-5 sm:p-8">
          {loading ? (
            <p className="py-12 text-center font-bold text-slate-600 dark:text-slate-300">
              Memuat materi sub bab...
            </p>
          ) : error || !data ? (
            <div className="py-10 text-center space-y-2">
              <AlertCircle className="w-8 h-8 mx-auto text-amber-600" />
              <p className="font-bold text-slate-800 dark:text-slate-100">{error || 'Data belum tersedia.'}</p>
            </div>
          ) : tab === 'materi' ? (
            <article className={`${readingClass} text-slate-800 dark:text-slate-100 space-y-7`}>
              {/* Verification Notice (Rule A: Honest Sourcing) */}
              {!data.verifikasi && data.catatanVerifikasi && (
                <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-500/80 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
                  <strong>Catatan Verifikasi Sumber:</strong> {data.catatanVerifikasi}
                </div>
              )}

              {/* Peta Bab Table */}
              <section>
                <h2 className="font-pixel text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Peta Sub Bab (CP &amp; Tujuan Pembelajaran)
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-600 text-sm">
                    <thead>
                      <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold">
                          Sub Bab
                        </th>
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold">
                          Capaian Pembelajaran (CP)
                        </th>
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold">
                          Tujuan Pembelajaran (ATP)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="bg-white dark:bg-slate-900">
                        <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-bold align-top">
                          {data.subBabKode}: {data.subBabJudul}
                        </td>
                        <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 align-top">
                          {data.cp.join(' ')}
                        </td>
                        <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 align-top">
                          <ul className="list-disc pl-4 space-y-1">
                            {data.atp.map((item, i) => (
                              <li key={i}>{item}</li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Kata Kunci / Kosakata Table */}
              <section>
                <h2 className="font-pixel text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Kata Kunci &amp; Kosakata
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-600 text-sm">
                    <thead>
                      <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold w-1/5">
                          Istilah
                        </th>
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold w-2/5">
                          Arti Sederhana
                        </th>
                        <th className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold w-2/5">
                          Contoh Kalimat
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.kosakata.map((k, idx) => (
                        <tr key={idx} className="bg-white dark:bg-slate-900">
                          <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold text-slate-900 dark:text-white">
                            {k.istilah}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2">
                            {k.arti}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 italic">
                            {k.contoh}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Pertanyaan Pemantik */}
              <section className="p-4 sm:p-5 bg-sky-50 dark:bg-sky-950/35 border-2 border-sky-700/60 dark:border-sky-700">
                <h2 className="font-pixel text-sm sm:text-base font-bold text-sky-900 dark:text-sky-300 mb-2">
                  Pertanyaan Pemantik
                </h2>
                <ol className="list-decimal pl-5 space-y-1.5 text-slate-800 dark:text-slate-100">
                  {data.pertanyaanPemantik.map((q, idx) => (
                    <li key={idx} className="font-semibold">
                      {q}
                    </li>
                  ))}
                </ol>
              </section>

              {/* Main Lesson Blocks */}
              <section className="space-y-4">
                {data.materi.map((blok, idx) => {
                  switch (blok.tipe) {
                    case 'subjudul':
                      return (
                        <h3
                          key={idx}
                          className="text-xl font-extrabold text-slate-900 dark:text-white pt-4 pb-1 border-b-2 border-[#e2dcc9] dark:border-slate-700"
                        >
                          {blok.isi}
                        </h3>
                      );
                    case 'paragraf':
                      return (
                        <p key={idx} className="max-w-[72ch]">
                          {blok.isi}
                        </p>
                      );
                    case 'daftar':
                      return (
                        <div key={idx} className="my-3">
                          {blok.judul && (
                            <p className="font-extrabold text-slate-900 dark:text-white mb-1.5">
                              {blok.judul}:
                            </p>
                          )}
                          {blok.berurut ? (
                            <ol className="list-decimal pl-6 space-y-1.5">
                              {blok.item.map((it, i) => (
                                <li key={i}>{it}</li>
                              ))}
                            </ol>
                          ) : (
                            <ul className="list-disc pl-6 space-y-1.5">
                              {blok.item.map((it, i) => (
                                <li key={i}>{it}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    case 'tabel':
                      return (
                        <div key={idx} className="my-4 overflow-x-auto">
                          {blok.judul && (
                            <p className="font-extrabold text-sm text-slate-900 dark:text-white mb-1.5">
                              {blok.judul}
                            </p>
                          )}
                          <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-600 text-sm">
                            <thead>
                              <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                                {blok.header.map((h, i) => (
                                  <th
                                    key={i}
                                    className="border border-[#2b2924] dark:border-slate-600 px-3 py-2 font-extrabold"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {blok.baris.map((row, rIdx) => (
                                <tr key={rIdx} className="bg-white dark:bg-slate-900">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="border border-[#2b2924] dark:border-slate-600 px-3 py-2"
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    case 'rumus':
                      return (
                        <div
                          key={idx}
                          className="my-4 p-4 sm:p-5 bg-[#f4f1e6] dark:bg-slate-800 border-2 border-[#1f2328] dark:border-slate-600 text-center"
                        >
                          <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
                            {blok.judul}
                          </p>
                          <p className="font-code text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                            {blok.isi}
                          </p>
                          {blok.keterangan && (
                            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                              {blok.keterangan}
                            </p>
                          )}
                        </div>
                      );
                    case 'kotakFakta':
                      return (
                        <div
                          key={idx}
                          className="my-4 p-4 sm:p-5 bg-[#f7f2df] dark:bg-amber-950/30 border-2 border-amber-700/70"
                        >
                          <p className="font-extrabold text-amber-950 dark:text-amber-200 mb-1">
                            {blok.judul}
                          </p>
                          <p className="text-slate-800 dark:text-slate-100">{blok.isi}</p>
                        </div>
                      );
                    case 'latihanSingkat':
                      return (
                        <QuickCheckBox
                          key={idx}
                          judul={blok.judul}
                          pertanyaan={blok.pertanyaan}
                          petunjuk={blok.petunjuk}
                          jawaban={blok.jawaban}
                          soundEnabled={settings.suaraAktif}
                        />
                      );
                    case 'gambar': {
                      const imgMeta = data.gambar.find((g) => g.id === blok.gambarId);
                      return imgMeta ? <ImageSlot key={idx} meta={imgMeta} /> : null;
                    }
                    default:
                      return null;
                  }
                })}
              </section>

              {/* Tahukah Kamu? */}
              <section className="p-4 sm:p-5 bg-[#eef5ea] dark:bg-emerald-950/30 border-2 border-[#2f6e33] dark:border-emerald-700 flex items-start gap-3">
                <Lightbulb className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-pixel text-sm font-bold text-[#2f6e33] dark:text-emerald-400 mb-1">
                    Tahukah Kamu?
                  </h2>
                  <p className="text-sm sm:text-base">{data.tahukahKamu}</p>
                </div>
              </section>

              {/* Rangkuman */}
              <section className="p-5 bg-[#f5f1e4] dark:bg-slate-800/80 border-2 border-[#2b2924] dark:border-slate-600">
                <h2 className="font-pixel text-base font-bold text-slate-900 dark:text-white mb-2.5">
                  Rangkuman Materi
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  {data.rangkuman.map((item, idx) => (
                    <li key={idx} className="font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Sumber & Rujukan */}
              <section className="pt-4 border-t-2 border-[#dfd9c8] dark:border-slate-700 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <h2 className="font-extrabold text-slate-900 dark:text-white mb-2">
                  Sumber &amp; Rujukan
                </h2>
                <ul className="list-disc pl-5 space-y-1">
                  {data.sumber.map((s, idx) => (
                    <li key={idx}>
                      <strong>{s.judul}</strong>
                      {s.penulis ? ` — ${s.penulis}` : ''} ({s.penerbit}, {s.tahun}). {s.halaman}.
                      {s.kurikulum ? ` [${s.kurikulum}]` : ''}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Completion CTA Bar */}
              <div className="pt-4 border-t-2 border-[#dfd9c8] dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(settings.suaraAktif);
                    onMarkRead(data.id);
                  }}
                  disabled={isRead}
                  className={`pixel-btn px-4 py-2.5 text-sm ${
                    isRead ? 'pixel-btn-paper' : 'pixel-btn-amber'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isRead ? 'Materi Sudah Ditandai Selesai (+20 XP)' : 'Tandai Selesai Dibaca (+20 XP)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(settings.suaraAktif);
                    onMarkRead(data.id);
                    setTab('pilgan');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="pixel-btn pixel-btn-emerald px-5 py-2.5 text-sm"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Lanjut Kerjakan 20 Soal PG</span>
                </button>
              </div>
            </article>
          ) : tab === 'pilgan' ? (
            <QuizEngine
              data={data}
              soundEnabled={settings.suaraAktif}
              voiceGuideEnabled={settings.pemanduSuaraAktif}
              teacherPin={settings.pinGuru}
              onFinishQuiz={onFinishQuiz}
              onLockChange={onExamLockChange}
            />
          ) : (
            <EssayView
              data={data}
              teacherPin={settings.pinGuru}
              soundEnabled={settings.suaraAktif}
              onPrintEssay={(withKey) => onOpenPrint(data.id, 'uraian', withKey)}
            />
          )}
        </div>
      </div>

      {/* Game-Style Sub-Bab Quick Hotbar (hidden during locked exam) */}
      {!examLocked && (
      <div className="mt-6 pixel-hotbar p-2.5">
        <p className="text-[11px] font-pixel text-slate-200 px-1 mb-2">
          Hotbar Sub Bab · Bab {bab.babNo}
        </p>
        <div className="flex flex-wrap gap-2">
          {bab.subBab.map((sb, idx) => {
            const active = sb.id === subBabRef.id;
            return (
              <button
                key={sb.id}
                type="button"
                disabled={!sb.tersedia}
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  onSelectSubBab(sb);
                }}
                className={`px-3 py-2 text-xs font-bold border-2 flex items-center gap-2 cursor-pointer transition-colors min-h-[40px] ${
                  active
                    ? 'bg-[#e8f5e9] text-[#143d18] border-white shadow-[inset_0_0_0_2px_#2f6e33]'
                    : sb.tersedia
                    ? 'bg-[#2c3036] text-slate-100 border-[#181a1e] hover:bg-[#3a3f47]'
                    : 'bg-[#23262b] text-slate-500 border-[#181a1e] cursor-not-allowed'
                }`}
              >
                <span className="font-code px-1.5 py-0.5 bg-black/25 text-[10px]">
                  {idx + 1}
                </span>
                <span className="truncate max-w-[200px]">
                  {sb.kode}: {sb.judul}
                </span>
                {!sb.tersedia && <span className="text-[10px]">(Segera)</span>}
              </button>
            );
          })}
        </div>
      </div>
      )}
    </div>
  );
}
