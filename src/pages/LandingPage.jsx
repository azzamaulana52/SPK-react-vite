import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Quote,
  Sparkles,
  Star,
  Target,
  Users,
  X,
} from 'lucide-react';

// Data dummy program / kelas Bahasa Inggris.
// Catatan: ini data demonstrasi untuk landing page, bukan data produksi.
const programs = [
  {
    id: 'pemula',
    name: 'Kelas Pemula',
    level: 'Pemula',
    duration: '1 bulan',
    format: 'Online / Offline',
    price: 'Rp 50.000 / bulan',
    schedule: '2x / minggu',
    seats: 15,
    badge: 'Populer',
    description: 'Cocok untuk kamu yang baru mulai belajar Bahasa Inggris dari nol.',
    features: ['Grammar dasar', 'Kosakata sehari-hari', 'Pengucapan (pronunciation)', 'Listening dasar'],
  },
  {
    id: 'menengah',
    name: 'Kelas Menengah',
    level: 'Menengah',
    duration: '1 bulan',
    format: 'Online / Offline',
    price: 'Rp 60.000 / bulan',
    schedule: '2x / minggu',
    seats: 15,
    badge: '',
    description: 'Untuk kamu yang sudah mengenal dasar dan ingin berkomunikasi lebih lancar.',
    features: ['Tenses lanjutan', 'Reading & writing', 'Speaking percakapan', 'Listening aktif'],
  },
  {
    id: 'lanjut',
    name: 'Kelas Lanjut',
    level: 'Lanjut',
    duration: '1 bulan',
    format: 'Online / Offline',
    price: 'Rp 60.000 / bulan',
    schedule: '3x / minggu',
    seats: 15,
    badge: '',
    description: 'Tingkatkan kemampuan ke level profesional dan akademik.',
    features: ['Academic writing', 'Public speaking', 'Discussion & debate', 'IELTS / TOEFL prep'],
  },
];

const stats = [
  { label: 'Siswa aktif', value: '40' },
  { label: 'Program kelas', value: '3' },
  { label: 'Pengajar bersertifikat', value: '2' },
  { label: 'Tahun pengalaman', value: '12' },
];

const features = [
  { icon: Target, title: 'Penempatan Kelas Akurat', text: 'Sistem rekomendasi berbasis SAW menempatkanmu di kelas yang paling sesuai dengan kemampuanmu.' },
  { icon: GraduationCap, title: 'Pengajar Bersertifikat', text: 'Diajar langsung oleh instruktur berpengalaman dan tersertifikasi TEFL / TESOL.' },
  { icon: Calendar, title: 'Jadwal Fleksibel', text: 'Pilihan kelas online dan offline dengan jadwal yang dapat disesuaikan.' },
  { icon: Award, title: 'Sertifikat Resmi', text: 'Dapatkan sertifikat resmi setelah menyelesaikan setiap program pembelajaran.' },
  { icon: Users, title: 'Kelas Kecil', text: 'Maksimal 15 siswa per kelas agar pembelajaran tetap fokus dan personal.' },
  { icon: HeartHandshake, title: 'Pendampingan Personal', text: 'Konsultan akademik mendampingi progres belajar dari awal hingga lulus.' },
];

const steps = [
  { no: '01', title: 'Bingung mulai dari mana?', text: 'Wajar! Banyak calon siswa tidak tahu harus masuk kelas Pemula, Menengah, atau Lanjut. Jangan tebak-tebakan — biarkan sistem yang menentukan.' },
  { no: '02', title: 'Ikuti Tes Singkat', text: 'Jawab serangkaian soal Grammar, Vocabulary, Reading, Listening, dan Speaking. Hanya butuh beberapa menit, tanpa perlu persiapan khusus.' },
  { no: '03', title: 'Dapatkan Rekomendasi Kelas', text: 'Sistem kami menghitung hasil tesmu secara otomatis dan merekomendasikan kelas yang paling sesuai dengan kemampuanmu saat ini.' },
];

const testimonials = [
  { name: 'Alya Putri', role: 'Siswa Intermediate B1', rating: 5, text: 'Sistem rekomendasi membantu saya masuk ke kelas yang pas. Progres speaking saya naik drastis dalam tiga bulan.' },
  { name: 'Budi Setiawan', role: 'Alumni Business English', rating: 5, text: 'Materinya praktis untuk dunia kerja. Saya jadi lebih percaya diri saat meeting dengan klien luar negeri.' },
  { name: 'Citra Lestari', role: 'Siswa Conversation Class', rating: 4, text: 'Kelas kecil dan diajar native speaker, jadi saya terbiasa ngomong Inggris tanpa ragu.' },
];

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Program', href: '#program' },
  { label: 'Cara Pemilihan', href: '#cara-pemilihan' },
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
];

import bannerImg from '../assets/Gemini_Generated_Image_rj1hxorj1hxorj1h-1.jpg';
import logoImg from '../assets/LOGO BARU LC 2_NrCv.jpg';

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="landing-page">
      {/* ===== Header / Navigasi ===== */}
      <header className="landing-header">
        <div className="landing-header-inner">
          <a href="#beranda" className="landing-brand" onClick={closeMobileMenu}>
            <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
          </a>

          <nav className="landing-nav" aria-label="Navigasi landing page">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>

          <div className="landing-header-actions">
            <Link to="/login" className="landing-login-link">Masuk</Link>
            <button
              type="button"
              className="landing-menu-toggle"
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((value) => !value)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="landing-mobile-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMobileMenu}>{link.label}</a>
            ))}
          </div>
        ) : null}
      </header>

      <main>
        {/* ===== Banner ===== */}
        <section className="landing-banner-static" aria-label="Banner promosi">
          <img
            src={bannerImg}
            alt="Kursus Bahasa Inggris — Bisa Cuap-Cuap Inggris Lancar & Percaya Diri"
            className="landing-banner-static-img"
          />
        </section>

        {/* ===== Hero ===== */}
        <section id="beranda" className="landing-hero landing-hero-promo">
          <div className="landing-hero-promo-inner">
            <span className="landing-pill"><Sparkles size={14} /> Kursus Bahasa Inggris Terpercaya</span>
            <h1>
              Raih Kemampuan Bahasa Inggris<br />
              Impianmu Bersama <span className="landing-accent">Life Course</span>
            </h1>
            <p className="landing-hero-promo-desc">
              Life Course hadir untuk membantu kamu berbicara, menulis, dan memahami
              Bahasa Inggris dengan percaya diri. Dengan metode pembelajaran interaktif,
              pengajar bersertifikat TEFL/TESOL, dan sistem penempatan kelas berbasis SAW,
              kami memastikan kamu belajar di level yang paling tepat — bukan terlalu mudah,
              bukan terlalu sulit.
            </p>
            <p className="landing-hero-promo-tagline">
              <strong>Mulai dari nol atau tingkatkan kemampuanmu — Life Course siap menemanimu.</strong>
            </p>
            <div className="landing-hero-actions">
              <Link to="/tes-penempatan" className="primary-button landing-cta-button large">
                🎯 Coba Tes Penempatan
              </Link>
              <a href="#program" className="secondary-button landing-cta-button large">Lihat Program</a>
            </div>
            <ul className="landing-hero-points">
              <li><CheckCircle2 size={18} /> Kelas Online &amp; Offline tersedia</li>
              <li><CheckCircle2 size={18} /> Pengajar bersertifikat TEFL/TESOL</li>
              <li><CheckCircle2 size={18} /> Sertifikat resmi setelah lulus</li>
              <li><CheckCircle2 size={18} /> Jadwal fleksibel sesuai kesibukanmu</li>
            </ul>
          </div>
        </section>

        {/* ===== Statistik ===== */}
        <section className="landing-stats" aria-label="Statistik Life Course">
          <div className="landing-container landing-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="landing-stat">
                <strong>{stat.value}</strong>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Program / Pemilihan Kelas ===== */}
        <section id="program" className="landing-section">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="eyebrow">Program Kelas</p>
              <h2>Pilih kelas Bahasa Inggris yang sesuai levelmu</h2>
              <p className="muted-text">
                Data berikut adalah contoh program kelas yang tersedia di Life Course.
                Sistem SPK akan membantu menentukan kelas mana yang paling cocok untukmu.
              </p>
            </div>

            <div className="landing-program-grid">
              {programs.map((program) => (
                <article key={program.id} className="landing-program-card">
                  <div className="landing-program-card-head">
                    <div>
                      <span className="badge info">{program.level}</span>
                      <h3>{program.name}</h3>
                    </div>
                    {program.badge ? <span className="landing-program-badge">{program.badge}</span> : null}
                  </div>

                  <p className="muted-text">{program.description}</p>

                  <ul className="landing-program-meta">
                    <li><Clock size={15} /> {program.duration}</li>
                    <li><Calendar size={15} /> {program.schedule}</li>
                    <li><BookOpen size={15} /> {program.format}</li>
                    <li><Users size={15} /> Maks. {program.seats} siswa</li>
                  </ul>

                  <ul className="landing-program-features">
                    {program.features.map((feature) => (
                      <li key={feature}><CheckCircle2 size={16} /> {feature}</li>
                    ))}
                  </ul>

                  <div className="landing-program-footer">
                    <div className="landing-program-price">
                      <small>Investasi / program</small>
                      <strong>{program.price}</strong>
                    </div>
                    <a
                      href={`https://wa.me/6285920059191?text=${encodeURIComponent('Halo, saya ingin mendaftar kursus Bahasa Inggris ' + program.name + ' di Life Course.')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="secondary-button landing-cta-button"
                    >Daftar</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Cara Pemilihan Kelas ===== */}
        <section id="cara-pemilihan" className="landing-section alt">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="eyebrow">Masih Bingung Pilih Kelas?</p>
              <h2>Tidak perlu khawatir — kami bantu tentukan kelasmu</h2>
              <p className="muted-text">
                Cukup ikuti tes singkat dan sistem Life Course akan merekomendasikan
                kelas yang paling tepat sesuai kemampuanmu. Gratis, cepat, dan akurat.
              </p>
            </div>

            <div className="landing-steps">
              {steps.map((step) => (
                <article key={step.no} className="landing-step">
                  <span className="landing-step-no">{step.no}</span>
                  <h3>{step.title}</h3>
                  <p className="muted-text">{step.text}</p>
                </article>
              ))}
            </div>

            <div className="landing-steps-cta">
              <Link to="/tes-penempatan" className="primary-button landing-cta-button large">🎯 Coba Tes Penempatan Kelas</Link>
            </div>
          </div>
        </section>

        {/* ===== Keunggulan ===== */}
        <section id="keunggulan" className="landing-section">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="eyebrow">Keunggulan</p>
              <h2>Kenapa belajar di Life Course?</h2>
              <p className="muted-text">
                Kami menggabungkan pendekatan personal dengan teknologi agar pembelajaran
                lebih terarah dan terukur.
              </p>
            </div>

            <div className="landing-features-grid">
              {features.map(({ icon: Icon, title, text }) => (
                <article key={title} className="landing-feature">
                  <span className="landing-feature-icon"><Icon size={22} /></span>
                  <h3>{title}</h3>
                  <p className="muted-text">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Testimoni ===== */}
        <section id="testimoni" className="landing-section alt">
          <div className="landing-container">
            <div className="landing-section-head">
              <p className="eyebrow">Testimoni</p>
              <h2>Apa kata siswa Life Course</h2>
              <p className="muted-text">Cerita nyata dari para pelajar yang menemukan kelas yang tepat.</p>
            </div>

            <div className="landing-testimonials">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="landing-testimonial">
                  <Quote size={26} className="landing-quote-icon" />
                  <div className="landing-testimonial-rating" aria-label={`${testimonial.rating} dari 5 bintang`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={16}
                        className={index < testimonial.rating ? 'star-filled' : 'star-empty'}
                      />
                    ))}
                  </div>
                  <p>{testimonial.text}</p>
                  <div className="landing-testimonial-author">
                    <strong>{testimonial.name}</strong>
                    <small>{testimonial.role}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA Akhir ===== */}
        <section className="landing-cta-section">
          <div className="landing-container landing-cta-box">
            <div>
              <p className="eyebrow">Yuk, Mulai Sekarang!</p>
              <h2>Tidak tahu harus mulai dari kelas mana?</h2>
              <p className="muted-text">
                Ikuti tes penempatan singkat kami dan temukan kelas yang paling
                sesuai dengan kemampuan Bahasa Inggrismu sekarang juga.
              </p>
            </div>
            <Link to="/tes-penempatan" className="primary-button landing-cta-button large">🎯 Coba Tes Sekarang</Link>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer id="kontak" className="landing-footer">
        <div className="landing-container landing-footer-grid">
          <div className="landing-footer-brand">
            <a href="#beranda" className="landing-brand">
              <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
            </a>
            <p className="muted-text">
              Kursus Bahasa Inggris dengan sistem rekomendasi penempatan kelas berbasis SAW.
              Membantu setiap siswa belajar di level yang tepat.
            </p>
          </div>

          <div className="landing-footer-col">
            <h4>Navigasi</h4>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="landing-footer-col">
            <h4>Program</h4>
            <ul>
              {programs.map((program) => (
                <li key={program.id}><a href="#program">{program.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="landing-footer-col">
            <h4>Kontak</h4>
            <ul className="landing-footer-contact">
              <li><MapPin size={16} /> Kp. Tamansari Rt. 02/15, Ds. Tamansari, Kec. Tamansari, Kabupaten Bogor, Jawa Barat 16610</li>
              <li><Phone size={16} /> 0859-2005-9191</li>
              <li><Mail size={16} /> lpklifecourse@gmail.com</li>
            </ul>
            <Link to="/login" className="secondary-button landing-cta-button">Masuk Sistem</Link>
          </div>
        </div>

        <div className="landing-footer-bottom">
          <div className="landing-container">
            <small>© 2026 Life Course — English Learning Center.</small>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
