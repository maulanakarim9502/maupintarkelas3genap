/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import {
  AgamaOption,
  AppRoute,
  AppSettings,
  BabMeta,
  MapelMeta,
  QuizAttempt,
  SubBabRef,
  UserProgress,
} from './types/curriculum';
import { findSubBabRef, getAvailableSubBabCount, kurikulumData } from './data/loader';
import {
  clearProgress,
  loadActiveQuizSession,
  loadProgress,
  loadSettings,
  markMateriRead,
  recordQuizResult,
  saveProgress,
  saveSettings,
} from './utils/storage';
import { LOGO_URL, TopBar } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { WorldSelectView } from './components/WorldSelectView';
import { ChapterSelectView } from './components/ChapterSelectView';
import { ChapterWorkspaceView } from './components/ChapterWorkspaceView';
import { PrintCenterView, PrintDocType } from './components/PrintCenterView';
import { ProgressView } from './components/ProgressView';
import { SettingsView } from './components/SettingsView';
import { AboutView } from './components/AboutView';
import { SearchModal } from './components/SearchModal';
import { VoiceGuideDock } from './components/VoiceGuideDock';
import { speakAsRaka } from './utils/voiceGuide';

export default function App() {
  // Check for an active unfinished exam saved locally on this device
  const initialActiveSession = typeof window !== 'undefined' ? loadActiveQuizSession() : null;
  const initialResumedRef = initialActiveSession
    ? findSubBabRef(initialActiveSession.subBabId)
    : null;

  const [route, setRoute] = useState<AppRoute>(() => {
    if (initialResumedRef) return 'belajar';
    if (typeof window !== 'undefined' && window.location.pathname === '/cetak') {
      return 'cetak';
    }
    return 'beranda';
  });
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  const [selectedMapel, setSelectedMapel] = useState<MapelMeta>(
    () => initialResumedRef?.mapel ?? kurikulumData.mapel[0]
  );
  const [selectedBab, setSelectedBab] = useState<BabMeta>(
    () => initialResumedRef?.bab ?? kurikulumData.mapel[0].bab[0]
  );
  const [selectedSubBab, setSelectedSubBab] = useState<SubBabRef>(
    () => initialResumedRef?.subBab ?? kurikulumData.mapel[0].bab[0].subBab[0]
  );
  const [workspaceInitialTab, setWorkspaceInitialTab] = useState<'materi' | 'pilgan' | 'uraian'>(
    () => (initialResumedRef ? 'pilgan' : 'materi')
  );

  const [examLocked, setExamLocked] = useState<boolean>(() => Boolean(initialResumedRef));
  const [lockedTitle, setLockedTitle] = useState<string>(
    () => initialActiveSession?.subBabJudul ?? ''
  );

  const [printPreset, setPrintPreset] = useState<{
    subBabId?: string;
    docType: PrintDocType;
    withKey: boolean;
  }>({ docType: 'materi', withKey: false });

  const [searchOpen, setSearchOpen] = useState(false);

  const availableCount = getAvailableSubBabCount();

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.temaGelap) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveSettings(settings);
  }, [settings]);

  // Persist progress changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Auto voice-dubbing guide (Raka, 10-year-old Indonesian boy) per screen
  useEffect(() => {
    const enabled = settings.pemanduSuaraAktif;
    if (route === 'beranda') {
      void speakAsRaka(
        'Halo teman-teman! Selamat datang di Dunia Belajar Kotak, Mau Pintar! Aku Raka, pemandu belajarmu hari ini. Yuk, tekan tombol Mulai Belajar untuk menjelajahi sembilan mata pelajaran kelas tiga yang seru!',
        'ceria',
        enabled
      );
    } else if (route === 'dunia') {
      void speakAsRaka(
        'Nah, ini dia sembilan dunia mata pelajaran kita! Semuanya sudah terbuka lengkap lho. Pilih satu mata pelajaran yang mau kamu pelajari hari ini ya!',
        'ramah',
        enabled
      );
    } else if (route === 'bab') {
      void speakAsRaka(
        `Asyik! Kita masuk ke pelajaran ${selectedMapel.namaSingkat}. Pilih bab dan sub bab yang mau dipelajari, lalu tekan tombol Buka Sub Bab ya!`,
        'ceria',
        enabled
      );
    } else if (route === 'cetak') {
      void speakAsRaka(
        'Ini Pusat Cetak A4! Ayah, Bunda, atau Bapak Ibu Guru bisa memilih materi, soal pilihan ganda, atau soal uraian untuk dicetak rapi di kertas A4.',
        'ramah',
        enabled
      );
    } else if (route === 'progres') {
      void speakAsRaka(
        'Wah, ini papan progres belajarmu! Semua bintang, nilai ujian, dan XP tersimpan aman di perangkat ini. Keren banget usahamu!',
        'bangga',
        enabled
      );
    } else if (route === 'pengaturan') {
      void speakAsRaka(
        'Di menu Pengaturan, kamu bisa mengatur tema gelap, ukuran huruf bacaan, suara efek, dan PIN guru.',
        'ramah',
        enabled
      );
    } else if (route === 'tentang') {
      void speakAsRaka(
        'Ini halaman Tentang dan Sumber. Semua materi kita disusun rapi mengikuti buku resmi Kurikulum Merdeka dan konteks Sidoarjo serta Porong!',
        'ramah',
        enabled
      );
    }
    // Note: route === 'belajar' cues are triggered inside ChapterWorkspaceView & QuizEngine for exact sub-bab context
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route, selectedMapel.id]);

  const handleExamLockChange = useCallback(
    (locked: boolean, info?: { subBabId: string; title: string }) => {
      setExamLocked(locked);
      setLockedTitle(locked && info ? info.title : '');
      if (locked) {
        setSearchOpen(false);
      }
    },
    []
  );

  // Keep lightweight URL path synced for /cetak convenience (blocked during active exam)
  const navigateTo = (target: AppRoute) => {
    if (examLocked && target !== 'belajar') return;
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (typeof window !== 'undefined') {
      const targetPath = target === 'cetak' ? '/cetak' : '/';
      if (window.location.pathname !== targetPath) {
        try {
          window.history.pushState({ route: target }, '', targetPath);
        } catch {
          // Ignore in restricted iframe origins
        }
      }
    }
  };

  useEffect(() => {
    const onPop = () => {
      if (examLocked) {
        setRoute('belajar');
        return;
      }
      if (window.location.pathname === '/cetak') {
        setRoute('cetak');
      } else {
        setRoute('beranda');
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [examLocked]);

  const handleOpenSubBab = (
    mapel: MapelMeta,
    bab: BabMeta,
    sb: SubBabRef,
    tab: 'materi' | 'pilgan' | 'uraian' = 'materi'
  ) => {
    if (examLocked && sb.id !== selectedSubBab.id) return;
    setSelectedMapel(mapel);
    setSelectedBab(bab);
    setSelectedSubBab(sb);
    setWorkspaceInitialTab(tab);
    setProgress((prev) => ({
      ...prev,
      terakhirDibuka: {
        mapelId: mapel.id,
        babId: bab.id,
        subBabId: sb.id,
        judul: `${mapel.namaSingkat} · ${sb.judul}`,
      },
    }));
    navigateTo('belajar');
  };

  const handleJumpToSubBabById = (subBabId: string) => {
    if (examLocked) return;
    const found = findSubBabRef(subBabId);
    if (!found) return;
    handleOpenSubBab(found.mapel, found.bab, found.subBab, 'materi');
  };

  const handleResumeLast = () => {
    if (examLocked) {
      setRoute('belajar');
      return;
    }
    const active = loadActiveQuizSession();
    if (active) {
      const found = findSubBabRef(active.subBabId);
      if (found) {
        handleOpenSubBab(found.mapel, found.bab, found.subBab, 'pilgan');
        return;
      }
    }
    if (!progress.terakhirDibuka) {
      navigateTo('dunia');
      return;
    }
    handleJumpToSubBabById(progress.terakhirDibuka.subBabId);
  };

  const handleMarkRead = (subBabId: string) => {
    setProgress((prev) => markMateriRead(prev, subBabId));
  };

  const handleFinishQuiz = (attempt: QuizAttempt): number => {
    let earned = 0;
    setProgress((prev) => {
      const res = recordQuizResult(prev, attempt);
      earned = res.earnedXp;
      return res.next;
    });
    return earned || Math.max(15, Math.round(attempt.benar * 5 + attempt.bintang * 10));
  };

  const handleOpenPrint = (
    subBabId: string,
    docType: PrintDocType,
    withKey = false
  ) => {
    if (examLocked) return;
    setPrintPreset({ subBabId, docType, withKey });
    navigateTo('cetak');
  };

  const handleChangeAgama = (agama: AgamaOption) => {
    setSettings((prev) => ({ ...prev, agamaAktif: agama }));
  };

  return (
    <div className="min-h-screen sky-canvas flex flex-col">
      {examLocked ? (
        <header className="sticky top-0 z-40 bg-[#1f2328] text-white border-b-4 border-rose-700 px-4 py-2.5 no-print">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={LOGO_URL}
                alt="Logo Mau Pintar"
                className="w-8 h-8 object-contain shrink-0"
              />
              <div className="min-w-0">
                <p className="font-pixel text-xs font-bold text-amber-300 truncate">
                  Mau Pintar · Ujian Sedang Berlangsung
                </p>
                <p className="text-[11px] text-slate-300 truncate">
                  {lockedTitle || selectedSubBab.judul}
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-700 text-white text-xs font-bold shrink-0">
              <Lock className="w-3.5 h-3.5" />
              <span>Terkunci</span>
            </div>
          </div>
        </header>
      ) : (
        <TopBar
          route={route}
          onNavigate={navigateTo}
          onOpenSearch={() => setSearchOpen(true)}
          soundEnabled={settings.suaraAktif}
        />
      )}

      <div className="flex-1">
        {route === 'beranda' && (
          <HomeView
            progress={progress}
            availableCount={availableCount}
            onNavigate={navigateTo}
            onResumeLast={handleResumeLast}
            soundEnabled={settings.suaraAktif}
          />
        )}

        {route === 'dunia' && (
          <WorldSelectView
            progress={progress}
            settings={settings}
            onSelectMapel={(mapel) => {
              setSelectedMapel(mapel);
              navigateTo('bab');
            }}
            onChangeAgama={handleChangeAgama}
            onBack={() => navigateTo('beranda')}
          />
        )}

        {route === 'bab' && (
          <ChapterSelectView
            mapel={selectedMapel}
            progress={progress}
            soundEnabled={settings.suaraAktif}
            onBack={() => navigateTo('dunia')}
            onOpenSubBab={(bab, sb) => handleOpenSubBab(selectedMapel, bab, sb, 'materi')}
          />
        )}

        {route === 'belajar' && (
          <ChapterWorkspaceView
            mapel={selectedMapel}
            bab={selectedBab}
            subBabRef={selectedSubBab}
            settings={settings}
            progress={progress}
            initialTab={workspaceInitialTab}
            examLocked={examLocked}
            onExamLockChange={handleExamLockChange}
            onSelectSubBab={(sb) => handleOpenSubBab(selectedMapel, selectedBab, sb, 'materi')}
            onBackToChapters={() => navigateTo('bab')}
            onMarkRead={handleMarkRead}
            onFinishQuiz={handleFinishQuiz}
            onOpenPrint={handleOpenPrint}
          />
        )}

        {route === 'cetak' && (
          <PrintCenterView
            initialSubBabId={printPreset.subBabId}
            initialDocType={printPreset.docType}
            initialWithKey={printPreset.withKey}
            soundEnabled={settings.suaraAktif}
            onBack={() => navigateTo('beranda')}
          />
        )}

        {route === 'progres' && (
          <ProgressView
            progress={progress}
            soundEnabled={settings.suaraAktif}
            teacherPin={settings.pinGuru}
            onBack={() => navigateTo('beranda')}
            onJumpToSubBab={handleJumpToSubBabById}
            onResetProgress={() => setProgress(clearProgress())}
          />
        )}

        {route === 'pengaturan' && (
          <SettingsView
            settings={settings}
            onUpdate={setSettings}
            onBack={() => navigateTo('beranda')}
          />
        )}

        {route === 'tentang' && (
          <AboutView
            soundEnabled={settings.suaraAktif}
            onBack={() => navigateTo('beranda')}
          />
        )}
      </div>

      {/* Global Search Modal (disabled during locked exam) */}
      <SearchModal
        open={searchOpen && !examLocked}
        onClose={() => setSearchOpen(false)}
        onJumpToSubBab={handleJumpToSubBabById}
        soundEnabled={settings.suaraAktif}
      />

      {/* Floating Voice Dubbing Guide (Raka, 10yo Indonesian boy) */}
      <VoiceGuideDock
        enabled={settings.pemanduSuaraAktif}
        examLocked={examLocked}
        onToggleEnabled={() =>
          setSettings((prev) => ({
            ...prev,
            pemanduSuaraAktif: !prev.pemanduSuaraAktif,
          }))
        }
      />
    </div>
  );
}
