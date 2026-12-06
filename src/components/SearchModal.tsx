import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { SubBabData } from '../types/curriculum';
import { loadAllAvailableSubBabs } from '../data/loader';
import { playClickSound } from '../utils/sound';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onJumpToSubBab: (subBabId: string) => void;
  soundEnabled: boolean;
}

interface SearchHit {
  subBabId: string;
  mapel: string;
  judul: string;
  jenis: 'Sub Bab' | 'Kosakata' | 'Rangkuman';
  cuplikan: string;
}

export function SearchModal({ open, onClose, onJumpToSubBab, soundEnabled }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [allData, setAllData] = useState<SubBabData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoading(true);
    loadAllAvailableSubBabs()
      .then((items) => {
        if (active) setAllData(items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allData.map((d) => ({
        subBabId: d.id,
        mapel: d.mapel,
        judul: `Bab ${d.babNo} · ${d.subBabJudul}`,
        jenis: 'Sub Bab',
        cuplikan: d.rangkuman[0] ?? d.babJudul,
      }));
    }

    const hits: SearchHit[] = [];
    for (const d of allData) {
      if (
        d.subBabJudul.toLowerCase().includes(q) ||
        d.babJudul.toLowerCase().includes(q) ||
        d.mapel.toLowerCase().includes(q)
      ) {
        hits.push({
          subBabId: d.id,
          mapel: d.mapel,
          judul: `Bab ${d.babNo} · ${d.subBabJudul}`,
          jenis: 'Sub Bab',
          cuplikan: d.rangkuman[0] ?? '',
        });
      }

      for (const k of d.kosakata) {
        if (
          k.istilah.toLowerCase().includes(q) ||
          k.arti.toLowerCase().includes(q) ||
          k.contoh.toLowerCase().includes(q)
        ) {
          hits.push({
            subBabId: d.id,
            mapel: d.mapel,
            judul: k.istilah,
            jenis: 'Kosakata',
            cuplikan: `${k.arti} (${d.subBabJudul})`,
          });
        }
      }

      for (const r of d.rangkuman) {
        if (r.toLowerCase().includes(q)) {
          hits.push({
            subBabId: d.id,
            mapel: d.mapel,
            judul: d.subBabJudul,
            jenis: 'Rangkuman',
            cuplikan: r,
          });
        }
      }
    }
    return hits.slice(0, 24);
  }, [allData, query]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-start justify-center p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Cari materi dan kosakata"
      onClick={onClose}
    >
      <div
        className="pixel-panel w-full max-w-2xl overflow-hidden flex flex-col max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b-2 border-[#dfd9c8] dark:border-slate-700 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-500 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari materi atau kosakata (misalnya: Candi Pari, pecahan, denah, krama)..."
            autoFocus
            className="flex-1 bg-transparent text-sm sm:text-base font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onClose();
            }}
            className="p-1.5 text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            aria-label="Tutup pencarian"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-3 sm:p-4 divide-y divide-[#e5dfd0] dark:divide-slate-700">
          {loading ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Memuat indeks materi...
            </p>
          ) : results.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-600 dark:text-slate-400">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain seperti <strong>denah</strong>, <strong>pecahan</strong>, <strong>poster</strong>, atau <strong>krama</strong>.
            </p>
          ) : (
            results.map((hit, idx) => (
              <button
                key={`${hit.subBabId}-${hit.jenis}-${idx}`}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onJumpToSubBab(hit.subBabId);
                  onClose();
                }}
                className="w-full text-left py-3 px-2.5 hover:bg-[#efeadd] dark:hover:bg-slate-800/80 transition-colors cursor-pointer flex items-start gap-3"
              >
                <BookOpen className="w-4 h-4 text-[#2f6e33] dark:text-emerald-400 shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    {hit.jenis} · {hit.mapel}
                  </p>
                  <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                    {hit.judul}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5 line-clamp-2">
                    {hit.cuplikan}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
