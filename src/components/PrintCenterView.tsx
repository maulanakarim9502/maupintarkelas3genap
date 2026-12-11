import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckSquare, Download, Info, Printer, Square } from 'lucide-react';
import { ChoiceKey, SubBabData } from '../types/curriculum';
import { kurikulumData, loadAllAvailableSubBabs } from '../data/loader';
import { playClickSound } from '../utils/sound';
import { LOGO_URL } from './TopBar';
import { hasInlineDiagram, LessonDiagramSvg } from './LessonDiagramSvg';

export type PrintDocType = 'materi' | 'pilgan' | 'uraian';

interface PrintCenterViewProps {
  initialSubBabId?: string;
  initialDocType?: PrintDocType;
  initialWithKey?: boolean;
  soundEnabled: boolean;
  onBack: () => void;
}

const KEYS: ChoiceKey[] = ['A', 'B', 'C', 'D'];

export function PrintCenterView({
  initialSubBabId,
  initialDocType = 'materi',
  initialWithKey = false,
  soundEnabled,
  onBack,
}: PrintCenterViewProps) {
  const [allSubBabs, setAllSubBabs] = useState<SubBabData[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterMapel, setFilterMapel] = useState<string>('semua');
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSubBabId ? [initialSubBabId] : []
  );
  const [docType, setDocType] = useState<PrintDocType>(initialDocType);
  const [includeKey, setIncludeKey] = useState<boolean>(initialWithKey);
  const [includeStudentHeader, setIncludeStudentHeader] = useState<boolean>(true);
  const [showPdfTip, setShowPdfTip] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllAvailableSubBabs()
      .then((items) => {
        if (!active) return;
        setAllSubBabs(items);
        if (items.length > 0 && selectedIds.length === 0) {
          setSelectedIds([initialSubBabId ?? items[0].id]);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initialSubBabId) setSelectedIds([initialSubBabId]);
  }, [initialSubBabId]);

  useEffect(() => {
    setDocType(initialDocType);
  }, [initialDocType]);

  useEffect(() => {
    setIncludeKey(initialWithKey);
  }, [initialWithKey]);

  const filteredList =
    filterMapel === 'semua'
      ? allSubBabs
      : allSubBabs.filter((d) => d.mapelId === filterMapel);

  const selectedDocs = allSubBabs.filter((d) => selectedIds.includes(d.id));

  const toggleId = (id: string) => {
    playClickSound(soundEnabled);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectAllFiltered = () => {
    playClickSound(soundEnabled);
    const ids = filteredList.map((d) => d.id);
    setSelectedIds(ids);
  };

  const clearSelection = () => {
    playClickSound(soundEnabled);
    setSelectedIds([]);
  };

  const handlePrint = () => {
    playClickSound(soundEnabled);
    window.print();
  };

  const mapelWithData = kurikulumData.mapel.filter((m) =>
    allSubBabs.some((d) => d.mapelId === m.id)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16">
      {/* Screen-Only Controls */}
      <div className="no-print space-y-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onBack();
            }}
            className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setShowPdfTip((v) => !v);
              }}
              className="pixel-btn pixel-btn-paper px-4 py-2 text-xs sm:text-sm"
            >
              <Download className="w-4 h-4" />
              <span>Simpan sebagai PDF</span>
            </button>
            <button
              type="button"
              disabled={selectedDocs.length === 0}
              onClick={handlePrint}
              className="pixel-btn pixel-btn-emerald px-5 py-2 text-xs sm:text-sm"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak A4 ({selectedDocs.length} Sub Bab)</span>
            </button>
          </div>
        </div>

        {showPdfTip && (
          <div className="pixel-panel p-4 bg-sky-50 dark:bg-sky-950/50 text-xs sm:text-sm text-slate-800 dark:text-slate-100 flex items-start gap-2.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-sky-700 dark:text-sky-300" />
            <div>
              <strong>Cara Simpan sebagai PDF (A4, Times New Roman 11 pt):</strong> Klik tombol{' '}
              <strong>Cetak A4</strong>, lalu pada pilihan <em>Tujuan / Destination</em> di dialog cetak browser pilih{' '}
              <strong>Simpan sebagai PDF / Save as PDF</strong>. Pastikan ukuran kertas <strong>A4</strong>, orientasi{' '}
              <strong>Potret</strong>, margin <strong>Default</strong>, dan matikan <em>Background graphics</em> agar hemat tinta.
            </div>
          </div>
        )}

        <div className="pixel-panel p-6">
          <h1 className="font-pixel text-2xl font-bold text-slate-900 dark:text-white">
            Pusat Cetak A4
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Standar cetak ketat: Kertas A4 Potret (margin 20mm 15mm 20mm 20mm), font{' '}
            <strong>Times New Roman 11 pt</strong>, spasi 1,2, latar putih polos, teks hitam hemat tinta. Tema game otomatis dimatikan saat dicetak.
          </p>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sub-Bab Selector */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  1. Pilih Mata Pelajaran &amp; Sub Bab (bisa lebih dari satu):
                </label>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <button
                    type="button"
                    onClick={selectAllFiltered}
                    className="text-[#2f6e33] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    Pilih semua
                  </button>
                  <button
                    type="button"
                    onClick={clearSelection}
                    className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    Bersihkan
                  </button>
                </div>
              </div>

              <select
                value={filterMapel}
                onChange={(e) => {
                  playClickSound(soundEnabled);
                  setFilterMapel(e.target.value);
                }}
                className="w-full px-3 py-2 text-sm font-bold bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-600 text-slate-900 dark:text-white"
              >
                <option value="semua">Semua Mata Pelajaran ({allSubBabs.length} sub bab siap cetak)</option>
                {mapelWithData.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.nama}
                  </option>
                ))}
              </select>

              <div className="max-h-56 overflow-y-auto border-2 border-[#2b2924] dark:border-slate-700 bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800">
                {loading ? (
                  <p className="p-4 text-sm text-slate-500">Memuat daftar sub bab...</p>
                ) : (
                  filteredList.map((d) => {
                    const checked = selectedIds.includes(d.id);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleId(d.id)}
                        className={`w-full text-left px-3.5 py-2.5 flex items-start gap-3 text-sm cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-50 dark:bg-emerald-950/40'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-[#2f6e33] dark:text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                            {d.mapel} · Bab {d.babNo} ({d.subBabKode})
                          </p>
                          <p className="font-bold text-slate-900 dark:text-white truncate">
                            {d.subBabJudul}
                          </p>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Print Options */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-xs font-extrabold text-slate-700 dark:text-slate-200 mb-2">
                  2. Pilih Jenis Dokumen Cetak:
                </p>
                <div className="flex flex-col gap-2">
                  {(
                    [
                      { id: 'materi', label: 'Materi Lengkap (Peta Bab, Kosakata, Bacaan, Rangkuman)' },
                      { id: 'pilgan', label: 'Soal Pilihan Ganda (20 soal per sub bab)' },
                      { id: 'uraian', label: 'Soal Uraian Bergaris (10 soal per sub bab)' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setDocType(opt.id);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm font-bold border-2 cursor-pointer transition-colors ${
                        docType === opt.id
                          ? 'bg-[#2f6e33] text-white border-[#1f2328]'
                          : 'bg-[#f7f4ec] dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-[#3a352c] dark:border-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 space-y-2.5 text-sm font-bold text-slate-800 dark:text-slate-200">
                <p className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                  3. Opsi Tambahan:
                </p>
                {docType !== 'materi' && (
                  <>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeStudentHeader}
                        onChange={(e) => setIncludeStudentHeader(e.target.checked)}
                        className="w-4 h-4 accent-[#2f6e33]"
                      />
                      <span>Tampilkan kolom identitas (Nama, Kelas, Tanggal)</span>
                    </label>
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeKey}
                        onChange={(e) => setIncludeKey(e.target.checked)}
                        className="w-4 h-4 accent-[#2f6e33]"
                      />
                      <span>Sertakan kunci jawaban &amp; pedoman (halaman terpisah di akhir)</span>
                    </label>
                  </>
                )}
                {docType === 'materi' && (
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    Setiap sub bab otomatis dimulai di halaman baru agar rapi saat dijilid.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 text-center">
          Pratinjau Kertas A4 (Times New Roman 11 pt) — tampilan ini yang akan dicetak
        </p>
      </div>

      {/* Actual A4 Printable Document */}
      {selectedDocs.length === 0 ? (
        <div className="no-print pixel-panel p-10 text-center text-sm font-bold text-slate-600 dark:text-slate-300">
          Pilih minimal satu sub bab di atas untuk melihat pratinjau cetak A4.
        </div>
      ) : (
        <div className="a4-preview-sheet print-document">
          {/* Anti-Plagiarism Repeating Logo Watermark across Every Printed Page */}
          <div className="print-watermark-layer" aria-hidden="true">
            <img
              src={LOGO_URL}
              alt=""
              style={{ width: '260px', height: '260px', objectFit: 'contain' }}
            />
            <div
              style={{
                fontSize: '12pt',
                fontWeight: 700,
                letterSpacing: '0.06em',
                marginTop: '6pt',
                textAlign: 'center',
              }}
            >
              MILIK RESMI MAU PINTAR BIMBINGAN BELAJAR
            </div>
            <div style={{ fontSize: '9.5pt', textAlign: 'center' }}>
              Dilarang Menggandakan / Plagiasi Tanpa Izin
            </div>
          </div>

          <div className="print-document-content">
          {selectedDocs.map((doc, docIdx) => (
            <div
              key={doc.id}
              className={docIdx > 0 ? 'print-section-break' : ''}
            >
              {/* Formal School-Ready Header with Mau Pintar Logo */}
              <div
                className="flex items-center gap-3 pb-2 mb-3"
                style={{ borderBottom: '2px solid #000000' }}
              >
                <img
                  src={LOGO_URL}
                  alt="Logo Mau Pintar Bimbingan Belajar"
                  style={{ width: '54px', height: '54px', objectFit: 'contain' }}
                />
                <div className="flex-1">
                  <div style={{ fontSize: '12pt', fontWeight: 700, lineHeight: 1.15 }}>
                    MAU PINTAR BIMBINGAN BELAJAR — MODUL PENDAMPING SIBER/KEMENDIKBUD
                  </div>
                  <div style={{ fontSize: '10pt', lineHeight: 1.2 }}>
                    {doc.mapel} · SD/MI Kelas 3 Semester Genap · Kurikulum Merdeka (Fase B)
                  </div>
                  <div style={{ fontSize: '9.5pt', lineHeight: 1.2 }}>
                    Bab {doc.babNo}: {doc.babJudul} — {doc.subBabKode}: {doc.subBabJudul}
                  </div>
                </div>
                <div style={{ fontSize: '9.5pt', textAlign: 'right', whiteSpace: 'nowrap' }}>
                  <div>
                    <strong>
                      {docType === 'materi'
                        ? 'MATERI LENGKAP'
                        : docType === 'pilgan'
                        ? 'SOAL PILIHAN GANDA'
                        : 'SOAL URAIAN'}
                    </strong>
                  </div>
                  <div>Sidoarjo / Porong</div>
                </div>
              </div>

              {/* Student Identity Box for Quizzes & Essays */}
              {docType !== 'materi' && includeStudentHeader && (
                <table style={{ marginBottom: '10pt' }}>
                  <tbody>
                    <tr>
                      <td style={{ width: '55%' }}>
                        <strong>Nama Lengkap:</strong> .....................................................
                      </td>
                      <td style={{ width: '25%' }}>
                        <strong>Kelas:</strong> III .........
                      </td>
                      <td style={{ width: '20%' }} rowSpan={2}>
                        <div style={{ textAlign: 'center', fontSize: '10pt' }}>
                          <strong>Nilai</strong>
                        </div>
                        <div style={{ height: '24pt' }} />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <strong>Hari / Tanggal:</strong> .....................................................
                      </td>
                      <td>
                        <strong>No. Absen:</strong> .........
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}

              {/* TYPE A: MATERI LENGKAP */}
              {docType === 'materi' && (
                <div>
                  <h1>
                    Bab {doc.babNo}: {doc.babJudul} — {doc.subBabKode}: {doc.subBabJudul}
                  </h1>

                  <h2>A. Peta Sub Bab (CP &amp; Tujuan Pembelajaran)</h2>
                  <table>
                    <thead>
                      <tr>
                        <th style={{ width: '22%' }}>Sub Bab</th>
                        <th style={{ width: '35%' }}>Capaian Pembelajaran (CP)</th>
                        <th style={{ width: '43%' }}>Tujuan Pembelajaran (ATP)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          {doc.subBabKode}: {doc.subBabJudul}
                        </td>
                        <td>{doc.cp.join(' ')}</td>
                        <td>
                          <ul style={{ marginLeft: '14pt', marginBottom: 0 }}>
                            {doc.atp.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <h2>B. Kata Kunci / Kosakata</h2>
                  <table>
                    <thead>
                      <tr>
                        <th style={{ width: '22%' }}>Istilah</th>
                        <th style={{ width: '39%' }}>Arti Sederhana</th>
                        <th style={{ width: '39%' }}>Contoh Kalimat</th>
                      </tr>
                    </thead>
                    <tbody>
                      {doc.kosakata.map((k, i) => (
                        <tr key={i}>
                          <td>
                            <strong>{k.istilah}</strong>
                          </td>
                          <td>{k.arti}</td>
                          <td>
                            <em>{k.contoh}</em>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <h2>C. Pertanyaan Pemantik</h2>
                  <ol>
                    {doc.pertanyaanPemantik.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ol>

                  <h2>D. Penjelasan Materi</h2>
                  {doc.materi.map((blok, idx) => {
                    switch (blok.tipe) {
                      case 'subjudul':
                        return <h3 key={idx}>{blok.isi}</h3>;
                      case 'paragraf':
                        return <p key={idx}>{blok.isi}</p>;
                      case 'daftar':
                        return (
                          <div key={idx} className="print-avoid-break">
                            {blok.judul && (
                              <p style={{ marginBottom: '2pt' }}>
                                <strong>{blok.judul}:</strong>
                              </p>
                            )}
                            {blok.berurut ? (
                              <ol>
                                {blok.item.map((it, i) => (
                                  <li key={i}>{it}</li>
                                ))}
                              </ol>
                            ) : (
                              <ul>
                                {blok.item.map((it, i) => (
                                  <li key={i}>{it}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      case 'tabel':
                        return (
                          <div key={idx} className="print-avoid-break">
                            {blok.judul && (
                              <p style={{ marginBottom: '2pt' }}>
                                <strong>{blok.judul}</strong>
                              </p>
                            )}
                            <table>
                              <thead>
                                <tr>
                                  {blok.header.map((h, i) => (
                                    <th key={i}>{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {blok.baris.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx}>{cell}</td>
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
                            className="print-avoid-break"
                            style={{
                              border: '1px solid #000',
                              padding: '6pt 10pt',
                              margin: '8pt 0',
                              textAlign: 'center',
                            }}
                          >
                            <div>
                              <strong>{blok.judul}</strong>
                            </div>
                            <div style={{ fontSize: '12pt', fontWeight: 700, margin: '3pt 0' }}>
                              {blok.isi}
                            </div>
                            {blok.keterangan && (
                              <div style={{ fontSize: '10pt' }}>{blok.keterangan}</div>
                            )}
                          </div>
                        );
                      case 'kotakFakta':
                        return (
                          <div
                            key={idx}
                            className="print-avoid-break"
                            style={{
                              border: '1px solid #000',
                              padding: '6pt 10pt',
                              margin: '8pt 0',
                            }}
                          >
                            <p style={{ marginBottom: '2pt' }}>
                              <strong>{blok.judul}</strong>
                            </p>
                            <p style={{ marginBottom: 0 }}>{blok.isi}</p>
                          </div>
                        );
                      case 'latihanSingkat':
                        return (
                          <div
                            key={idx}
                            className="print-avoid-break"
                            style={{
                              border: '1px dashed #000',
                              padding: '6pt 10pt',
                              margin: '8pt 0',
                            }}
                          >
                            <p style={{ marginBottom: '2pt' }}>
                              <strong>{blok.judul}:</strong> {blok.pertanyaan}
                            </p>
                            <p style={{ marginBottom: 0, fontSize: '10pt' }}>
                              <em>Petunjuk: {blok.petunjuk}</em>
                            </p>
                          </div>
                        );
                      case 'gambar': {
                        const imgMeta = doc.gambar.find((g) => g.id === blok.gambarId);
                        if (!imgMeta) return null;
                        return (
                          <figure
                            key={idx}
                            style={{
                              border: '1px solid #000',
                              padding: '8pt',
                              margin: '8pt 0',
                              textAlign: 'center',
                            }}
                          >
                            {imgMeta.file ? (
                              <img
                                src={imgMeta.file}
                                alt={imgMeta.alt}
                                referrerPolicy="no-referrer"
                                style={{ maxHeight: '180pt', margin: '0 auto', display: 'block' }}
                              />
                            ) : hasInlineDiagram(imgMeta.id) ? (
                              <LessonDiagramSvg id={imgMeta.id} compact />
                            ) : (
                              <div
                                style={{
                                  border: '1px dashed #666',
                                  padding: '14pt',
                                  fontSize: '10pt',
                                  marginBottom: '4pt',
                                }}
                              >
                                [ Ilustrasi: {imgMeta.caption} ]
                              </div>
                            )}
                            <figcaption style={{ fontSize: '9.5pt', textAlign: 'left', marginTop: '4pt' }}>
                              <strong>Keterangan:</strong> {imgMeta.caption} ({imgMeta.pembuat})
                            </figcaption>
                          </figure>
                        );
                      }
                      default:
                        return null;
                    }
                  })}

                  <div
                    className="print-avoid-break"
                    style={{ border: '1px solid #000', padding: '6pt 10pt', margin: '10pt 0' }}
                  >
                    <p style={{ marginBottom: '2pt' }}>
                      <strong>Tahukah Kamu?</strong>
                    </p>
                    <p style={{ marginBottom: 0 }}>{doc.tahukahKamu}</p>
                  </div>

                  <h2>E. Rangkuman</h2>
                  <ul>
                    {doc.rangkuman.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>

                  <h2>F. Sumber &amp; Rujukan</h2>
                  <ul>
                    {doc.sumber.map((s, i) => (
                      <li key={i}>
                        {s.judul}
                        {s.penulis ? `, ${s.penulis}` : ''} ({s.penerbit}, {s.tahun}). {s.halaman}.
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* TYPE B: SOAL PILIHAN GANDA */}
              {docType === 'pilgan' && (
                <div>
                  <h1>
                    Latihan Pilihan Ganda — {doc.subBabKode}: {doc.subBabJudul}
                  </h1>
                  <p style={{ marginBottom: '8pt' }}>
                    <em>
                      Petunjuk: Berilah tanda silang (X) pada huruf A, B, C, atau D di depan jawaban yang paling benar! (Jumlah soal: {doc.pilgan.length} butir)
                    </em>
                  </p>

                  <ol style={{ marginLeft: '18pt' }}>
                    {doc.pilgan.map((q) => (
                      <li
                        key={q.id}
                        className="print-avoid-break"
                        style={{ marginBottom: '8pt', paddingLeft: '2pt' }}
                      >
                        <div style={{ textAlign: 'justify', marginBottom: '2pt' }}>{q.soal}</div>
                        <div style={{ marginLeft: '8pt' }}>
                          {KEYS.map((k) => (
                            <div key={k} style={{ lineHeight: 1.2 }}>
                              {k}. {q.pilihan[k]}
                            </div>
                          ))}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* TYPE C: SOAL URAIAN */}
              {docType === 'uraian' && (
                <div>
                  <h1>
                    Latihan Soal Uraian — {doc.subBabKode}: {doc.subBabJudul}
                  </h1>
                  <p style={{ marginBottom: '8pt' }}>
                    <em>
                      Petunjuk: Jawablah pertanyaan-pertanyaan berikut dengan jelas dan rapi pada garis yang tersedia! (Total skor maksimal: {doc.uraian.reduce((s, u) => s + u.skor, 0)})
                    </em>
                  </p>

                  <ol style={{ marginLeft: '18pt' }}>
                    {doc.uraian.map((u) => (
                      <li
                        key={u.id}
                        className="print-avoid-break"
                        style={{ marginBottom: '10pt', paddingLeft: '2pt' }}
                      >
                        <div style={{ textAlign: 'justify', marginBottom: '2pt' }}>
                          {u.soal}{' '}
                          <span style={{ fontSize: '10pt' }}>
                            <strong>(Skor: {u.skor})</strong>
                          </span>
                        </div>
                        {Array.from({ length: u.jumlahGaris ?? 3 }).map((_, lineIdx) => (
                          <span key={lineIdx} className="print-answer-line" />
                        ))}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Anti-Plagiarism Ownership Stamp per Sub-Bab */}
              <div
                className="flex items-center justify-between pt-2 mt-4"
                style={{ borderTop: '1px solid #000000', fontSize: '8.5pt' }}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={LOGO_URL}
                    alt="Cap Logo Mau Pintar"
                    style={{ width: '20px', height: '20px', objectFit: 'contain' }}
                  />
                  <span>
                    <strong>© Mau Pintar Bimbingan Belajar</strong> · Modul Pendamping Kelas 3 Genap (Sidoarjo/Porong)
                  </span>
                </div>
                <span>Dokumen Resmi — Dilarang Memplagiasi</span>
              </div>
            </div>
          ))}

          {/* SEPARATE TRAILING ANSWER KEY PAGE(S) */}
          {docType !== 'materi' && includeKey && (
            <div className="print-section-break">
              <div
                className="flex items-center gap-3 pb-2 mb-3"
                style={{ borderBottom: '2px solid #000000' }}
              >
                <img
                  src={LOGO_URL}
                  alt="Logo Mau Pintar Bimbingan Belajar"
                  style={{ width: '48px', height: '48px', objectFit: 'contain' }}
                />
                <div className="flex-1">
                  <div style={{ fontSize: '12pt', fontWeight: 700 }}>
                    KUNCI JAWABAN &amp; PEDOMAN PENSKORAN (KHUSUS GURU / ORANG TUA)
                  </div>
                  <div style={{ fontSize: '10pt' }}>
                    Mau Pintar Bimbingan Belajar — Dunia Belajar Kotak · Kelas 3 Semester Genap
                  </div>
                </div>
              </div>

              {selectedDocs.map((doc) => (
                <div key={`key-${doc.id}`} style={{ marginBottom: '14pt' }}>
                  <h2>
                    {doc.mapel} — Bab {doc.babNo} ({doc.subBabKode}: {doc.subBabJudul})
                  </h2>

                  {docType === 'pilgan' ? (
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '8%' }}>No</th>
                          <th style={{ width: '10%' }}>Kunci</th>
                          <th style={{ width: '12%' }}>Level</th>
                          <th style={{ width: '70%' }}>Pembahasan Singkat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {doc.pilgan.map((q, i) => (
                          <tr key={q.id}>
                            <td style={{ textAlign: 'center' }}>{i + 1}</td>
                            <td style={{ textAlign: 'center' }}>
                              <strong>{q.kunci}</strong>
                            </td>
                            <td>{q.level}</td>
                            <td>{q.pembahasan}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '7%' }}>No</th>
                          <th style={{ width: '9%' }}>Skor</th>
                          <th style={{ width: '42%' }}>Kunci Jawaban</th>
                          <th style={{ width: '42%' }}>Pedoman Penskoran</th>
                        </tr>
                      </thead>
                      <tbody>
                        {doc.uraian.map((u, i) => (
                          <tr key={u.id}>
                            <td style={{ textAlign: 'center' }}>{i + 1}</td>
                            <td style={{ textAlign: 'center' }}>{u.skor}</td>
                            <td>{u.kunci}</td>
                            <td>{u.pedoman}</td>
                          </tr>
                        ))}
                        <tr>
                          <td colSpan={1}>
                            <strong>Total</strong>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <strong>{doc.uraian.reduce((s, u) => s + u.skor, 0)}</strong>
                          </td>
                          <td colSpan={2}>Nilai Akhir = Total Skor Diperoleh</td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                </div>
              ))}
            </div>
          )}
          </div>
        </div>
      )}
    </div>
  );
}
