import React, { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { AppRoute } from '../types/curriculum';
import { playClickSound } from '../utils/sound';

export const LOGO_URL = '/assets/aistudio/logo_maupintar_282e2273.png';

interface TopBarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  soundEnabled: boolean;
}

const NAV_ITEMS: { id: AppRoute; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'dunia', label: 'Pilih Dunia' },
  { id: 'progres', label: 'Dunia Saya' },
  { id: 'cetak', label: 'Cetak' },
  { id: 'tentang', label: 'Sumber' },
];

export function TopBar({ route, onNavigate, onOpenSearch, soundEnabled }: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (target: AppRoute) => {
    playClickSound(soundEnabled);
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#f7f4ec]/95 dark:bg-[#161c26]/95 backdrop-blur-sm border-b-[3px] border-[#1f2328] dark:border-[#090c10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand with Mau Pintar Logo + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
        >
          <img
            src={LOGO_URL}
            alt="Logo Mau Pintar Bimbingan Belajar"
            className="w-9 h-9 object-contain shrink-0"
          />
          <span className="font-pixel text-sm sm:text-base font-bold text-[#1e242b] dark:text-slate-100 whitespace-nowrap shrink-0">
            Dunia Belajar Kotak
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-700 dark:text-slate-300">
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.id ||
              (item.id === 'dunia' && (route === 'bab' || route === 'belajar'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                  active
                    ? 'text-[#2f6e33] dark:text-emerald-400 border-[#2f6e33] dark:border-emerald-400'
                    : 'border-transparent hover:text-[#1e242b] dark:hover:text-white hover:border-slate-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onOpenSearch();
            }}
            className="pixel-btn pixel-btn-emerald px-3 sm:px-4 py-1.5 text-xs sm:text-sm min-h-[38px] whitespace-nowrap shrink-0"
            aria-label="Cari materi dan kosakata"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Cari Materi</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              setMenuOpen((v) => !v);
            }}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-[#1f2328] dark:border-slate-700 bg-[#ebe6d9] dark:bg-slate-800 text-slate-900 dark:text-slate-100 cursor-pointer"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t-2 border-[#1f2328] dark:border-slate-800 bg-[#f7f4ec] dark:bg-[#161c26] px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.id ||
              (item.id === 'dunia' && (route === 'bab' || route === 'belajar'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 text-sm font-bold cursor-pointer ${
                  active
                    ? 'bg-[#2f6e33] text-white'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('pengaturan')}
            className={`w-full text-left px-3 py-2.5 text-sm font-bold cursor-pointer ${
              route === 'pengaturan'
                ? 'bg-[#2f6e33] text-white'
                : 'text-slate-800 dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            Pengaturan
          </button>
        </div>
      )}
    </header>
  );
}
