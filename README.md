# LPK Life Course — SPK Penempatan Kelas Bahasa Inggris

Aplikasi web berbasis React + Vite untuk sistem pendukung keputusan (SPK) penempatan kelas Bahasa Inggris menggunakan metode Simple Additive Weighting (SAW).

**Versi:** 1.1.0  
**Nama Lembaga:** LPK Life Course — English Learning Center  
**Metode SPK:** Simple Additive Weighting (SAW)

---

## Fitur Utama

- **Landing Page** — halaman publik dengan informasi kursus, program kelas, dan ajakan tes penempatan.
- **Tes Penempatan Kelas** — 27 pertanyaan (25 soal + 2 kuesioner) tanpa perlu login; hasil langsung tampil dengan rekomendasi kelas.
- **Dashboard** — ringkasan statistik, aktivitas terbaru, progres, dan kapasitas kelas.
- **Data Siswa** — CRUD siswa dengan pencarian dan filter.
- **Data Kelas** — CRUD 3 kelas (Pemula, Menengah, Lanjut) kapasitas 15 siswa.
- **Kriteria & Bobot** — CRUD 7 kriteria SAW dengan validasi total bobot = 1.00.
- **Input Nilai Tes** — input dan edit nilai per siswa per kriteria.
- **Perhitungan SAW** — normalisasi, nilai terbobot, preferensi, dan ranking.
- **Hasil Rekomendasi** — daftar peringkat dan rekomendasi kelas.
- **Laporan** — ringkasan hasil seleksi.
- **Profil Pengguna** — informasi akun.

---

## Struktur Kelas

| Kelas | Kapasitas | Harga/Bulan | Threshold SAW |
|---|---|---|---|
| Kelas Pemula | 15 siswa | Rp 50.000 | Nilai rata-rata < 40 |
| Kelas Menengah | 15 siswa | Rp 60.000 | Nilai rata-rata 40–69 |
| Kelas Lanjut | 15 siswa | Rp 60.000 | Nilai rata-rata ≥ 70 |

## Kriteria SAW

| ID | Kriteria | Tipe | Bobot |
|---|---|---|---|
| C-01 | Grammar | Benefit | 0.20 |
| C-02 | Vocabulary | Benefit | 0.15 |
| C-03 | Reading | Benefit | 0.15 |
| C-04 | Listening | Benefit | 0.15 |
| C-05 | Writing Structure | Benefit | 0.15 |
| C-06 | Learning History | Benefit | 0.10 |
| C-07 | Learning Motivation | Benefit | 0.10 |

---

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build production
npm run build

# Jalankan tes unit
npm test
```

---

## Struktur Proyek

```
src/
├── assets/              # Gambar (logo, banner)
├── components/          # Layout, Sidebar, Topbar, StatCard
├── lib/
│   ├── demoData.js      # Data demonstrasi (bukan produksi)
│   ├── saw.js           # Mesin kalkulasi SAW
│   └── saw.test.js      # Unit test SAW
├── pages/
│   ├── LandingPage.jsx
│   ├── PlacementTestPage.jsx  # Tes penempatan publik
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── StudentsPage.jsx
│   ├── ClassesPage.jsx
│   ├── CriteriaPage.jsx
│   ├── ScoresPage.jsx
│   ├── SawPage.jsx
│   ├── RecommendationsPage.jsx
│   ├── ReportsPage.jsx
│   └── ProfilePage.jsx
├── App.jsx
├── main.jsx
└── styles.css
SOT/
├── PRD.md               # Product Requirements Document
├── UI-GUIDELINE.md      # Panduan desain UI
└── IMPLEMENTATION_PLAN.md
AGENTS.md                # Kontrak AI coding agent
CHANGELOG.md             # Riwayat perubahan
```

---

## Kontak Lembaga

- **Alamat:** Kp. Tamansari Rt. 02/15, Ds. Tamansari, Kec. Tamansari, Kabupaten Bogor, Jawa Barat 16610
- **Telepon/WA:** 0859-2005-9191
- **Email:** lpklifecourse@gmail.com

---

## Catatan

- Data yang ditampilkan adalah **data demonstrasi**, bukan data produksi.
- Backend, database, dan autentikasi produksi belum diimplementasikan.
- Proteksi client-side bukan pengganti keamanan backend.
- Lihat `CHANGELOG.md` untuk riwayat perubahan lengkap.
- Lihat `SOT/PRD.md` untuk spesifikasi produk resmi.
