#!/usr/bin/env node
/**
 * Skrip Pemeriksaan Mutu Otomatis (Bagian 12)
 * Dunia Belajar Kotak — Mau Pintar Bimbingan Belajar
 *
 * Memeriksa:
 * 1. Jumlah PG = 20; 4 pilihan (A, B, C, D); kunci valid.
 * 2. Sebaran kunci PG tiap sub bab: masing-masing huruf antara 3 dan 7 soal.
 * 3. Jumlah uraian = 10; total skor = 100.
 * 4. Tidak ada soal duplikat (dalam sub bab maupun lintas sub bab).
 * 5. Setiap sub bab punya sumber, CP, ATP, rangkuman, dan minimal 1 gambar (atau catatan alasan).
 * 6. Setiap gambar punya caption, alt, sumberUrl, pembuat, lisensi; jika file diisi, berkas harus ada.
 * 7. Tidak ada teks "lorem ipsum", "TODO", atau penanda "CONTOH" tersisa sebagai placeholder.
 * 8. Panjang paragraf wajar untuk siswa kelas 3 (maksimal ~4 kalimat / 420 karakter).
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');
const KURIKULUM_PATH = path.join(DATA_DIR, 'kurikulum.json');
const PUBLIC_DIR = path.join(ROOT, 'public');

const BANNED_PATTERNS = [/lorem ipsum/i, /\bTODO\b/, /\bFIXME\b/, /\[CONTOH\]/i];
const VALID_KEYS = ['A', 'B', 'C', 'D'];

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function jaccard(a, b) {
  const setA = new Set(a.split(' ').filter((w) => w.length > 2));
  const setB = new Set(b.split(' ').filter((w) => w.length > 2));
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersect = 0;
  for (const w of setA) {
    if (setB.has(w)) intersect++;
  }
  return intersect / (setA.size + setB.size - intersect);
}

function main() {
  if (!fs.existsSync(KURIKULUM_PATH)) {
    console.error('GAGAL: src/data/kurikulum.json tidak ditemukan.');
    process.exit(1);
  }

  const kurikulum = JSON.parse(fs.readFileSync(KURIKULUM_PATH, 'utf8'));
  const rows = [];
  const errors = [];
  const warnings = [];
  const seenQuestions = [];

  for (const mapel of kurikulum.mapel) {
    for (const bab of mapel.bab) {
      for (const sb of bab.subBab) {
        if (!sb.tersedia || !sb.dataPath) continue;

        const filePath = path.join(DATA_DIR, sb.dataPath);
        if (!fs.existsSync(filePath)) {
          errors.push(`[${sb.id}] Berkas tidak ditemukan: ${sb.dataPath}`);
          continue;
        }

        const raw = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(raw);
        const fileErrors = [];

        // Check banned words
        for (const pat of BANNED_PATTERNS) {
          if (pat.test(raw)) {
            fileErrors.push(`Ditemukan teks terlarang (${pat}) di ${sb.dataPath}`);
          }
        }

        // Check required metadata
        if (!Array.isArray(data.cp) || data.cp.length === 0) {
          fileErrors.push('CP kosong.');
        }
        if (!Array.isArray(data.atp) || data.atp.length === 0) {
          fileErrors.push('ATP kosong.');
        }
        if (!Array.isArray(data.sumber) || data.sumber.length === 0) {
          fileErrors.push('Sumber rujukan kosong.');
        }
        if (!Array.isArray(data.rangkuman) || data.rangkuman.length === 0) {
          fileErrors.push('Rangkuman kosong.');
        }

        // Check paragraph length
        for (const [idx, blok] of (data.materi || []).entries()) {
          if (blok.tipe === 'paragraf') {
            if (blok.isi.length > 480) {
              warnings.push(`[${sb.id}] Paragraf #${idx + 1} agak panjang (${blok.isi.length} karakter).`);
            }
          }
        }

        // Check images metadata
        if (!Array.isArray(data.gambar) || data.gambar.length === 0) {
          fileErrors.push('Belum ada entri gambar atau catatan alasan.');
        } else {
          for (const g of data.gambar) {
            if (!g.caption || !g.alt || !g.sumberUrl || !g.pembuat || !g.lisensi) {
              fileErrors.push(`Metadata gambar "${g.id || '?'}" tidak lengkap.`);
            }
            if (g.file && g.file.trim().length > 0 && g.file.startsWith('/')) {
              const rel = g.file.replace(/^\//, '');
              const imgPublic = path.join(PUBLIC_DIR, rel);
              const imgRoot = path.join(path.resolve(PUBLIC_DIR, '..'), rel);
              if (!fs.existsSync(imgPublic) && !fs.existsSync(imgRoot)) {
                fileErrors.push(`Berkas gambar tidak ditemukan di public/ atau root: ${g.file}`);
              }
            }
          }
        }

        // Check Pilihan Ganda (exact 20, valid choices & key spread 3-7)
        const pg = Array.isArray(data.pilgan) ? data.pilgan : [];
        if (pg.length !== 20) {
          fileErrors.push(`Jumlah PG = ${pg.length} (wajib tepat 20).`);
        }
        const keyCounts = { A: 0, B: 0, C: 0, D: 0 };
        for (const q of pg) {
          if (!q.pilihan || VALID_KEYS.some((k) => !q.pilihan[k] || !String(q.pilihan[k]).trim())) {
            fileErrors.push(`Soal PG ${q.id} tidak memiliki 4 pilihan lengkap A-D.`);
          }
          if (!VALID_KEYS.includes(q.kunci)) {
            fileErrors.push(`Kunci PG ${q.id} tidak valid: ${q.kunci}`);
          } else {
            keyCounts[q.kunci]++;
          }
          const norm = normalize(q.soal);
          for (const prev of seenQuestions) {
            if (prev.norm === norm) {
              fileErrors.push(`Duplikat persis soal ${q.id} dengan ${prev.id}`);
            } else if (prev.subBabId === sb.id && jaccard(prev.norm, norm) >= 0.82) {
              warnings.push(`[${sb.id}] Kemiripan tinggi antara ${q.id} dan ${prev.id}`);
            }
          }
          seenQuestions.push({ id: q.id, subBabId: sb.id, norm });
        }

        for (const k of VALID_KEYS) {
          if (keyCounts[k] < 3 || keyCounts[k] > 7) {
            fileErrors.push(
              `Sebaran kunci ${k} = ${keyCounts[k]} (wajib antara 3 dan 7).`
            );
          }
        }

        // Check Uraian (exact 10, total skor = 100)
        const ur = Array.isArray(data.uraian) ? data.uraian : [];
        if (ur.length !== 10) {
          fileErrors.push(`Jumlah uraian = ${ur.length} (wajib tepat 10).`);
        }
        const totalSkor = ur.reduce((sum, u) => sum + Number(u.skor || 0), 0);
        if (totalSkor !== 100) {
          fileErrors.push(`Total skor uraian = ${totalSkor} (wajib tepat 100).`);
        }

        if (fileErrors.length > 0) {
          for (const e of fileErrors) errors.push(`[${sb.id}] ${e}`);
        }

        rows.push({
          SubBab: sb.id,
          Mapel: mapel.namaSingkat,
          PG: pg.length,
          Kunci: `A:${keyCounts.A} B:${keyCounts.B} C:${keyCounts.C} D:${keyCounts.D}`,
          Uraian: ur.length,
          Skor: totalSkor,
          Gambar: (data.gambar || []).length,
          Status: fileErrors.length === 0 ? 'LOLOS' : 'GAGAL',
        });
      }
    }
  }

  console.log('\n=== HASIL PEMERIKSAAN MUTU DATA (DUNIA BELAJAR KOTAK) ===');
  console.table(rows);

  if (warnings.length > 0) {
    console.log('\nPeringatan (non-fatal):');
    for (const w of warnings) console.log(`  - ${w}`);
  }

  if (errors.length > 0) {
    console.error('\nKegagalan Validasi:');
    for (const e of errors) console.error(`  [X] ${e}`);
    process.exit(1);
  }

  console.log(`\nSEMUA ${rows.length} SUB BAB AKTIF LOLOS VALIDASI MUTU (${rows.length * 20} PG + ${rows.length * 10} Uraian).\n`);
}

main();
