import React from 'react';

interface LessonDiagramSvgProps {
  id: string;
  compact?: boolean;
}

export function hasInlineDiagram(id: string): boolean {
  return SUPPORTED_IDS.has(id);
}

const SUPPORTED_IDS = new Set([
  'img-denah-rumah',
  'img-kompas-arah',
  'img-denah-lingkungan',
  'img-peta-sidoarjo',
  'img-balai-desa',
  'img-pecahan-lingkaran',
  'img-alat-ukur',
  'img-tabel-piktogram',
  'img-poster-bazar',
  'img-petugas-informasi',
  'img-merawat-hewan',
  'img-surat-amplop',
  'img-garuda-semboyan',
  'img-perisai-pancasila',
  'img-salat-berjemaah',
  'img-alquran-rehal',
  'img-kalimah-tayyibah',
  'img-unggah-ungguh',
  'img-senam-irama',
  'img-keselamatan-air',
  'img-prepositions-place',
  'img-tugas-pemimpin',
  'img-sejarah-tradisi',
  'img-nilai-tradisi',
  'img-adaptasi-alam',
  'img-bangun-datar-sudut',
  'img-salat-rawatib',
  'img-hemat-energi-jawa',
  'img-aksara-jawa-legena',
  'img-kebugaran-jasmani',
  'img-tekstur-3d',
  'img-apresiasi-karya',
  'img-classroom-clean',
  'img-twenty-books',
]);

export function LessonDiagramSvg({ id, compact = false }: LessonDiagramSvgProps) {
  const cls = compact
    ? 'w-full max-h-56 h-auto bg-white block mx-auto'
    : 'w-full max-h-80 h-auto bg-white block mx-auto';

  switch (id) {
    case 'img-denah-rumah':
      return (
        <svg viewBox="0 0 600 320" className={cls} role="img" aria-label="Sketsa denah rumah sederhana tampak atas">
          <rect width="600" height="320" fill="#fbfaf5" />
          <text x="24" y="30" fontSize="15" fontWeight="700" fill="#1f2328">DENAH RUMAH SEDERHANA (Tampak Atas)</text>
          {/* Compass badge */}
          <g transform="translate(530,48)">
            <circle r="22" fill="#eef6ee" stroke="#1f2328" strokeWidth="2" />
            <polygon points="0,-16 5,-2 -5,-2" fill="#2f6e33" />
            <polygon points="0,16 5,2 -5,2" fill="#94a3b8" />
            <text x="0" y="-26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1f2328">U</text>
          </g>
          {/* House outline */}
          <rect x="60" y="55" width="420" height="220" fill="#ffffff" stroke="#1f2328" strokeWidth="3" />
          {/* Kamar 1 */}
          <rect x="60" y="55" width="140" height="105" fill="#e0f2fe" stroke="#1f2328" strokeWidth="2" />
          <text x="130" y="103" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Kamar Tidur 1</text>
          <text x="130" y="121" textAnchor="middle" fontSize="11" fill="#475569">(Barat Laut)</text>
          {/* Ruang Keluarga */}
          <rect x="200" y="55" width="150" height="105" fill="#fef3c7" stroke="#1f2328" strokeWidth="2" />
          <text x="275" y="103" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Ruang Keluarga</text>
          <text x="275" y="121" textAnchor="middle" fontSize="11" fill="#475569">(Tengah)</text>
          {/* Dapur */}
          <rect x="350" y="55" width="130" height="105" fill="#ffedd5" stroke="#1f2328" strokeWidth="2" />
          <text x="415" y="103" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Dapur</text>
          <text x="415" y="121" textAnchor="middle" fontSize="11" fill="#475569">(Timur Laut)</text>
          {/* Kamar 2 */}
          <rect x="60" y="160" width="140" height="115" fill="#e0e7ff" stroke="#1f2328" strokeWidth="2" />
          <text x="130" y="214" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Kamar Tidur 2</text>
          <text x="130" y="232" textAnchor="middle" fontSize="11" fill="#475569">(Barat Daya)</text>
          {/* Ruang Tamu */}
          <rect x="200" y="160" width="150" height="115" fill="#dcfce7" stroke="#1f2328" strokeWidth="2" />
          <text x="275" y="214" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Ruang Tamu</text>
          <text x="275" y="232" textAnchor="middle" fontSize="11" fill="#475569">(Depan)</text>
          {/* Kamar Mandi */}
          <rect x="350" y="160" width="130" height="115" fill="#f1f5f9" stroke="#1f2328" strokeWidth="2" />
          <text x="415" y="214" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Kamar Mandi</text>
          <text x="415" y="232" textAnchor="middle" fontSize="11" fill="#475569">(Tenggara)</text>
          {/* Door */}
          <rect x="255" y="270" width="40" height="10" fill="#92400e" />
          <text x="275" y="299" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2328">Pintu Masuk / Teras (Menghadap Selatan)</text>
        </svg>
      );

    case 'img-kompas-arah':
      return (
        <svg viewBox="0 0 600 320" className={cls} role="img" aria-label="Diagram delapan arah mata angin">
          <rect width="600" height="320" fill="#fbfaf5" />
          <g transform="translate(215,160)">
            <circle r="108" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle r="86" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Secondary diagonals */}
            <polygon points="0,0 56,-56 12,-4" fill="#94a3b8" stroke="#1f2328" strokeWidth="1.2" />
            <polygon points="0,0 56,56 4,12" fill="#94a3b8" stroke="#1f2328" strokeWidth="1.2" />
            <polygon points="0,0 -56,56 -12,4" fill="#94a3b8" stroke="#1f2328" strokeWidth="1.2" />
            <polygon points="0,0 -56,-56 -4,-12" fill="#94a3b8" stroke="#1f2328" strokeWidth="1.2" />
            {/* Main cardinal directions */}
            <polygon points="0,-96 14,-14 -14,-14" fill="#2f6e33" stroke="#1f2328" strokeWidth="1.5" />
            <polygon points="0,96 14,14 -14,14" fill="#64748b" stroke="#1f2328" strokeWidth="1.5" />
            <polygon points="96,0 14,14 14,-14" fill="#d97706" stroke="#1f2328" strokeWidth="1.5" />
            <polygon points="-96,0 -14,14 -14,-14" fill="#2563eb" stroke="#1f2328" strokeWidth="1.5" />
            <circle r="10" fill="#fef08a" stroke="#1f2328" strokeWidth="2" />
            {/* Labels */}
            <text x="0" y="-116" textAnchor="middle" fontSize="14" fontWeight="800" fill="#166534">U (Utara)</text>
            <text x="0" y="130" textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">S (Selatan)</text>
            <text x="116" y="5" textAnchor="start" fontSize="14" fontWeight="800" fill="#b45309">T (Timur)</text>
            <text x="-116" y="5" textAnchor="end" fontSize="14" fontWeight="800" fill="#1d4ed8">B (Barat)</text>
            <text x="72" y="-66" textAnchor="start" fontSize="11" fontWeight="700" fill="#1f2328">TL</text>
            <text x="72" y="76" textAnchor="start" fontSize="11" fontWeight="700" fill="#1f2328">TG</text>
            <text x="-72" y="76" textAnchor="end" fontSize="11" fontWeight="700" fill="#1f2328">BD</text>
            <text x="-72" y="-66" textAnchor="end" fontSize="11" fontWeight="700" fill="#1f2328">BL</text>
          </g>
          {/* Legend */}
          <rect x="400" y="52" width="178" height="216" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="414" y="78" fontSize="13" fontWeight="800" fill="#1f2328">8 Arah Mata Angin</text>
          <text x="414" y="102" fontSize="11.5" fontWeight="700" fill="#166534">• U = Utara (atas)</text>
          <text x="414" y="122" fontSize="11.5" fontWeight="700" fill="#b45309">• T = Timur (terbit)</text>
          <text x="414" y="142" fontSize="11.5" fontWeight="700" fill="#334155">• S = Selatan (bawah)</text>
          <text x="414" y="162" fontSize="11.5" fontWeight="700" fill="#1d4ed8">• B = Barat (terbenam)</text>
          <line x1="414" y1="176" x2="564" y2="176" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="414" y="198" fontSize="11" fill="#1f2328">• TL = Timur Laut</text>
          <text x="414" y="216" fontSize="11" fill="#1f2328">• TG = Tenggara</text>
          <text x="414" y="234" fontSize="11" fill="#1f2328">• BD = Barat Daya</text>
          <text x="414" y="252" fontSize="11" fill="#1f2328">• BL = Barat Laut</text>
        </svg>
      );

    case 'img-denah-lingkungan':
      return (
        <svg viewBox="0 0 600 300" className={cls} role="img" aria-label="Denah lingkungan sekolah dan tempat tinggal">
          <rect width="600" height="300" fill="#eef6ee" />
          {/* Roads */}
          <rect x="0" y="125" width="600" height="44" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <line x1="0" y1="147" x2="600" y2="147" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="12 10" />
          <rect x="275" y="0" width="42" height="300" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
          <text x="120" y="152" fontSize="11" fontWeight="700" fill="#1e293b">Jl. Bhayangkari (Porong)</text>
          <text x="430" y="152" fontSize="11" fontWeight="700" fill="#1e293b">Jl. Candi Pari</text>
          {/* Buildings */}
          <rect x="42" y="34" width="120" height="72" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
          <text x="102" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Rumah Rina</text>
          <text x="102" y="86" textAnchor="middle" fontSize="10" fill="#334155">Titik Awal</text>

          <rect x="355" y="34" width="140" height="72" fill="#dcfce7" stroke="#1f2328" strokeWidth="2" />
          <text x="425" y="68" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Masjid Agung</text>
          <text x="425" y="86" textAnchor="middle" fontSize="10" fill="#334155">Sebelah Timur</text>

          <rect x="42" y="192" width="130" height="76" fill="#fee2e2" stroke="#1f2328" strokeWidth="2" />
          <text x="107" y="226" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">Puskesmas</text>
          <text x="107" y="244" textAnchor="middle" fontSize="10" fill="#334155">Sebelah Selatan</text>

          <rect x="355" y="192" width="150" height="76" fill="#fef3c7" stroke="#1f2328" strokeWidth="2" />
          <text x="430" y="226" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">SD Negeri Porong</text>
          <text x="430" y="244" textAnchor="middle" fontSize="10" fill="#334155">Tujuan Sekolah</text>

          {/* Route dashed line */}
          <polyline points="102,106 102,147 296,147 296,230 355,230" fill="none" stroke="#dc2626" strokeWidth="4" strokeDasharray="8 5" />
          <circle cx="102" cy="106" r="6" fill="#2563eb" />
          <circle cx="355" cy="230" r="6" fill="#dc2626" />

          {/* North */}
          <g transform="translate(555,44)">
            <circle r="18" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <polygon points="0,-12 4,0 -4,0" fill="#166534" />
            <text x="0" y="13" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1f2328">U</text>
          </g>
        </svg>
      );

    case 'img-peta-sidoarjo':
      return (
        <svg viewBox="0 0 600 300" className={cls} role="img" aria-label="Skema batas wilayah Kecamatan Porong Kabupaten Sidoarjo">
          <rect width="600" height="300" fill="#f8fafc" />
          <text x="300" y="28" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1f2328">SKEMA BATAS WILAYAH KECAMATAN PORONG (SIDOARJO)</text>
          {/* North */}
          <rect x="195" y="48" width="210" height="48" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
          <text x="300" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e40af">UTARA</text>
          <text x="300" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Kec. Tanggulangin &amp; Candi</text>
          {/* Center Porong */}
          <rect x="195" y="116" width="210" height="72" fill="#bbf7d0" stroke="#166534" strokeWidth="3" />
          <text x="300" y="145" textAnchor="middle" fontSize="15" fontWeight="800" fill="#14532d">KECAMATAN PORONG</text>
          <text x="300" y="164" textAnchor="middle" fontSize="11" fill="#166534">Kab. Sidoarjo (Kota Delta)</text>
          <text x="300" y="179" textAnchor="middle" fontSize="10" fill="#14532d">Situs: Candi Pari &amp; Candi Sumur</text>
          {/* West */}
          <rect x="26" y="122" width="146" height="60" fill="#fef3c7" stroke="#1f2328" strokeWidth="2" />
          <text x="99" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">BARAT</text>
          <text x="99" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Kec. Krembung</text>
          {/* East */}
          <rect x="428" y="122" width="146" height="60" fill="#e0f2fe" stroke="#1f2328" strokeWidth="2" />
          <text x="501" y="146" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">TIMUR</text>
          <text x="501" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Kec. Jabon / Pesisir</text>
          {/* River line */}
          <rect x="110" y="200" width="380" height="14" fill="#38bdf8" rx="4" />
          <text x="300" y="211" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0c4a6e">~~ Sungai Porong (Cabang Sungai Brantas) ~~</text>
          {/* South */}
          <rect x="175" y="226" width="250" height="50" fill="#ffedd5" stroke="#1f2328" strokeWidth="2" />
          <text x="300" y="247" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">SELATAN</text>
          <text x="300" y="264" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">Kab. Pasuruan (Kec. Gempol)</text>
        </svg>
      );

    case 'img-balai-desa':
      return (
        <svg viewBox="0 0 600 280" className={cls} role="img" aria-label="Bagan susunan pemerintahan daerah dari RT hingga Kabupaten">
          <rect width="600" height="280" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">URUTAN WILAYAH &amp; PEMIMPIN PEMERINTAHAN DAERAH</text>
          {[
            { label: 'Kabupaten / Kota', sub: 'Bupati / Wali Kota (Sidoarjo)', y: 46, w: 360, fill: '#bbf7d0' },
            { label: 'Kecamatan', sub: 'Camat (Kec. Porong)', y: 92, w: 310, fill: '#dbeafe' },
            { label: 'Desa / Kelurahan', sub: 'Kepala Desa / Lurah', y: 138, w: 260, fill: '#fef3c7' },
            { label: 'RW (Rukun Warga)', sub: 'Ketua RW', y: 184, w: 210, fill: '#ffedd5' },
            { label: 'RT (Rukun Tetangga)', sub: 'Ketua RT (Terkecil)', y: 230, w: 170, fill: '#f1f5f9' },
          ].map((row, idx) => (
            <g key={row.label}>
              <rect x={(600 - row.w) / 2} y={row.y} width={row.w} height="36" fill={row.fill} stroke="#1f2328" strokeWidth="2" />
              <text x="300" y={row.y + 15} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">{row.label}</text>
              <text x="300" y={row.y + 29} textAnchor="middle" fontSize="10" fill="#334155">{row.sub}</text>
              {idx < 4 && <line x1="300" y1={row.y + 36} x2="300" y2={row.y + 46} stroke="#1f2328" strokeWidth="2" />}
            </g>
          ))}
        </svg>
      );

    case 'img-pecahan-lingkaran':
      return (
        <svg viewBox="0 0 600 250" className={cls} role="img" aria-label="Model lingkaran pecahan 1/2, 1/3, 1/4, dan 3/4">
          <rect width="600" height="250" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">MODEL LINGKARAN PECAHAN SEDERHANA</text>
          {/* 1/2 */}
          <g transform="translate(90,125)">
            <circle r="54" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
            <path d="M0,0 L0,-54 A54,54 0 0,1 0,54 Z" fill="#60a5fa" stroke="#1f2328" strokeWidth="2" />
            <text x="0" y="82" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1e3a8a">1/2</text>
            <text x="0" y="99" textAnchor="middle" fontSize="11" fill="#475569">Seperdua</text>
          </g>
          {/* 1/3 */}
          <g transform="translate(230,125)">
            <circle r="54" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
            <path d="M0,0 L0,-54 A54,54 0 0,1 46.8,27 Z" fill="#4ade80" stroke="#1f2328" strokeWidth="2" />
            <line x1="0" y1="0" x2="-46.8" y2="27" stroke="#1f2328" strokeWidth="2" />
            <text x="0" y="82" textAnchor="middle" fontSize="18" fontWeight="800" fill="#166534">1/3</text>
            <text x="0" y="99" textAnchor="middle" fontSize="11" fill="#475569">Sepertiga</text>
          </g>
          {/* 1/4 */}
          <g transform="translate(370,125)">
            <circle r="54" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
            <path d="M0,0 L0,-54 A54,54 0 0,1 54,0 Z" fill="#fbbf24" stroke="#1f2328" strokeWidth="2" />
            <line x1="0" y1="-54" x2="0" y2="54" stroke="#1f2328" strokeWidth="2" />
            <line x1="-54" y1="0" x2="54" y2="0" stroke="#1f2328" strokeWidth="2" />
            <text x="0" y="82" textAnchor="middle" fontSize="18" fontWeight="800" fill="#92400e">1/4</text>
            <text x="0" y="99" textAnchor="middle" fontSize="11" fill="#475569">Seperempat</text>
          </g>
          {/* 3/4 */}
          <g transform="translate(510,125)">
            <circle r="54" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
            <path d="M0,0 L0,-54 A54,54 0 1,1 -54,0 Z" fill="#f87171" stroke="#1f2328" strokeWidth="2" />
            <line x1="0" y1="-54" x2="0" y2="54" stroke="#1f2328" strokeWidth="2" />
            <line x1="-54" y1="0" x2="54" y2="0" stroke="#1f2328" strokeWidth="2" />
            <text x="0" y="82" textAnchor="middle" fontSize="18" fontWeight="800" fill="#991b1b">3/4</text>
            <text x="0" y="99" textAnchor="middle" fontSize="11" fill="#475569">Tiga perempat</text>
          </g>
        </svg>
      );

    case 'img-alat-ukur':
      return (
        <svg viewBox="0 0 600 250" className={cls} role="img" aria-label="Ilustrasi penggaris satuan baku panjang dan timbangan berat">
          <rect width="600" height="250" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">ALAT UKUR SATUAN BAKU PANJANG &amp; BERAT</text>
          {/* Ruler */}
          <rect x="40" y="65" width="320" height="58" fill="#fef08a" stroke="#1f2328" strokeWidth="2" />
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i} transform={`translate(${60 + i * 28}, 65)`}>
              <line x1="0" y1="0" x2="0" y2="24" stroke="#1f2328" strokeWidth="2" />
              <text x="0" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1f2328">{i}</text>
            </g>
          ))}
          <text x="200" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2328">Penggaris (Satuan: cm &amp; mm)</text>
          <rect x="55" y="164" width="290" height="52" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
          <text x="200" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e3a8a">1 m = 100 cm  |  1 km = 1.000 m</text>
          <text x="200" y="204" textAnchor="middle" fontSize="11" fill="#1e40af">1 cm = 10 mm</text>
          {/* Scale */}
          <g transform="translate(480,145)">
            <rect x="-56" y="42" width="112" height="28" fill="#cbd5e1" stroke="#1f2328" strokeWidth="2" />
            <circle cx="0" cy="8" r="36" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
            <line x1="0" y1="8" x2="18" y2="-10" stroke="#dc2626" strokeWidth="3" />
            <rect x="-46" y="-42" width="92" height="10" fill="#94a3b8" stroke="#1f2328" strokeWidth="2" />
            <line x1="0" y1="-32" x2="0" y2="-28" stroke="#1f2328" strokeWidth="4" />
            <text x="0" y="25" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1f2328">kg / g</text>
            <text x="0" y="-54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2328">Timbangan</text>
            <text x="0" y="88" textAnchor="middle" fontSize="11" fontWeight="800" fill="#166534">1 kg = 1.000 g</text>
          </g>
        </svg>
      );

    case 'img-tabel-piktogram':
      return (
        <svg viewBox="0 0 600 250" className={cls} role="img" aria-label="Contoh tabel turus dan piktogram kelas 3">
          <rect width="600" height="250" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">CONTOH TABEL &amp; PIKTOGRAM (Buah Kesukaan Kelas 3)</text>
          <rect x="36" y="44" width="528" height="162" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <rect x="36" y="44" width="528" height="34" fill="#dbeafe" stroke="#1f2328" strokeWidth="2" />
          <line x1="170" y1="44" x2="170" y2="206" stroke="#1f2328" strokeWidth="1.5" />
          <line x1="300" y1="44" x2="300" y2="206" stroke="#1f2328" strokeWidth="1.5" />
          <line x1="480" y1="44" x2="480" y2="206" stroke="#1f2328" strokeWidth="1.5" />
          <text x="103" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Buah</text>
          <text x="235" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Turus</text>
          <text x="390" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Piktogram (1 ● = 2)</text>
          <text x="522" y="66" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Banyak</text>
          {[
            { name: 'Mangga', turus: '||||/  |||', dots: 4, count: '8', color: '#f59e0b', y: 78 },
            { name: 'Jeruk', turus: '||||/  |', dots: 3, count: '6', color: '#f97316', y: 120 },
            { name: 'Apel', turus: '||||', dots: 2, count: '4', color: '#ef4444', y: 162 },
          ].map((r) => (
            <g key={r.name}>
              <line x1="36" y1={r.y} x2="564" y2={r.y} stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="103" y={r.y + 26} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2328">{r.name}</text>
              <text x="235" y={r.y + 26} textAnchor="middle" fontSize="12" fontFamily="monospace" fontWeight="700" fill="#334155">{r.turus}</text>
              {Array.from({ length: r.dots }).map((_, i) => (
                <circle key={i} cx={336 + i * 32} cy={r.y + 21} r="10" fill={r.color} stroke="#1f2328" strokeWidth="1.5" />
              ))}
              <text x="522" y={r.y + 26} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{r.count}</text>
            </g>
          ))}
          <text x="300" y="230" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">Keterangan: 1 gambar lingkaran (●) mewakili 2 siswa · Total = 18 siswa</text>
        </svg>
      );

    case 'img-poster-bazar':
      return (
        <svg viewBox="0 0 600 260" className={cls} role="img" aria-label="Contoh tata letak poster promosi bazar kelas">
          <rect width="600" height="260" fill="#fef3c7" />
          <rect x="40" y="18" width="320" height="224" fill="#ffffff" stroke="#78350f" strokeWidth="3.5" />
          <rect x="40" y="18" width="320" height="52" fill="#92400e" />
          <text x="200" y="42" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fef08a">BAZAR KELAS 3!</text>
          <text x="200" y="60" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">BOLA-BOLA COKELAT LEZAT</text>
          <circle cx="145" cy="120" r="24" fill="#5c2d16" stroke="#1f2328" strokeWidth="2" />
          <circle cx="195" cy="128" r="24" fill="#6b3410" stroke="#1f2328" strokeWidth="2" />
          <circle cx="245" cy="120" r="24" fill="#4a220d" stroke="#1f2328" strokeWidth="2" />
          <text x="200" y="176" textAnchor="middle" fontSize="14" fontWeight="800" fill="#b91c1c">Hanya Rp2.000 / tusuk!</text>
          <text x="200" y="198" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1f2328">Jumat, 09.00 WIB · Halaman SD Porong</text>
          <text x="200" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">Ayo mampir sebelum kehabisan!</text>
          {/* Labels */}
          <text x="392" y="48" fontSize="12" fontWeight="800" fill="#78350f">1. Judul besar &amp; jelas</text>
          <text x="392" y="122" fontSize="12" fontWeight="800" fill="#78350f">2. Gambar produk menarik</text>
          <text x="392" y="176" fontSize="12" fontWeight="800" fill="#78350f">3. Harga / promo</text>
          <text x="392" y="200" fontSize="12" fontWeight="800" fill="#78350f">4. Waktu &amp; tempat</text>
          <text x="392" y="224" fontSize="12" fontWeight="800" fill="#78350f">5. Kalimat ajakan sopan</text>
        </svg>
      );

    case 'img-petugas-informasi':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Rambu petunjuk tempat umum">
          <rect width="600" height="220" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">CONTOH RAMBU &amp; PETUNJUK DI TEMPAT UMUM</text>
          {[
            { x: 40, bg: '#2563eb', sym: 'i', label: 'Pusat Informasi', sub: 'Lapor jika tersesat' },
            { x: 180, bg: '#16a34a', sym: 'EXIT', label: 'Pintu Keluar', sub: 'Arah keluar aman' },
            { x: 320, bg: '#0891b2', sym: 'WC', label: 'Toilet Umum', sub: 'Kamar kecil bersih' },
            { x: 460, bg: '#d97706', sym: '★', label: 'Titik Kumpul', sub: 'Tempat bertemu' },
          ].map((item) => (
            <g key={item.label} transform={`translate(${item.x}, 52)`}>
              <rect width="104" height="104" rx="10" fill={item.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="52" y="64" textAnchor="middle" fontSize={item.sym.length > 2 ? '26' : '42'} fontWeight="800" fill="#ffffff">{item.sym}</text>
              <text x="52" y="128" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">{item.label}</text>
              <text x="52" y="145" textAnchor="middle" fontSize="10" fill="#475569">{item.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-merawat-hewan':
      return (
        <svg viewBox="0 0 600 230" className={cls} role="img" aria-label="Perbedaan penulisan kata depan di, ke, dari dan awalan di-">
          <rect width="600" height="230" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">ATURAN PENULISAN KATA DEPAN vs AWALAN</text>
          <rect x="34" y="48" width="256" height="156" fill="#dcfce7" stroke="#166534" strokeWidth="2.5" />
          <text x="162" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532d">KATA DEPAN (di, ke, dari)</text>
          <text x="162" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">DIPISAH (menunjukkan tempat)</text>
          <text x="54" y="124" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ di kandang   (bukan dikandang)</text>
          <text x="54" y="150" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ ke taman     (bukan ketaman)</text>
          <text x="54" y="176" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ dari pasar   (bukan daripasar)</text>

          <rect x="310" y="48" width="256" height="156" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
          <text x="438" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">AWALAN (di-)</text>
          <text x="438" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">DISAMBUNG (kata kerja pasif)</text>
          <text x="330" y="124" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ diberi makan (bukan di beri)</text>
          <text x="330" y="150" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ dirawat      (bukan di rawat)</text>
          <text x="330" y="176" fontSize="12.5" fontWeight="700" fill="#0f172a">✓ dibersihkan  (bukan di bersihkan)</text>
        </svg>
      );

    case 'img-surat-amplop':
      return (
        <svg viewBox="0 0 600 260" className={cls} role="img" aria-label="Struktur bagian-bagian surat pribadi">
          <rect width="600" height="260" fill="#fbfaf5" />
          <rect x="44" y="18" width="320" height="224" fill="#ffffff" stroke="#1f2328" strokeWidth="2.5" />
          <text x="344" y="42" textAnchor="end" fontSize="11" fontWeight="700" fill="#1d4ed8">Porong, 10 Mei 2026</text>
          <text x="64" y="66" fontSize="11" fontWeight="700" fill="#0f172a">Untuk Sahabatku, Made di Bali</text>
          <text x="64" y="90" fontSize="11" fontWeight="700" fill="#166534">Halo Made, apa kabar?</text>
          <line x1="64" y1="114" x2="340" y2="114" stroke="#94a3b8" strokeWidth="2" />
          <line x1="64" y1="132" x2="340" y2="132" stroke="#94a3b8" strokeWidth="2" />
          <line x1="64" y1="150" x2="290" y2="150" stroke="#94a3b8" strokeWidth="2" />
          <text x="64" y="180" fontSize="11" fontWeight="700" fill="#92400e">Sekian dulu ya, salam hangat!</text>
          <text x="340" y="206" textAnchor="end" fontSize="11" fontWeight="700" fill="#b91c1c">Sahabatmu,</text>
          <text x="340" y="226" textAnchor="end" fontSize="12" fontWeight="800" fill="#0f172a">Bima</text>

          <text x="392" y="44" fontSize="11.5" fontWeight="800" fill="#1d4ed8">1. Tempat &amp; tanggal</text>
          <text x="392" y="68" fontSize="11.5" fontWeight="800" fill="#0f172a">2. Tujuan penerima</text>
          <text x="392" y="92" fontSize="11.5" fontWeight="800" fill="#166534">3. Salam pembuka</text>
          <text x="392" y="136" fontSize="11.5" fontWeight="800" fill="#475569">4. Isi surat</text>
          <text x="392" y="182" fontSize="11.5" fontWeight="800" fill="#92400e">5. Penutup surat</text>
          <text x="392" y="218" fontSize="11.5" fontWeight="800" fill="#b91c1c">6. Nama &amp; tanda tangan</text>
        </svg>
      );

    case 'img-garuda-semboyan':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Semboyan Bhinneka Tunggal Ika dan keragaman Indonesia">
          <rect width="600" height="220" fill="#fffbeb" />
          <rect x="65" y="28" width="470" height="58" rx="8" fill="#ffffff" stroke="#b45309" strokeWidth="3" />
          <text x="300" y="55" textAnchor="middle" fontSize="20" fontWeight="900" fill="#92400e">BHINNEKA TUNGGAL IKA</text>
          <text x="300" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2328">“Berbeda-beda tetapi tetap satu jua”</text>
          {[
            { x: 45, title: 'Suku Bangsa', ex: 'Jawa, Madura, Bali', bg: '#dcfce7' },
            { x: 175, title: 'Bahasa Daerah', ex: 'Jawa, Sunda, Bugis', bg: '#dbeafe' },
            { x: 305, title: 'Budaya & Adat', ex: 'Tari, Batik, Rumah', bg: '#fee2e2' },
            { x: 435, title: 'Agama', ex: 'Saling Menghormati', bg: '#fef3c7' },
          ].map((c) => (
            <g key={c.title} transform={`translate(${c.x}, 116)`}>
              <rect width="120" height="72" fill={c.bg} stroke="#1f2328" strokeWidth="2" />
              <text x="60" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">{c.title}</text>
              <text x="60" y="54" textAnchor="middle" fontSize="10" fill="#334155">{c.ex}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-perisai-pancasila':
      return (
        <svg viewBox="0 0 600 240" className={cls} role="img" aria-label="Lima lambang sila Pancasila">
          <rect width="600" height="240" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1f2328">LIMA LAMBANG SILA PANCASILA</text>
          {[
            { no: 'Sila 1', sym: '★', name: 'Bintang', sub: 'Ketuhanan', bg: '#1e293b', fg: '#facc15', x: 24 },
            { no: 'Sila 2', sym: '◎', name: 'Rantai', sub: 'Kemanusiaan', bg: '#dc2626', fg: '#fde047', x: 136 },
            { no: 'Sila 3', sym: '♣', name: 'Pohon Beringin', sub: 'Persatuan', bg: '#ffffff', fg: '#15803d', x: 248 },
            { no: 'Sila 4', sym: '❖', name: 'Kepala Banteng', sub: 'Musyawarah', bg: '#b91c1c', fg: '#ffffff', x: 360 },
            { no: 'Sila 5', sym: '✿', name: 'Padi & Kapas', sub: 'Keadilan', bg: '#fefce8', fg: '#a16207', x: 472 },
          ].map((s) => (
            <g key={s.no} transform={`translate(${s.x}, 46)`}>
              <rect width="102" height="108" fill={s.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="51" y="68" textAnchor="middle" fontSize="42" fontWeight="800" fill={s.fg}>{s.sym}</text>
              <text x="51" y="130" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">{s.no}</text>
              <text x="51" y="147" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">{s.name}</text>
              <text x="51" y="163" textAnchor="middle" fontSize="10" fill="#475569">{s.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-salat-berjemaah':
      return (
        <svg viewBox="0 0 600 230" className={cls} role="img" aria-label="Denah saf salat berjemaah yang lurus dan rapat">
          <rect width="600" height="230" fill="#ecfdf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">SUSUNAN SAF SALAT BERJEMAAH (Lurus &amp; Rapat)</text>
          <text x="300" y="44" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">▲ Arah Kiblat ▲</text>
          {/* Imam */}
          <rect x="255" y="54" width="90" height="32" fill="#047857" stroke="#1f2328" strokeWidth="2" />
          <text x="300" y="75" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">IMAM</text>
          {/* Saf 1 */}
          <line x1="90" y1="118" x2="510" y2="118" stroke="#047857" strokeWidth="2" strokeDasharray="6 4" />
          {[140, 204, 268, 332, 396, 460].map((x) => (
            <circle key={x} cx={x} cy="118" r="16" fill="#6ee7b7" stroke="#1f2328" strokeWidth="2" />
          ))}
          <text x="300" y="151" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">Saf 1: Makmum Laki-laki (bahu rapat, tumit lurus)</text>
          {/* Saf 2 */}
          <line x1="90" y1="184" x2="510" y2="184" stroke="#047857" strokeWidth="2" strokeDasharray="6 4" />
          {[172, 236, 300, 364, 428].map((x) => (
            <circle key={x} cx={x} cy="184" r="16" fill="#a7f3d0" stroke="#1f2328" strokeWidth="2" />
          ))}
          <text x="300" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">Saf Belakang: Makmum Perempuan</text>
        </svg>
      );

    case 'img-alquran-rehal':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Bagan empat kitab suci Allah dan rasul penerimanya">
          <rect width="600" height="220" fill="#ecfdf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">4 KITAB SUCI ALLAH SWT. &amp; RASUL PENERIMA</text>
          {[
            { kitab: 'Taurat', nabi: 'Nabi Musa a.s.', umat: 'Bani Israil', x: 26, bg: '#dbeafe' },
            { kitab: 'Zabur', nabi: 'Nabi Daud a.s.', umat: 'Bani Israil', x: 166, bg: '#fef3c7' },
            { kitab: 'Injil', nabi: 'Nabi Isa a.s.', umat: 'Bani Israil', x: 306, bg: '#ffedd5' },
            { kitab: "Al-Qur'an", nabi: 'Nabi Muhammad saw.', umat: 'Seluruh Umat', x: 446, bg: '#bbf7d0' },
          ].map((k) => (
            <g key={k.kitab} transform={`translate(${k.x}, 54)`}>
              <rect width="128" height="132" fill={k.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="64" y="42" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">{k.kitab}</text>
              <line x1="16" y1="58" x2="112" y2="58" stroke="#1f2328" strokeWidth="1.5" />
              <text x="64" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e293b">{k.nabi}</text>
              <text x="64" y="110" textAnchor="middle" fontSize="10" fill="#475569">Untuk: {k.umat}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-kalimah-tayyibah':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Empat kartu kalimah tayyibah">
          <rect width="600" height="220" fill="#fbfaf5" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">KALIMAH ṬAYYIBAH &amp; WAKTU MENGUCAPKANNYA</text>
          {[
            { kata: 'Subhānallāh', arti: 'Mahasuci Allah', saat: 'Melihat hal menakjubkan / ciptaan Allah', x: 26, bg: '#dcfce7' },
            { kata: 'Māsyāallāh', arti: 'Atas kehendak Allah', saat: 'Kagum pada keindahan / prestasi', x: 166, bg: '#dbeafe' },
            { kata: 'Insyāallāh', arti: 'Jika Allah menghendaki', saat: 'Berjanji / merencanakan sesuatu', x: 306, bg: '#fef3c7' },
            { kata: 'Allāhu Akbar', arti: 'Allah Mahabesar', saat: 'Salat, azan, atau mengagungkan Allah', x: 446, bg: '#ffedd5' },
          ].map((c) => (
            <g key={c.kata} transform={`translate(${c.x}, 52)`}>
              <rect width="128" height="136" fill={c.bg} stroke="#1f2328" strokeWidth="2" />
              <text x="64" y="38" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#0f172a">{c.kata}</text>
              <text x="64" y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">{c.arti}</text>
              <line x1="14" y1="74" x2="114" y2="74" stroke="#94a3b8" strokeWidth="1" />
              <text x="64" y="96" textAnchor="middle" fontSize="9.5" fill="#334155">{c.saat.slice(0, 20)}</text>
              <text x="64" y="112" textAnchor="middle" fontSize="9.5" fill="#334155">{c.saat.slice(20)}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-unggah-ungguh':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Bagan unggah-ungguh basa Jawa ngoko lan krama">
          <rect width="600" height="220" fill="#fefce8" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">UNGGAH-UNGGUH BASA JAWA (NGOKO vs KRAMA)</text>
          <rect x="34" y="48" width="254" height="146" fill="#ffedd5" stroke="#78350f" strokeWidth="2.5" />
          <text x="161" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#78350f">BASA NGOKO</text>
          <text x="161" y="93" textAnchor="middle" fontSize="10.5" fill="#9a3412">Marang kanca sepantaran / luwih enom</text>
          <text x="58" y="122" fontSize="12" fontWeight="700" fill="#1f2328">• mangan (makan)</text>
          <text x="58" y="146" fontSize="12" fontWeight="700" fill="#1f2328">• turu (tidur)</text>
          <text x="58" y="170" fontSize="12" fontWeight="700" fill="#1f2328">• lunga (pergi)</text>

          <rect x="312" y="48" width="254" height="146" fill="#dcfce7" stroke="#166534" strokeWidth="2.5" />
          <text x="439" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532d">BASA KRAMA (ALUS)</text>
          <text x="439" y="93" textAnchor="middle" fontSize="10.5" fill="#166534">Marang wong tuwa, guru, luwih sepuh</text>
          <text x="336" y="122" fontSize="12" fontWeight="700" fill="#1f2328">• dhahar / nedha (makan)</text>
          <text x="336" y="146" fontSize="12" fontWeight="700" fill="#1f2328">• sare / tilem (tidur)</text>
          <text x="336" y="170" fontSize="12" fontWeight="700" fill="#1f2328">• tindak / kesah (pergi)</text>
        </svg>
      );

    case 'img-senam-irama':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Tahapan gerak berirama hitungan 1 sampai 4">
          <rect width="600" height="220" fill="#f0f9ff" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">URUTAN GERAK BERIRAMA (HITUNGAN 1–4)</text>
          {[
            { h: 'Hitungan 1', desc: 'Kaki kiri melangkah', arm: 'Ayun tangan kanan', x: 30 },
            { h: 'Hitungan 2', desc: 'Kaki kanan merapat', arm: 'Lengan kembali turun', x: 170 },
            { h: 'Hitungan 3', desc: 'Kaki kanan melangkah', arm: 'Ayun tangan kiri', x: 310 },
            { h: 'Hitungan 4', desc: 'Kaki kiri merapat', arm: 'Sikap tegak siap', x: 450 },
          ].map((step, i) => (
            <g key={step.h} transform={`translate(${step.x}, 50)`}>
              <rect width="120" height="140" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <rect width="120" height="28" fill="#0284c7" />
              <text x="60" y="19" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">{step.h}</text>
              {/* Stick figure */}
              <circle cx="60" cy="52" r="9" fill="#fde68a" stroke="#1f2328" strokeWidth="2" />
              <line x1="60" y1="61" x2="60" y2="86" stroke="#1f2328" strokeWidth="3" />
              <line x1="60" y1="68" x2={i % 2 === 0 ? '40' : '48'} y2={i % 2 === 0 ? '58' : '82'} stroke="#1f2328" strokeWidth="2.5" />
              <line x1="60" y1="68" x2={i % 2 === 0 ? '80' : '72'} y2={i % 2 === 0 ? '80' : '82'} stroke="#1f2328" strokeWidth="2.5" />
              <line x1="60" y1="86" x2={i % 2 === 0 ? '44' : '54'} y2="106" stroke="#1f2328" strokeWidth="2.5" />
              <line x1="60" y1="86" x2={i % 2 === 0 ? '76' : '66'} y2="106" stroke="#1f2328" strokeWidth="2.5" />
              <text x="60" y="121" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">{step.desc}</text>
              <text x="60" y="133" textAnchor="middle" fontSize="9" fill="#475569">{step.arm}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-keselamatan-air':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Gerak meluncur di kolam dangkal dan aturan keselamatan air">
          <rect width="600" height="220" fill="#e0f2fe" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">GERAK DASAR MELUNCUR (Kolam Dangkal)</text>
          {/* Pool wall & water */}
          <rect x="34" y="62" width="32" height="122" fill="#94a3b8" stroke="#1f2328" strokeWidth="2" />
          <rect x="66" y="102" width="340" height="82" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          {/* Streamline swimmer */}
          <line x1="88" y1="112" x2="220" y2="112" stroke="#1f2328" strokeWidth="6" strokeLinecap="round" />
          <circle cx="204" cy="108" r="11" fill="#fde68a" stroke="#1f2328" strokeWidth="2" />
          <line x1="215" y1="108" x2="278" y2="108" stroke="#1f2328" strokeWidth="4" strokeLinecap="round" />
          {/* Arrow */}
          <line x1="295" y1="112" x2="365" y2="112" stroke="#ffffff" strokeWidth="4" />
          <polygon points="365,104 382,112 365,120" fill="#ffffff" />
          <text x="235" y="148" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0c4a6e">Tolak kaki dari dinding → Badan lurus (streamline)</text>
          {/* Safety box */}
          <rect x="424" y="56" width="146" height="128" fill="#ffffff" stroke="#dc2626" strokeWidth="2.5" />
          <text x="497" y="78" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#dc2626">ATURAN AMAN</text>
          <text x="436" y="100" fontSize="10" fontWeight="700" fill="#0f172a">✓ Diawasi guru/ortu</text>
          <text x="436" y="120" fontSize="10" fontWeight="700" fill="#0f172a">✓ Pemanasan dulu</text>
          <text x="436" y="140" fontSize="10" fontWeight="700" fill="#0f172a">✗ Dilarang berlari</text>
          <text x="436" y="160" fontSize="10" fontWeight="700" fill="#0f172a">✗ Jangan dorong</text>
        </svg>
      );

    case 'img-prepositions-place':
      return (
        <svg viewBox="0 0 600 230" className={cls} role="img" aria-label="Diagram preposisi tempat bahasa Inggris">
          <rect width="600" height="230" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">PREPOSITIONS OF PLACE (Kata Depan Tempat)</text>
          {/* IN */}
          <g transform="translate(24,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <rect x="20" y="42" width="44" height="36" fill="none" stroke="#92400e" strokeWidth="3" />
            <circle cx="42" cy="60" r="10" fill="#ef4444" />
            <text x="42" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">in</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di dalam</text>
          </g>
          {/* ON */}
          <g transform="translate(118,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <rect x="20" y="54" width="44" height="30" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
            <circle cx="42" cy="42" r="10" fill="#ef4444" />
            <text x="42" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">on</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di atas</text>
          </g>
          {/* UNDER */}
          <g transform="translate(212,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <rect x="18" y="34" width="48" height="22" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
            <circle cx="42" cy="74" r="10" fill="#ef4444" />
            <text x="42" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">under</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di bawah</text>
          </g>
          {/* IN FRONT OF */}
          <g transform="translate(306,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <rect x="26" y="32" width="38" height="36" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
            <circle cx="34" cy="70" r="11" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
            <text x="42" y="132" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">in front of</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di depan</text>
          </g>
          {/* BEHIND */}
          <g transform="translate(400,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <circle cx="52" cy="40" r="11" fill="#ef4444" />
            <rect x="20" y="42" width="40" height="38" fill="#fde68a" stroke="#92400e" strokeWidth="2.5" />
            <text x="42" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">behind</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di belakang</text>
          </g>
          {/* BETWEEN */}
          <g transform="translate(494,46)">
            <rect width="84" height="110" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
            <rect x="8" y="44" width="22" height="34" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            <circle cx="42" cy="61" r="9" fill="#ef4444" />
            <rect x="54" y="44" width="22" height="34" fill="#fde68a" stroke="#92400e" strokeWidth="2" />
            <text x="42" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">between</text>
            <text x="42" y="148" textAnchor="middle" fontSize="10" fill="#475569">di antara</text>
          </g>
        </svg>
      );

    case 'img-tugas-pemimpin':
      return (
        <svg viewBox="0 0 600 240" className={cls} role="img" aria-label="Bagan tugas pemimpin masyarakat dari RT hingga Bupati">
          <rect width="600" height="240" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#14532d">TUGAS PEMIMPIN DI DAERAHKU (KAB. SIDOARJO)</text>
          {[
            { title: 'Bupati & Wakil', desc1: 'Memimpin kabupaten', desc2: 'Jalan, sekolah, RSUD', x: 24, bg: '#bbf7d0' },
            { title: 'Camat (Porong)', desc1: 'Koordinasi kecamatan', desc2: 'Pelayanan surat warga', x: 166, bg: '#dbeafe' },
            { title: 'Kades / Lurah', desc1: 'Pimpin desa/kelurahan', desc2: 'Posyandu & jalan desa', x: 308, bg: '#fef3c7' },
            { title: 'Ketua RT / RW', desc1: 'Urus warga terdekat', desc2: 'Ronda & kerja bakti', x: 450, bg: '#ffedd5' },
          ].map((c) => (
            <g key={c.title} transform={`translate(${c.x}, 48)`}>
              <rect width="126" height="156" fill={c.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="63" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">{c.title}</text>
              <line x1="12" y1="48" x2="114" y2="48" stroke="#1f2328" strokeWidth="1.5" />
              <text x="63" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e293b">{c.desc1}</text>
              <text x="63" y="114" textAnchor="middle" fontSize="10" fill="#475569">{c.desc2}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-sejarah-tradisi':
      return (
        <svg viewBox="0 0 600 230" className={cls} role="img" aria-label="Peta sejarah tradisi dan warisan budaya lokal">
          <rect width="600" height="230" fill="#fffbeb" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">SEJARAH TRADISI &amp; WARISAN BUDAYA</text>
          {[
            { name: 'Candi Pari (Porong)', era: 'Majapahit (1371 M)', makna: 'Syukur hasil panen padi', x: 24, bg: '#ffedd5' },
            { name: 'Lelang Bandeng', era: 'Tradisi Sidoarjo', makna: 'Rayakan Maulid & sedekah', x: 214, bg: '#dbeafe' },
            { name: 'Nyadran Kupang', era: 'Nelayan Balongdowo', makna: 'Doa selamat di laut', x: 404, bg: '#dcfce7' },
          ].map((t) => (
            <g key={t.name} transform={`translate(${t.x}, 48)`}>
              <rect width="172" height="146" fill={t.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="86" y="36" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{t.name}</text>
              <line x1="16" y1="50" x2="156" y2="50" stroke="#1f2328" strokeWidth="1.5" />
              <text x="86" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">{t.era}</text>
              <text x="86" y="112" textAnchor="middle" fontSize="10.5" fill="#1e293b">{t.makna}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-nilai-tradisi':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Empat nilai luhur tradisi Indonesia">
          <rect width="600" height="220" fill="#f0fdf4" />
          <text x="300" y="28" textAnchor="middle" fontSize="14" fontWeight="800" fill="#14532d">NILAI-NILAI LUHUR DALAM TRADISI INDONESIA</text>
          {[
            { k: 'Gotong Royong', d: 'Bekerja bersama ringan', x: 26, bg: '#bbf7d0' },
            { k: 'Rasa Syukur', d: 'Berterima kasih pada Tuhan', x: 166, bg: '#fef3c7' },
            { k: 'Musyawarah', d: 'Mufakat damai bersama', x: 306, bg: '#dbeafe' },
            { k: 'Toleransi', d: 'Hargai perbedaan adat', x: 446, bg: '#fce7f3' },
          ].map((n) => (
            <g key={n.k} transform={`translate(${n.x}, 52)`}>
              <rect width="128" height="132" fill={n.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="64" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{n.k}</text>
              <line x1="14" y1="70" x2="114" y2="70" stroke="#1f2328" strokeWidth="1.5" />
              <text x="64" y="96" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{n.d}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-adaptasi-alam':
      return (
        <svg viewBox="0 0 600 230" className={cls} role="img" aria-label="Adaptasi pakaian, rumah, dan pekerjaan di pantai, dataran rendah, dan pegunungan">
          <rect width="600" height="230" fill="#f8fafc" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">ADAPTASI MANUSIA DENGAN BENTANG ALAM</text>
          {[
            { area: 'Pantai / Pesisir', rumah: 'Rumah panggung / atap tinggi', baju: 'Pakaian tipis & menyerap', kerja: 'Nelayan, petambak, garam', x: 24, bg: '#e0f2fe' },
            { area: 'Dataran Rendah', rumah: 'Genteng lebar & berventilasi', baju: 'Pakaian katun ringan', kerja: 'Petani, pabrik, pedagang', x: 214, bg: '#dcfce7' },
            { area: 'Dataran Tinggi', rumah: 'Atap rendah & dinding rapat', baju: 'Jaket / pakaian tebal', kerja: 'Petani teh, sayur, stroberi', x: 404, bg: '#fef3c7' },
          ].map((a) => (
            <g key={a.area} transform={`translate(${a.x}, 46)`}>
              <rect width="172" height="162" fill={a.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="86" y="30" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{a.area}</text>
              <line x1="12" y1="42" x2="160" y2="42" stroke="#1f2328" strokeWidth="1.5" />
              <text x="14" y="66" fontSize="10" fontWeight="700" fill="#1e293b">Rumah:</text>
              <text x="14" y="80" fontSize="10" fill="#334155">{a.rumah}</text>
              <text x="14" y="102" fontSize="10" fontWeight="700" fill="#1e293b">Pakaian:</text>
              <text x="14" y="116" fontSize="10" fill="#334155">{a.baju}</text>
              <text x="14" y="138" fontSize="10" fontWeight="700" fill="#1e293b">Pekerjaan:</text>
              <text x="14" y="152" fontSize="10" fill="#334155">{a.kerja}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-bangun-datar-sudut':
      return (
        <svg viewBox="0 0 600 280" className={cls} role="img" aria-label="Diagram unsur bangun datar: sisi, titik sudut, jenis sudut, garis sejajar, dan tegak lurus">
          <rect width="600" height="280" fill="#fbfaf5" />
          <text x="300" y="24" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e3a8a">UNSUR-UNSUR BANGUN DATAR &amp; HUBUNGAN GARIS</text>
          {/* Box 1: Persegi Panjang (Sisi, Sudut, Titik Sudut) */}
          <rect x="20" y="42" width="180" height="114" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="110" y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">Sisi &amp; Titik Sudut</text>
          <rect x="52" y="72" width="116" height="62" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="3" />
          {/* Right angle marker */}
          <polyline points="52,84 64,84 64,72" fill="none" stroke="#dc2626" strokeWidth="2" />
          {/* Vertices */}
          <circle cx="52" cy="72" r="4.5" fill="#dc2626" />
          <circle cx="168" cy="72" r="4.5" fill="#dc2626" />
          <circle cx="52" cy="134" r="4.5" fill="#dc2626" />
          <circle cx="168" cy="134" r="4.5" fill="#dc2626" />
          <text x="110" y="149" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e293b">4 sisi · 4 titik sudut · 4 sudut siku-siku</text>

          {/* Box 2: Jenis Sudut */}
          <rect x="210" y="42" width="180" height="114" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="300" y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">3 Jenis Sudut Utama</text>
          {/* Lancip */}
          <polyline points="262,88 228,124 274,124" fill="none" stroke="#16a34a" strokeWidth="3" />
          <text x="250" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">Lancip (&lt;90°)</text>
          {/* Siku-siku */}
          <polyline points="292,82 292,124 328,124" fill="none" stroke="#2563eb" strokeWidth="3" />
          <polyline points="292,114 302,114 302,124" fill="none" stroke="#2563eb" strokeWidth="1.5" />
          <text x="308" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1d4ed8">Siku (90°)</text>
          {/* Tumpul */}
          <polyline points="344,92 362,124 384,124" fill="none" stroke="#d97706" strokeWidth="3" />
          <text x="364" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">Tumpul (&gt;90°)</text>

          {/* Box 3: Segitiga */}
          <rect x="400" y="42" width="180" height="114" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="490" y="60" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">Segitiga</text>
          <polygon points="490,72 440,132 540,132" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
          <circle cx="490" cy="72" r="4" fill="#dc2626" />
          <circle cx="440" cy="132" r="4" fill="#dc2626" />
          <circle cx="540" cy="132" r="4" fill="#dc2626" />
          <text x="490" y="149" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#14532d">3 sisi · 3 sudut · 3 titik sudut</text>

          {/* Bottom Box 4: Garis Sejajar */}
          <rect x="20" y="168" width="272" height="94" fill="#eff6ff" stroke="#1f2328" strokeWidth="2" />
          <text x="156" y="188" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e3a8a">Garis Sejajar (//)</text>
          <line x1="65" y1="208" x2="247" y2="208" stroke="#1d4ed8" strokeWidth="3.5" />
          <line x1="65" y1="230" x2="247" y2="230" stroke="#1d4ed8" strokeWidth="3.5" />
          <text x="156" y="250" textAnchor="middle" fontSize="10" fill="#1e40af">Jarak selalu sama, tidak pernah berpotongan</text>

          {/* Bottom Box 5: Garis Tegak Lurus */}
          <rect x="308" y="168" width="272" height="94" fill="#fef2f2" stroke="#1f2328" strokeWidth="2" />
          <text x="444" y="188" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#991b1b">Garis Tegak Lurus (⊥)</text>
          <line x1="444" y1="196" x2="444" y2="240" stroke="#dc2626" strokeWidth="3.5" />
          <line x1="380" y1="238" x2="508" y2="238" stroke="#dc2626" strokeWidth="3.5" />
          <polyline points="444,226 456,226 456,238" fill="none" stroke="#1f2328" strokeWidth="2" />
          <text x="444" y="254" textAnchor="middle" fontSize="10" fill="#991b1b">Berpotongan membentuk sudut siku-siku (90°)</text>
        </svg>
      );

    case 'img-salat-rawatib':
      return (
        <svg viewBox="0 0 600 240" className={cls} role="img" aria-label="Bagan salat sunah rawatib qabliyah dan badiyah muakkad">
          <rect width="600" height="240" fill="#ecfdf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">SALAT SUNAH RAWATIB MU&apos;AKKAD (10 ATAU 12 RAKAAT)</text>
          {[
            { w: 'Subuh', q: '2 Rakaat (Qabliyah)', b: '—', x: 20 },
            { w: 'Zuhur', q: '2 / 4 Rakaat (Qabliyah)', b: '2 Rakaat (Ba\'diyah)', x: 136 },
            { w: 'Asar', q: 'Ghairu Mu\'akkad', b: '—', x: 252 },
            { w: 'Magrib', q: 'Ghairu Mu\'akkad', b: '2 Rakaat (Ba\'diyah)', x: 368 },
            { w: 'Isya', q: 'Ghairu Mu\'akkad', b: '2 Rakaat (Ba\'diyah)', x: 484 },
          ].map((s) => (
            <g key={s.w} transform={`translate(${s.x}, 48)`}>
              <rect width="100" height="162" fill="#ffffff" stroke="#047857" strokeWidth="2.5" />
              <rect width="100" height="30" fill="#047857" />
              <text x="50" y="20" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{s.w}</text>
              <text x="50" y="54" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065f46">Sebelum (Qabliyah)</text>
              <text x="50" y="72" textAnchor="middle" fontSize="9" fill="#1e293b">{s.q.slice(0, 18)}</text>
              <line x1="10" y1="96" x2="90" y2="96" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="50" y="116" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0369a1">Sesudah (Ba&apos;diyah)</text>
              <text x="50" y="136" textAnchor="middle" fontSize="9" fill="#1e293b">{s.b.slice(0, 18)}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-hemat-energi-jawa':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Cara hemat energi dan jenis kalimat bahasa Jawa">
          <rect width="600" height="220" fill="#fefce8" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">HEMAT ENERGI LAN JENISING UKARA (BASA JAWA)</text>
          <rect x="24" y="46" width="268" height="150" fill="#dcfce7" stroke="#166534" strokeWidth="2.5" />
          <text x="158" y="70" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#14532d">Tindakan Hemat Energi</text>
          <text x="40" y="96" fontSize="11" fontWeight="700" fill="#1e293b">1. Mateni lampu yen awan / ora dienggo</text>
          <text x="40" y="122" fontSize="11" fontWeight="700" fill="#1e293b">2. Nutup kran banyu sawise adus</text>
          <text x="40" y="148" fontSize="11" fontWeight="700" fill="#1e293b">3. Gunakake briket / areng bathok</text>
          <text x="40" y="174" fontSize="11" fontWeight="700" fill="#1e293b">4. Mlaku utawa sepedaan menyang cedhak</text>

          <rect x="308" y="46" width="268" height="150" fill="#ffedd5" stroke="#9a3412" strokeWidth="2.5" />
          <text x="442" y="70" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#7c2d12">Telung Jenis Ukara</text>
          <text x="324" y="98" fontSize="11" fontWeight="700" fill="#1e293b">• Andharan (berita): tanda titik (.)</text>
          <text x="324" y="126" fontSize="11" fontWeight="700" fill="#1e293b">• Pitakon (tanya): tanda tanya (?)</text>
          <text x="324" y="154" fontSize="11" fontWeight="700" fill="#1e293b">• Pakon (perintah): tanda seru (!)</text>
        </svg>
      );

    case 'img-aksara-jawa-legena':
      return (
        <svg viewBox="0 0 600 260" className={cls} role="img" aria-label="Tabel dua puluh aksara Jawa legena ha sampai nga">
          <rect width="600" height="260" fill="#fffbeb" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">20 AKSARA JAWA LEGENA (DENTAWYANJANA / CARAKAN)</text>
          {[
            ['ꦲ', 'ha'], ['ꦤ', 'na'], ['ꦕ', 'ca'], ['ꦫ', 'ra'], ['ꦏ', 'ka'],
            ['ꦢ', 'da'], ['ꦠ', 'ta'], ['ꦱ', 'sa'], ['ꦮ', 'wa'], ['ꦭ', 'la'],
            ['ꦥ', 'pa'], ['ꦣ', 'dha'], ['ꦗ', 'ja'], ['ꦪ', 'ya'], ['ꦚ', 'nya'],
            ['ꦩ', 'ma'], ['ꦒ', 'ga'], ['ꦧ', 'ba'], ['ꦛ', 'tha'], ['ꦔ', 'nga'],
          ].map(([glyph, latin], idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const x = 40 + col * 106;
            const y = 42 + row * 50;
            return (
              <g key={latin} transform={`translate(${x}, ${y})`}>
                <rect width="94" height="42" fill="#ffffff" stroke="#78350f" strokeWidth="2" />
                <text x="28" y="29" textAnchor="middle" fontSize="22" fontWeight="700" fill="#1f2328">{glyph}</text>
                <text x="68" y="27" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400e">{latin}</text>
              </g>
            );
          })}
        </svg>
      );

    case 'img-kebugaran-jasmani':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Empat unsur latihan kebugaran jasmani anak">
          <rect width="600" height="220" fill="#f0f9ff" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">LATIHAN KEBUGARAN JASMANI UNTUK KESEHATAN</text>
          {[
            { t: 'Kekuatan Otot', ex: 'Push-up lutut, tarik tambang', x: 24, bg: '#dbeafe' },
            { t: 'Kelentukan', ex: 'Cium lutut, kayang ringan', x: 166, bg: '#dcfce7' },
            { t: 'Daya Tahan', ex: 'Jogging santai, lompat tali', x: 308, bg: '#fef3c7' },
            { t: 'Keseimbangan', ex: 'Berdiri 1 kaki sikap bangau', x: 450, bg: '#fce7f3' },
          ].map((k) => (
            <g key={k.t} transform={`translate(${k.x}, 50)`}>
              <rect width="126" height="136" fill={k.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="63" y="44" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">{k.t}</text>
              <line x1="12" y1="60" x2="114" y2="60" stroke="#1f2328" strokeWidth="1.5" />
              <text x="63" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{k.ex.split(',')[0]}</text>
              <text x="63" y="110" textAnchor="middle" fontSize="10" fill="#475569">{k.ex.split(',')[1] || ''}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-tekstur-3d':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Perbedaan tekstur nyata dan semu serta karya 3 dimensi">
          <rect width="600" height="220" fill="#fffbeb" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">TEKSTUR NYATA vs SEMU &amp; BENTUK 3 DIMENSI</text>
          <rect x="24" y="46" width="176" height="148" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="112" y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">Tekstur Nyata</text>
          <text x="112" y="92" textAnchor="middle" fontSize="10" fill="#334155">Diraba &amp; dilihat sama</text>
          <text x="112" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Kulit kayu, batu, pasir</text>
          <text x="112" y="140" textAnchor="middle" fontSize="10" fill="#475569">Teknik: kolase bahan alam</text>

          <rect x="212" y="46" width="176" height="148" fill="#ffffff" stroke="#1f2328" strokeWidth="2" />
          <text x="300" y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4ed8">Tekstur Semu</text>
          <text x="300" y="92" textAnchor="middle" fontSize="10" fill="#334155">Tampak kasar, diraba licin</text>
          <text x="300" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">Gambar arsiran / frottage</text>
          <text x="300" y="140" textAnchor="middle" fontSize="10" fill="#475569">Teknik: gosok koin/daun</text>

          <rect x="400" y="46" width="176" height="148" fill="#fef3c7" stroke="#1f2328" strokeWidth="2" />
          <text x="488" y="70" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">Bentuk 3 Dimensi (3D)</text>
          <polygon points="462,102 504,102 518,90 476,90" fill="#fbbf24" stroke="#1f2328" strokeWidth="2" />
          <rect x="462" y="102" width="42" height="42" fill="#f59e0b" stroke="#1f2328" strokeWidth="2" />
          <polygon points="504,102 518,90 518,132 504,144" fill="#d97706" stroke="#1f2328" strokeWidth="2" />
          <text x="488" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Punya panjang, lebar, tinggi</text>
        </svg>
      );

    case 'img-apresiasi-karya':
      return (
        <svg viewBox="0 0 600 210" className={cls} role="img" aria-label="Langkah apresiasi karya seni dan jurnal visual siswa">
          <rect width="600" height="210" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e">4 LANGKAH APRESIASI KARYA &amp; JURNAL VISUAL</text>
          {[
            { no: '1. Amati', desc: 'Lihat warna, garis, & bentuk', x: 24, bg: '#dbeafe' },
            { no: '2. Pahami', desc: 'Tanyakan bahan & tekniknya', x: 166, bg: '#dcfce7' },
            { no: '3. Hargai', desc: 'Beri pujian tulus & saran sopan', x: 308, bg: '#fef3c7' },
            { no: '4. Catat', desc: 'Simpan sketsa di jurnal visual', x: 450, bg: '#fce7f3' },
          ].map((a) => (
            <g key={a.no} transform={`translate(${a.x}, 50)`}>
              <rect width="126" height="126" fill={a.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="63" y="42" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">{a.no}</text>
              <line x1="14" y1="58" x2="112" y2="58" stroke="#1f2328" strokeWidth="1.5" />
              <text x="63" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">{a.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-classroom-clean':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Diagram kata sifat kondisi kelas dalam Bahasa Inggris">
          <rect width="600" height="220" fill="#f0f9ff" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">ADJECTIVES AT SCHOOL (Kata Sifat Ruangan)</text>
          {[
            { en: 'Clean ↔ Dirty', id: 'Bersih ↔ Kotor', x: 24, bg: '#dcfce7' },
            { en: 'Tidy ↔ Messy', id: 'Rapi ↔ Berantakan', x: 166, bg: '#dbeafe' },
            { en: 'Big ↔ Small', id: 'Besar ↔ Kecil', x: 308, bg: '#fef3c7' },
            { en: 'Bright ↔ Dark', id: 'Terang ↔ Gelap', x: 450, bg: '#ffedd5' },
          ].map((w) => (
            <g key={w.en} transform={`translate(${w.x}, 52)`}>
              <rect width="126" height="132" fill={w.bg} stroke="#1f2328" strokeWidth="2.5" />
              <text x="63" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{w.en}</text>
              <line x1="14" y1="70" x2="112" y2="70" stroke="#1f2328" strokeWidth="1.5" />
              <text x="63" y="98" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">{w.id}</text>
            </g>
          ))}
        </svg>
      );

    case 'img-twenty-books':
      return (
        <svg viewBox="0 0 600 220" className={cls} role="img" aria-label="Penggunaan There is dan There are serta angka 11 sampai 20">
          <rect width="600" height="220" fill="#fbfaf5" />
          <text x="300" y="26" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369a1">THERE IS / THERE ARE &amp; NUMBERS (11–20)</text>
          <rect x="24" y="46" width="268" height="148" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.5" />
          <text x="158" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1e3a8a">There is (Tunggal = 1)</text>
          <text x="158" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">There is ONE whiteboard.</text>
          <text x="158" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">There is A globe on the table.</text>
          <text x="158" y="162" textAnchor="middle" fontSize="10.5" fill="#1e40af">Pakai &quot;is&quot; untuk benda berjumlah 1</text>

          <rect x="308" y="46" width="268" height="148" fill="#dcfce7" stroke="#15803d" strokeWidth="2.5" />
          <text x="442" y="72" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532d">There are (Jamak ≥ 2)</text>
          <text x="442" y="102" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">There are TWENTY books.</text>
          <text x="442" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">There are TWELVE pencils.</text>
          <text x="442" y="162" textAnchor="middle" fontSize="10.5" fill="#166534">Pakai &quot;are&quot; + akhiran -s untuk jamak</text>
        </svg>
      );

    default:
      return null;
  }
}
