#!/usr/bin/env node
/**
 * Skrip Pembantu Unduh Gambar Berlisensi Terbuka (Bagian 6)
 * Jalankan secara lokal di komputer:
 *   node scripts/download-images.mjs
 *
 * Cara pakai:
 * 1. Temukan URL langsung berkas gambar berlisensi terbuka (Wikimedia Commons,
 *    Openverse, Pixabay, Unsplash, Pexels, atau situs pemerintah/pendidikan).
 * 2. Isi array `MANIFEST` di bawah dengan directUrl, targetFile, pembuat, lisensi, sumberUrl.
 * 3. Jalankan skrip ini untuk mengunduh ke /public/images/<mapel>/<bab>/ dan
 *    memperbarui jalur "file" di berkas JSON sub bab terkait.
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const MANIFEST = [
  // Contoh isian (aktifkan setelah memilih berkas langsung yang lisensinya jelas):
  // {
  //   subBabJson: 'src/data/ipas/bab5/topik-c-kenampakan-alam-buatan.json',
  //   gambarId: 'img-candi-pari',
  //   directUrl: 'https://upload.wikimedia.org/wikipedia/commons/.../Candi_Pari.jpg',
  //   targetFile: 'public/images/ipas/bab5/ipas-bab5-candi-pari.jpg',
  //   publicPath: '/images/ipas/bab5/ipas-bab5-candi-pari.jpg',
  //   pembuat: 'Nama Fotografer (Wikimedia Commons)',
  //   lisensi: 'CC BY-SA 4.0',
  //   sumberUrl: 'https://commons.wikimedia.org/wiki/File:...'
  // }
];

async function main() {
  if (MANIFEST.length === 0) {
    console.log(
      'MANIFEST kosong. Tambahkan URL langsung berkas berlisensi terbuka di scripts/download-images.mjs terlebih dahulu.'
    );
    return;
  }

  for (const item of MANIFEST) {
    const outPath = path.join(ROOT, item.targetFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    console.log(`Mengunduh ${item.directUrl} -> ${item.targetFile}`);
    const res = await fetch(item.directUrl);
    if (!res.ok) {
      console.error(`Gagal mengunduh (${res.status}): ${item.directUrl}`);
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(outPath, buf);

    const jsonPath = path.join(ROOT, item.subBabJson);
    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    const entry = (data.gambar || []).find((g) => g.id === item.gambarId);
    if (entry) {
      entry.file = item.publicPath;
      entry.pembuat = item.pembuat;
      entry.lisensi = item.lisensi;
      entry.sumberUrl = item.sumberUrl;
      fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
      console.log(`Diperbarui: ${item.subBabJson} (${item.gambarId})`);
    }
  }
  console.log('Selesai! Jalankan "npm run validate" untuk memeriksa ulang semua berkas.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
