# Catatan Verifikasi Sumber — Dunia Belajar Kotak

**Penyelenggara:** Mau Pintar Bimbingan Belajar  
**Jenjang / Kelas:** SD/MI Kelas 3, Semester Genap (Kurikulum Merdeka — Fase B)  
**Konteks Lokal:** Kabupaten Sidoarjo, Kecamatan Porong, Jawa Timur  
**Terakhir diperbarui:** 2026-12-06  

Dokumen ini mencatat secara jujur status verifikasi regulasi, buku teks utama, nomor halaman, dan gambar pendukung sesuai aturan kejujuran sumber.

## 1. Regulasi Capaian Pembelajaran (Terverifikasi)
- **Nomor Keputusan:** Keputusan Kepala BSKAP Kemendikbudristek **Nomor 032/H/KR/2024** tentang Capaian Pembelajaran pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah pada Kurikulum Merdeka (selaras dengan Permendikbudristek No. 12 Tahun 2024).
- **Fase:** Fase B (Kelas 3 dan 4 SD/MI).

## 2. Fakta Lokal Sidoarjo / Porong (Terverifikasi)
- **Julukan Kota Delta:** Kabupaten Sidoarjo diapit dua cabang Sungai Brantas, yaitu Sungai Mas di utara dan Sungai Porong di selatan.
- **Candi Pari (Kecamatan Porong):** Peninggalan era Kerajaan Majapahit berbahan batu bata merah, berangka tahun 1293 Saka (**1371 Masehi**) pada masa Raja Hayam Wuruk, dengan pengaruh arsitektur Campa. (Konteks disajikan netral, ramah anak, tanpa detail bencana yang menakutkan.)
- **Potensi Lokal:** Tambak ikan bandeng & udang, kerupuk udang, petis udang, lontong kupang, kue lumpur, dan kerajinan tas/sepatu Tanggulangin.

## 3. Daftar Hal yang Belum Terverifikasi Penuh (`verifikasi: false`)
1. **Nomor halaman buku siswa/guru tepat:** Belum ada berkas PDF buku SIBI/Kemendikbud yang diunggah oleh pemilik proyek. Semua sub bab aktif saat ini ditandai `"verifikasi": false` untuk nomor halaman sampai dicocokkan langsung dengan PDF cetakan yang dipakai sekolah.
2. **Edisi buku Matematika:** Sekolah di Indonesia ada yang memakai buku *Belajar Bersama Temanmu Matematika Volume 2 (Gakko Tosho)* dan ada yang memakai buku teks utama tunggal Kemendikbudristek (Susanto, dkk., 2022). Urutan nomor bab perlu dikonfirmasi dengan buku sekolah.
3. **Bahasa Jawa (Muatan Lokal Wajib Jatim):** Mengacu pada *Tantri Basa Kelas 3* / pedoman unggah-ungguh Jawa Timur. Nomor wulangan dan halaman tepat perlu dicocokkan dengan buku pegangan sekolah setempat.
4. **Pendidikan Agama selain Islam:** Struktur pilihan agama (Kristen, Katolik, Hindu, Buddha, Khonghucu) sudah tersedia di UI dan skema data; konten baru terisi untuk **Islam**.
5. **Status Kelengkapan Sub Bab:** Seluruh **9 mapel dan 25 sub bab** di `src/data/kurikulum.json` sudah **terbuka penuh tanpa kunci** (`tersedia: true`), berisi materi lengkap + 20 Pilihan Ganda + 10 Soal Uraian per sub bab (**total 500 PG + 250 Uraian**).

## 4. Status Gambar Pendukung Materi
Atas permintaan pemilik proyek, seluruh 27 slot gambar pada 25 sub bab kini sudah terisi aktif tanpa placeholder kosong:
- **6 ilustrasi tematik utama** dibuat menggunakan **Gemini Nano Banana** (`src/assets/images/`): Candi Pari Porong, Tambak Sidoarjo, Gotong Royong Masyarakat, Bentang Alam Indonesia, Kesan Ruang Pemandangan, dan Lingkungan Sekolah (Bahasa Inggris).
- **21 diagram edukatif berlabel** dibuat dengan **SVG vektor internal** (`LessonDiagramSvg.tsx`) agar huruf, angka pecahan, arah mata angin, bagan pemerintahan, dan garis ukur tetap tajam di layar maupun saat dicetak A4.

## 5. Penyelarasan Lokal Kecamatan Porong, Kabupaten Sidoarjo
- **Batas Kecamatan Porong (terverifikasi):** Utara = Kec. Tanggulangin & Candi; Selatan = Kab. Pasuruan (Kec. Gempol / Sungai Porong); Barat = Kec. Krembung; Timur = Kec. Jabon.
- **Situs Cagar Budaya:** Candi Pari (Desa Candipari, 1371 M / 1293 Saka) dan Candi Sumur (±100–200 m di barat daya Candi Pari).
- **Bahasa Jawa (Mulok Jatim):** Diselaraskan dengan pedoman Mulok Bahasa Jawa Provinsi Jawa Timur / *Tantri Basa Kelas 3* (ragam *ngoko* lan *krama*).
