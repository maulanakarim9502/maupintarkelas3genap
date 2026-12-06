export type ChoiceKey = 'A' | 'B' | 'C' | 'D';
export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';
export type AgamaOption = 'islam' | 'kristen' | 'katolik' | 'hindu' | 'buddha' | 'khonghucu';
export type FontSizeOption = 'kecil' | 'sedang' | 'besar' | 'sangat-besar';
export type IconKey =
  | 'lamp'
  | 'shield'
  | 'book'
  | 'calculator'
  | 'compass'
  | 'runner'
  | 'palette'
  | 'globe'
  | 'scroll';

export interface SumberMeta {
  jenis: 'buku' | 'regulasi' | 'artikel';
  judul: string;
  penulis?: string;
  penerbit: string;
  tahun: number;
  kurikulum?: string;
  halaman: string;
  url?: string;
  tanggalAkses?: string;
}

export interface KosakataItem {
  istilah: string;
  arti: string;
  contoh: string;
}

export interface GambarMeta {
  id: string;
  file: string;
  caption: string;
  alt: string;
  sumberUrl: string;
  pembuat: string;
  lisensi: string;
  catatan?: string;
}

export type MateriBlok =
  | {
      tipe: 'subjudul';
      isi: string;
    }
  | {
      tipe: 'paragraf';
      isi: string;
    }
  | {
      tipe: 'daftar';
      judul?: string;
      berurut?: boolean;
      item: string[];
    }
  | {
      tipe: 'tabel';
      judul?: string;
      header: string[];
      baris: string[][];
    }
  | {
      tipe: 'rumus';
      judul: string;
      isi: string;
      keterangan?: string;
    }
  | {
      tipe: 'kotakFakta';
      judul: string;
      isi: string;
    }
  | {
      tipe: 'latihanSingkat';
      judul: string;
      pertanyaan: string;
      petunjuk: string;
      jawaban: string;
    }
  | {
      tipe: 'gambar';
      gambarId: string;
    };

export interface SoalPilgan {
  id: string;
  indikator: string;
  soal: string;
  pilihan: Record<ChoiceKey, string>;
  kunci: ChoiceKey;
  pembahasan: string;
  level: DifficultyLevel;
}

export interface SoalUraian {
  id: string;
  indikator: string;
  soal: string;
  skor: number;
  kunci: string;
  pedoman: string;
  jumlahGaris?: number;
}

export interface SubBabData {
  id: string;
  mapelId: string;
  mapel: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabKode: string;
  subBabJudul: string;
  verifikasi: boolean;
  catatanVerifikasi?: string;
  agama?: AgamaOption;
  cp: string[];
  atp: string[];
  kosakata: KosakataItem[];
  pertanyaanPemantik: string[];
  materi: MateriBlok[];
  tahukahKamu: string;
  rangkuman: string[];
  sumber: SumberMeta[];
  pilgan: SoalPilgan[];
  uraian: SoalUraian[];
  gambar: GambarMeta[];
}

export interface SubBabRef {
  id: string;
  subBabNo: number;
  kode: string;
  judul: string;
  cpTerkait: string;
  atp: string;
  halamanBuku: string;
  verifikasi: boolean;
  dataPath: string | null;
  tersedia: boolean;
}

export interface BabMeta {
  id: string;
  babNo: number;
  judul: string;
  ringkasan: string;
  bukuAcuan: string;
  halaman: string;
  verifikasi: boolean;
  subBab: SubBabRef[];
}

export interface MapelMeta {
  id: string;
  nama: string;
  namaSingkat: string;
  icon: IconKey;
  warnaAccent: string;
  opsional?: boolean;
  muatanLokal?: boolean;
  mendukungAgama?: boolean;
  deskripsi: string;
  bukuUtama: {
    judul: string;
    penulis: string;
    penerbit: string;
    tahun: number;
    url: string;
    verifikasi: boolean;
  };
  bab: BabMeta[];
}

export interface KurikulumMap {
  namaAplikasi: string;
  penyelenggara: string;
  jenjang: string;
  kelas: string;
  semester: string;
  fase: string;
  konteksLokal: string;
  regulasiCp: {
    nomor: string;
    tentang: string;
    tahun: number;
    tautan: string;
  };
  terakhirDiperbarui: string;
  agamaTersedia: { id: AgamaOption; label: string; tersedia: boolean }[];
  mapel: MapelMeta[];
}

export interface ExamViolation {
  waktu: string;
  alasan: string;
}

export interface QuizAttempt {
  subBabId: string;
  mapelId: string;
  mapelNama: string;
  subBabJudul: string;
  skor: number;
  benar: number;
  salah: number;
  total: number;
  bintang: 0 | 1 | 2 | 3;
  durasiDetik: number;
  tanggal: string;
  pelanggaran?: number;
}

export interface ActiveQuizSession {
  subBabId: string;
  mapelId: string;
  mapelNama: string;
  subBabJudul: string;
  isShuffled: boolean;
  questionOrder: string[];
  optionMaps: Record<string, ChoiceKey[]>;
  currentIdx: number;
  answers: Record<string, ChoiceKey>;
  elapsedSec: number;
  startedAt: string;
  lastSavedAt: string;
  violations: number;
  violationLog: ExamViolation[];
  suspendedByViolations: boolean;
}

export interface CompletedQuizRecord {
  subBabId: string;
  attempt: QuizAttempt;
  isShuffled: boolean;
  questionOrder: string[];
  optionMaps: Record<string, ChoiceKey[]>;
  answers: Record<string, ChoiceKey>;
  earnedXp: number;
  violations: number;
  violationLog: ExamViolation[];
  completedAt: string;
}

export interface UserProgress {
  xp: number;
  bestScores: Record<
    string,
    {
      skor: number;
      bintang: 0 | 1 | 2 | 3;
      benar: number;
      total: number;
      terakhir: string;
    }
  >;
  materiDibaca: string[];
  riwayatKuis: QuizAttempt[];
  terakhirDibuka?: {
    mapelId: string;
    babId: string;
    subBabId: string;
    judul: string;
  };
}

export interface AppSettings {
  temaGelap: boolean;
  ukuranHuruf: FontSizeOption;
  suaraAktif: boolean;
  pemanduSuaraAktif: boolean;
  pinGuru: string;
  agamaAktif: AgamaOption;
  tampilkanBahasaInggris: boolean;
}

export type AppRoute =
  | 'beranda'
  | 'dunia'
  | 'bab'
  | 'belajar'
  | 'progres'
  | 'cetak'
  | 'pengaturan'
  | 'tentang';
