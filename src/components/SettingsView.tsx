import React, { useState } from 'react';
import { ArrowLeft, Check, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { AgamaOption, AppSettings, FontSizeOption } from '../types/curriculum';
import { kurikulumData } from '../data/loader';
import { playClickSound, playCorrectSound } from '../utils/sound';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdate: (next: AppSettings) => void;
  onBack: () => void;
}

const FONT_OPTIONS: { id: FontSizeOption; label: string; sample: string }[] = [
  { id: 'kecil', label: 'Kecil', sample: '15px' },
  { id: 'sedang', label: 'Sedang (Bawaan)', sample: '17px' },
  { id: 'besar', label: 'Besar', sample: '19px' },
  { id: 'sangat-besar', label: 'Sangat Besar', sample: '21px' },
];

export function SettingsView({ settings, onUpdate, onBack }: SettingsViewProps) {
  const [newPin, setNewPin] = useState(settings.pinGuru);
  const [pinMsg, setPinMsg] = useState('');

  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newPin.trim();
    if (!/^\d{4,8}$/.test(cleaned)) {
      setPinMsg('PIN harus berupa 4 sampai 8 digit angka.');
      return;
    }
    playCorrectSound(settings.suaraAktif);
    onUpdate({ ...settings, pinGuru: cleaned });
    setPinMsg('PIN Mode Guru berhasil diperbarui.');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-16">
      <div className="mb-6">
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
      </div>

      <div className="pixel-panel p-6 sm:p-8 space-y-7">
        <div className="pb-4 border-b-2 border-[#dfd9c8] dark:border-slate-700">
          <h1 className="font-pixel text-2xl font-bold text-slate-900 dark:text-white">
            Pengaturan
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Semua pengaturan disimpan secara lokal di perangkat ini tanpa mengirim data pribadi ke mana pun.
          </p>
        </div>

        {/* Theme */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Mode Tampilan Layar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Pilih mode terang (siang) atau mode gelap (malam). Mode cetak A4 tetap putih polos.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playClickSound(settings.suaraAktif);
              onUpdate({ ...settings, temaGelap: !settings.temaGelap });
            }}
            className="pixel-btn pixel-btn-paper px-4 py-2 text-sm"
          >
            {settings.temaGelap ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Ganti ke Mode Terang</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-700" />
                <span>Ganti ke Mode Gelap</span>
              </>
            )}
          </button>
        </section>

        {/* Font Size */}
        <section className="pt-5 border-t border-[#e5dfd0] dark:border-slate-700 space-y-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Ukuran Huruf Bacaan Layar
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Hanya memengaruhi teks materi di layar (tidak mengubah ukuran cetak A4 Times New Roman 11 pt).
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {FONT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  playClickSound(settings.suaraAktif);
                  onUpdate({ ...settings, ukuranHuruf: opt.id });
                }}
                className={`px-3 py-2.5 text-xs font-bold border-2 cursor-pointer text-center ${
                  settings.ukuranHuruf === opt.id
                    ? 'bg-[#2f6e33] text-white border-[#1f2328]'
                    : 'bg-[#f7f4ec] dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-[#3a352c] dark:border-slate-600'
                }`}
              >
                <div>{opt.label}</div>
                <div className="font-code text-[10px] opacity-80 mt-0.5">{opt.sample}</div>
              </button>
            ))}
          </div>
          <p className={`p-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 reading-${settings.ukuranHuruf}`}>
            Contoh teks bacaan: Ayo kita belajar mengenal denah rumah dan Candi Pari di Kecamatan Porong, Kabupaten Sidoarjo!
          </p>
        </section>

        {/* Sound */}
        <section className="pt-5 border-t border-[#e5dfd0] dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Efek Suara Tombol &amp; Kuis
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Bunyi klik ringan buatan sendiri memakai Web Audio API.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const nextVal = !settings.suaraAktif;
              onUpdate({ ...settings, suaraAktif: nextVal });
              if (nextVal) playCorrectSound(true);
            }}
            className={`pixel-btn px-4 py-2 text-sm ${
              settings.suaraAktif ? 'pixel-btn-emerald' : 'pixel-btn-paper'
            }`}
          >
            {settings.suaraAktif ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Suara: Aktif</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span>Suara: Mati</span>
              </>
            )}
          </button>
        </section>

        {/* Optional Subjects & Religion */}
        <section className="pt-5 border-t border-[#e5dfd0] dark:border-slate-700 space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Mata Pelajaran &amp; Agama
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label htmlFor="agama-select" className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Pendidikan Agama Bawaan:
            </label>
            <select
              id="agama-select"
              value={settings.agamaAktif}
              onChange={(e) =>
                onUpdate({ ...settings, agamaAktif: e.target.value as AgamaOption })
              }
              className="px-3 py-2 text-sm font-bold bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-600 text-slate-900 dark:text-white"
            >
              {kurikulumData.agamaTersedia.map((ag) => (
                <option key={ag.id} value={ag.id}>
                  {ag.label} {ag.tersedia ? '(Tersedia)' : '(Segera hadir)'}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
              Tampilkan mapel opsional Bahasa Inggris
            </span>
            <input
              type="checkbox"
              checked={settings.tampilkanBahasaInggris}
              onChange={(e) =>
                onUpdate({ ...settings, tampilkanBahasaInggris: e.target.checked })
              }
              className="w-5 h-5 accent-[#2f6e33]"
            />
          </label>
        </section>

        {/* Teacher PIN */}
        <section className="pt-5 border-t border-[#e5dfd0] dark:border-slate-700">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
            PIN Mode Guru (Kunci Soal Uraian)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            PIN dipakai untuk membuka kunci jawaban &amp; pedoman penskoran pada halaman Soal Uraian. Bawaan: <span className="font-code font-bold">1234</span>.
          </p>
          <form onSubmit={handleSavePin} className="mt-3 flex flex-wrap items-center gap-2.5">
            <input
              type="text"
              inputMode="numeric"
              maxLength={8}
              value={newPin}
              onChange={(e) => {
                setNewPin(e.target.value);
                setPinMsg('');
              }}
              placeholder="4-8 digit angka"
              className="w-44 px-3 py-2 text-sm font-code font-bold bg-white dark:bg-slate-900 border-2 border-[#1f2328] dark:border-slate-600 text-slate-900 dark:text-white"
            />
            <button type="submit" className="pixel-btn pixel-btn-sky px-4 py-2 text-sm">
              <Check className="w-4 h-4" />
              <span>Simpan PIN</span>
            </button>
          </form>
          {pinMsg && (
            <p className="mt-2 text-xs font-bold text-[#2f6e33] dark:text-emerald-400">{pinMsg}</p>
          )}
        </section>
      </div>
    </div>
  );
}
