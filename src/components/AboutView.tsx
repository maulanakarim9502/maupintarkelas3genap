import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SubBabData } from '../types/curriculum';
import { kurikulumData, loadAllAvailableSubBabs } from '../data/loader';
import { playClickSound } from '../utils/sound';
import { LOGO_URL } from './TopBar';

interface AboutViewProps {
  soundEnabled: boolean;
  onBack: () => void;
}

type AboutTab = 'ringkas' | 'pemetaan' | 'kredit';

export function AboutView({ soundEnabled, onBack }: AboutViewProps) {
  const [tab, setTab] = useState<AboutTab>('ringkas');
  const [allData, setAllData] = useState<SubBabData[]>([]);

  useEffect(() => {
    loadAllAvailableSubBabs().then(setAllData);
  }, []);

  const allImages = allData.flatMap((d) =>
    d.gambar.map((g) => ({
      mapel: d.mapel,
      bab: `Bab ${d.babNo} · ${d.subBabJudul}`,
      ...g,
    }))
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16">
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
          <span>Menu Utama</span>
        </button>
      </div>

      <div className="pixel-panel p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b-2 border-[#dfd9c8] dark:border-slate-700">
          <img
            src={LOGO_URL}
            alt="Logo Mau Pintar Bimbingan Belajar"
            className="w-16 h-16 object-contain shrink-0 bg-white p-1 border-2 border-[#1f2328]"
          />
          <div>
            <h1 className="font-pixel text-2xl font-bold text-slate-900 dark:text-white">
              Tentang, Sumber &amp; Verifikasi
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
              Dunia Belajar Kotak · Mau Pintar Bimbingan Belajar · SD/MI Kelas 3 Semester Genap (Fase B)
            </p>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'ringkas', label: 'Tentang & Kejujuran Sumber' },
              { id: 'pemetaan', label: 'Tabel Pemetaan Kurikulum (9 Mapel)' },
              { id: 'kredit', label: 'Daftar Kredit Gambar' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setTab(item.id);
              }}
              className={`pixel-btn px-4 py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                tab === item.id ? 'pixel-btn-emerald' : 'pixel-btn-paper'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'ringkas' && (
          <div className="space-y-5 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed max-w-4xl">
            <section className="space-y-2">
              <h2 className="font-pixel text-base font-bold text-slate-900 dark:text-white">
                Tujuan Aplikasi
              </h2>
              <p>
                <strong>Dunia Belajar Kotak</strong> dirancang khusus untuk siswa kelas 3 SD/MI (usia 8–9 tahun), guru, dan orang tua di <strong>Kabupaten Sidoarjo, khususnya Kecamatan Porong</strong>. Seluruh penjelasan materi ditulis ulang dengan bahasa yang ramah anak, kalimat pendek, dan contoh dekat dengan kehidupan sehari-hari (Sungai Porong, Candi Pari, tambak bandeng, kerupuk udang, petis, tas Tanggulangin, dan unggah-ungguh Bahasa Jawa).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-pixel text-base font-bold text-slate-900 dark:text-white">
                Acuan Regulasi Resmi
              </h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  <strong>{kurikulumData.regulasiCp.nomor}</strong> — {kurikulumData.regulasiCp.tentang}.
                </li>
                <li>
                  Buku teks utama siswa dan panduan guru kelas III Kurikulum Merdeka dari Pusat Perbukuan Kemendikbudristek (<span className="font-code text-xs">buku.kemdikbud.go.id</span>).
                </li>
                <li>
                  Pedoman Muatan Lokal Wajib Bahasa Jawa Provinsi Jawa Timur (Tantri Basa Kelas 3).
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-pixel text-base font-bold text-slate-900 dark:text-white">
                Prinsip Kejujuran Sumber &amp; Keamanan Anak
              </h2>
              <ul className="list-disc pl-6 space-y-1">
                <li>
                  Sub bab yang nomor halamannya belum dicocokkan langsung dengan PDF buku cetakan sekolah secara transparan ditandai <strong>Belum Terverifikasi Halaman</strong> (<span className="font-code text-xs">verifikasi: false</span>) dan dicatat di berkas <span className="font-code text-xs">CATATAN_VERIFIKASI.md</span>.
                </li>
                <li>
                  Tema blok pixel, ikon SVG, pola tekstur CSS, dan efek suara Web Audio dibuat orisinal — tidak memakai logo, nama merek, karakter, atau tekstur milik game berhak cipta.
                </li>
                <li>
                  Bebas iklan, tidak ada pelacak, tidak ada pengumpulan data pribadi. Semua skor, bintang, XP, dan pengaturan tersimpan lokal di perangkat (<span className="font-code text-xs">localStorage</span>).
                </li>
              </ul>
            </section>
          </div>
        )}

        {tab === 'pemetaan' && (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Pemetaan seluruh 9 mata pelajaran Kelas 3 Semester Genap berdasarkan SK Kepala BSKAP No. 032/H/KR/2024. Unggah PDF buku pegangan sekolah bila ingin mencocokkan nomor halaman tepat atau menambah bab lainnya.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-700 text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Mapel</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Bab</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Sub Bab</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">CP / ATP Ringkas</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Halaman</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {kurikulumData.mapel.flatMap((m) =>
                    m.bab.flatMap((b) =>
                      b.subBab.map((sb) => (
                        <tr key={sb.id} className="bg-white dark:bg-slate-900">
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-bold">
                            {m.namaSingkat}
                            {m.opsional && <span className="block text-[11px] font-normal text-slate-500">(Opsional)</span>}
                            {m.muatanLokal && <span className="block text-[11px] font-normal text-slate-500">(Mulok Jatim)</span>}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                            Bab {b.babNo}: {b.judul}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-semibold">
                            {sb.kode}: {sb.judul}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 text-xs">
                            {sb.atp}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 text-xs">
                            {sb.halamanBuku}
                          </td>
                          <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 text-xs font-bold whitespace-nowrap">
                            {sb.tersedia ? (
                              <span className="text-[#2f6e33] dark:text-emerald-400">
                                Aktif (20 PG + 10 Uraian)
                              </span>
                            ) : (
                              <span className="text-slate-500 dark:text-slate-400">
                                Terpetakan
                              </span>
                            )}
                            <span className="block font-normal text-[11px] text-amber-700 dark:text-amber-400">
                              {sb.verifikasi ? 'Hal. terverifikasi' : 'Hal. perlu cek PDF'}
                            </span>
                          </td>
                        </tr>
                      ))
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'kredit' && (
          <div className="space-y-4">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Seluruh 27 slot visual materi telah aktif: <strong>6 ilustrasi utama</strong> dibuat menggunakan <strong>Gemini Nano Banana</strong> dan <strong>21 diagram berlabel</strong> dibuat menggunakan <strong>SVG vektor internal</strong> agar tetap tajam saat dibaca di layar maupun dicetak hitam-putih pada kertas A4.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border-2 border-[#2b2924] dark:border-slate-700 text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#ebe5d5] dark:bg-slate-800 text-left">
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Aset / Sub Bab</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Keterangan (Caption)</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Pembuat / Sumber</th>
                    <th className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-extrabold">Lisensi / Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white dark:bg-slate-900">
                    <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 font-bold">
                      Logo Aplikasi
                    </td>
                    <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                      Logo resmi Mau Pintar Bimbingan Belajar (&ldquo;Tak Perlu Ragu · Prestasi Menunggu&rdquo;)
                    </td>
                    <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                      Diunggah langsung oleh pemilik proyek
                    </td>
                    <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2 text-[#2f6e33] dark:text-emerald-400 font-bold">
                      Terpasang (Milik Pemilik)
                    </td>
                  </tr>
                  {allImages.map((img, i) => (
                    <tr key={`${img.id}-${i}`} className="bg-white dark:bg-slate-900">
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        <span className="font-bold block">{img.mapel}</span>
                        <span className="text-xs text-slate-500">{img.bab}</span>
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        {img.caption}
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        {img.pembuat}
                      </td>
                      <td className="border border-[#2b2924] dark:border-slate-700 px-3 py-2">
                        {img.file ? img.lisensi : `${img.lisensi} — Placeholder aktif`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
