# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di sini.
Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [1.1.0] - 2026-11-09

### Ditambahkan

#### Halaman Tes Penempatan (`/tes-penempatan`)
- Halaman baru `src/pages/PlacementTestPage.jsx` dengan 3 fase: Intro → Data Diri → Soal → Hasil.
- **Form Data Diri**: input Nama (wajib) dan No HP (opsional) sebelum memulai tes.
- **27 pertanyaan total**:
  - 25 soal akademik pilihan ganda: Grammar (5), Vocabulary (5), Reading (5), Listening (5), Writing Structure (5).
  - 2 kuesioner: Learning History (riwayat belajar) dan Learning Motivation (alasan belajar).
- Progress bar di header menunjukkan posisi soal saat ini.
- Navigasi Sebelumnya/Berikutnya; tombol Berikutnya disabled jika belum menjawab.
- **Halaman hasil** menampilkan rekomendasi kelas (Pemula/Menengah/Lanjut), skor per kriteria dalam bar chart, sapaan dengan nama peserta.
- Tombol "Daftar Sekarang" di hasil tes langsung membuka WhatsApp dengan pesan otomatis menyebut rekomendasi kelas.
- Route `/tes-penempatan` didaftarkan di `src/App.jsx` (tersedia tanpa login).

#### Gambar Banner Landing Page
- Mengganti banner slider (emoji placeholder) dengan gambar statis full-width dari `src/assets/`.
- CSS baru: `.landing-banner-static` dan `.landing-banner-static-img`.

### Diubah

#### Landing Page (`src/pages/LandingPage.jsx`)
- **Logo**: diganti dari teks "LC" menjadi gambar logo resmi Life Course (`LOGO BARU LC 2_NrCv.jpg`).
- **Banner**: slider 4 slide dihapus, diganti banner gambar statis full-width.
- **Section Hero**: kartu tabel SAW (Profil Siswa) dihapus; layout menjadi satu kolom terpusat dengan copy promosi Life Course.
- **Program Kelas**: dikurangi dari 6 menjadi 3 kelas (Pemula Rp 50.000/bln, Menengah Rp 60.000/bln, Lanjut Rp 60.000/bln), kapasitas maks. 15 siswa.
- **Statistik**: Siswa aktif 40, Program kelas 3, Pengajar bersertifikat 2, Tahun pengalaman 12.
- **Section Cara Pemilihan**: judul dan deskripsi diubah agar berbicara langsung ke calon pendaftar yang bingung memilih kelas; tombol "Coba Tes Penempatan Kelas" diarahkan ke `/tes-penempatan`.
- **Section CTA Akhir**: teks diubah menjadi ajakan tes penempatan; kata "SPK" dihapus dari tombol dan deskripsi.
- **Footer**: alamat diperbarui ke Kp. Tamansari Rt. 02/15, Ds. Tamansari, Kec. Tamansari, Kabupaten Bogor, Jawa Barat 16610; telepon `0859-2005-9191`; email `lpklifecourse@gmail.com`; teks "Demo SPK" dihapus.
- **Header**: tombol "Coba Demo SPK" dihapus; tersisa link Masuk saja.
- **Tombol "Daftar"** di card program: diarahkan ke WhatsApp `0859-2005-9191` dengan pesan otomatis menyebut nama kelas.
- Keunggulan "Kelas Kecil": teks diupdate dari 25 menjadi 15 siswa.

#### Dashboard (`src/pages/DashboardPage.jsx`)
- Stat cards diperbarui: Total Siswa 40, Kelas Aktif 3, Sudah Tes 28, Rekomendasi 12.
- Kapasitas kelas diperbarui: Kelas Pemula (14/15), Kelas Menengah (15/15), Kelas Lanjut (11/15).
- Progres pipeline diperbarui: Kriteria & bobot 100%, Nilai tes 70%, Rekomendasi 30%.

#### Sidebar (`src/components/Sidebar.jsx`)
- Logo diganti dari placeholder "E" menjadi gambar logo Life Course.
- Nama kursus diubah dari "SPK / English Class" menjadi "LPK / Life Course".
- Menu "Landing Page" dihapus dari navigasi.

#### Topbar (`src/components/Topbar.jsx`)
- Subtitle diubah dari "English Class Placement" menjadi "Life Course — English Learning Center".

#### Data Kelas (`src/pages/ClassesPage.jsx`)
- `initialClasses` diperbarui:
  - K-01: Kelas Pemula, kap. 15, penempatan nilai < 40.
  - K-02: Kelas Menengah, kap. 15, penempatan nilai 40–69.
  - K-03: Kelas Lanjut, kap. 15, penempatan nilai ≥ 70.

#### Data Demo (`src/lib/demoData.js`)
- Kriteria ditambah dari 5 menjadi 7:
  - C-05: "Speaking" → "Writing Structure" (Benefit, 0.15).
  - C-06 baru: "Learning History" (Benefit, 0.10).
  - C-07 baru: "Learning Motivation" (Benefit, 0.10).
- Bobot didistribusikan ulang agar total tetap 1.00:
  - Grammar 0.20, Vocabulary 0.15, Reading 0.15, Listening 0.15, Writing Structure 0.15, Learning History 0.10, Learning Motivation 0.10.
- Skor demo S-001, S-002, S-003 dilengkapi untuk C-06 dan C-07.

#### Style (`src/styles.css`)
- Tambah class `.landing-banner-static`, `.landing-banner-static-img`.
- Tambah class `.landing-hero-promo`, `.landing-hero-promo-inner`, `.landing-hero-promo-desc`, `.landing-hero-promo-tagline`.
- Tambah class `.landing-brand-logo` (header & footer).
- Tambah class `.sidebar-brand-logo`.
- Tambah seluruh CSS halaman tes: `.test-page`, `.test-header`, `.test-progress-*`, `.test-intro*`, `.test-card`, `.test-option-btn`, `.test-result-*`, `.test-profile-form`, dll.
- Hapus CSS slider yang tidak lagi dirender (legacy — tetap ada di file untuk referensi).

### Dihapus
- Komponen slider emoji placeholder (`slider-illustration-placeholder`, `illustration-element`).
- Import `useEffect`, `ChevronLeft`, `ChevronRight` dari LandingPage (tidak dipakai setelah slider dihapus).
- Import `Globe` dan `Link` dari Sidebar (menu Landing Page dihapus).
- `bannerSlides` array dari LandingPage.

---

## [0.1.0] - 2026-11-04

### Ditambahkan
- Setup awal proyek React + Vite.
- Layout, Sidebar, Topbar, StatCard.
- Halaman: Landing, Login, Dashboard, Siswa, Kelas, Kriteria, Nilai Tes, SAW, Rekomendasi, Laporan, Profil.
- Mesin SAW (`src/lib/saw.js`) dengan normalisasi benefit/cost.
- Data demo awal (`src/lib/demoData.js`).
- Banner slider di landing page (4 slide dengan emoji placeholder).
