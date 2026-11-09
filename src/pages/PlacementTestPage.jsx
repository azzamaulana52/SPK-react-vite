import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, ChevronRight, ClipboardList } from 'lucide-react';
import logoImg from '../assets/LOGO BARU LC 2_NrCv.jpg';

// ─────────────────────────────────────────────
// DATA SOAL (data dummy demonstrasi)
// ─────────────────────────────────────────────

// 2 Kuesioner (non-soal akademik)
const questionnaires = [
  {
    id: 'q1',
    type: 'questionnaire',
    criteria: 'riwayat_belajar',
    question: 'Berapa lama terakhir kali kamu belajar atau menggunakan Bahasa Inggris secara aktif?',
    options: [
      { label: 'Kurang dari 6 bulan yang lalu', value: 4 },
      { label: '6 bulan – 1 tahun yang lalu', value: 3 },
      { label: '1 – 3 tahun yang lalu', value: 2 },
      { label: 'Lebih dari 3 tahun yang lalu / belum pernah', value: 1 },
    ],
  },
  {
    id: 'q2',
    type: 'questionnaire',
    criteria: 'alasan_belajar',
    question: 'Apa alasan utama kamu ingin belajar Bahasa Inggris di Life Course?',
    options: [
      { label: 'Untuk kebutuhan pekerjaan / karier profesional', value: 4 },
      { label: 'Untuk melanjutkan pendidikan (kuliah / beasiswa)', value: 4 },
      { label: 'Untuk kehidupan sehari-hari dan percakapan umum', value: 3 },
      { label: 'Sekadar coba-coba / belum ada tujuan spesifik', value: 1 },
    ],
  },
];

// 25 soal akademik tersebar merata
const academicQuestions = [
  // ── GRAMMAR (5 soal) ──
  {
    id: 'g1',
    criteria: 'grammar',
    question: 'She _____ to school every day.',
    options: ['go', 'goes', 'going', 'gone'],
    answer: 1,
  },
  {
    id: 'g2',
    criteria: 'grammar',
    question: 'They _____ watching TV when I arrived.',
    options: ['is', 'are', 'were', 'was'],
    answer: 2,
  },
  {
    id: 'g3',
    criteria: 'grammar',
    question: 'Which sentence is correct?',
    options: [
      'He don\'t like coffee.',
      'He doesn\'t likes coffee.',
      'He doesn\'t like coffee.',
      'He not like coffee.',
    ],
    answer: 2,
  },
  {
    id: 'g4',
    criteria: 'grammar',
    question: 'I have _____ here since 2020.',
    options: ['live', 'lived', 'living', 'lives'],
    answer: 1,
  },
  {
    id: 'g5',
    criteria: 'grammar',
    question: 'If it rains, we _____ stay indoors.',
    options: ['will', 'would', 'shall', 'can'],
    answer: 0,
  },

  // ── VOCABULARY (5 soal) ──
  {
    id: 'v1',
    criteria: 'vocabulary',
    question: 'What is the meaning of the word "ambitious"?',
    options: ['Lazy and careless', 'Having a strong desire to succeed', 'Friendly and kind', 'Confused and lost'],
    answer: 1,
  },
  {
    id: 'v2',
    criteria: 'vocabulary',
    question: 'Choose the correct synonym for "happy".',
    options: ['Sad', 'Angry', 'Joyful', 'Tired'],
    answer: 2,
  },
  {
    id: 'v3',
    criteria: 'vocabulary',
    question: 'What does "purchase" mean?',
    options: ['To sell something', 'To borrow something', 'To buy something', 'To give something'],
    answer: 2,
  },
  {
    id: 'v4',
    criteria: 'vocabulary',
    question: 'The opposite of "ancient" is ___.',
    options: ['Old', 'Modern', 'Historic', 'Traditional'],
    answer: 1,
  },
  {
    id: 'v5',
    criteria: 'vocabulary',
    question: 'Which word best completes the sentence: "The doctor gave me a _____ for my medicine."',
    options: ['recipe', 'receipt', 'prescription', 'description'],
    answer: 2,
  },

  // ── READING (5 soal) ──
  {
    id: 'r1',
    criteria: 'reading',
    question: 'Read this sentence: "Despite the heavy rain, the students continued their outdoor activities."\n\nWhat does "despite" mean?',
    options: ['Because of', 'Although there was', 'After', 'Before'],
    answer: 1,
  },
  {
    id: 'r2',
    criteria: 'reading',
    question: 'Read: "The library closes at 9 PM on weekdays and at 6 PM on weekends."\n\nWhat time does the library close on Saturday?',
    options: ['9 PM', '8 PM', '7 PM', '6 PM'],
    answer: 3,
  },
  {
    id: 'r3',
    criteria: 'reading',
    question: 'Read: "Solar energy is becoming increasingly popular because it is clean, renewable, and cost-effective in the long run."\n\nWhich of the following is NOT mentioned as an advantage of solar energy?',
    options: ['It is clean', 'It is renewable', 'It is fast to install', 'It is cost-effective'],
    answer: 2,
  },
  {
    id: 'r4',
    criteria: 'reading',
    question: 'Read: "The CEO announced that the company would expand to three new countries next year, citing strong market demand."\n\nWhy will the company expand?',
    options: [
      'Because the CEO wants to travel',
      'Due to strong market demand',
      'Because the current country is too small',
      'To reduce costs',
    ],
    answer: 1,
  },
  {
    id: 'r5',
    criteria: 'reading',
    question: 'Read: "Not only did she finish the project early, but she also helped her colleagues."\n\nWhat do we know about her?',
    options: [
      'She finished late',
      'She only focused on her own work',
      'She finished early and helped others',
      'She refused to help',
    ],
    answer: 2,
  },

  // ── LISTENING (5 soal — situasi/dialog tertulis) ──
  {
    id: 'l1',
    criteria: 'listening',
    question: 'A: "Excuse me, could you tell me where the nearest bank is?"\nB: "Sure! Go straight, then turn left at the traffic light."\n\nWhere is the bank?',
    options: [
      'Turn right at the traffic light',
      'Straight ahead, then turn left at the traffic light',
      'Behind the post office',
      'Next to the supermarket',
    ],
    answer: 1,
  },
  {
    id: 'l2',
    criteria: 'listening',
    question: 'A: "Are you coming to the meeting tomorrow?"\nB: "I\'m not sure yet. I might have a doctor\'s appointment."\n\nWhat does B mean?',
    options: [
      'B will definitely come',
      'B will not come',
      'B is uncertain about coming',
      'B has already cancelled',
    ],
    answer: 2,
  },
  {
    id: 'l3',
    criteria: 'listening',
    question: 'A: "The flight departs at 7 AM. Don\'t forget to be at the airport two hours before."\n\nWhat time should you arrive at the airport?',
    options: ['5 AM', '6 AM', '7 AM', '9 AM'],
    answer: 0,
  },
  {
    id: 'l4',
    criteria: 'listening',
    question: 'A: "I\'d like to order a large coffee, please."\nB: "Sorry, we\'ve run out of large cups. Would a medium be okay?"\nA: "That\'s fine, thank you."\n\nWhat will A get?',
    options: ['A large coffee', 'A small coffee', 'A medium coffee', 'No coffee'],
    answer: 2,
  },
  {
    id: 'l5',
    criteria: 'listening',
    question: 'A: "How was the presentation?"\nB: "It went really well! The audience asked a lot of questions."\n\nHow does B feel about the presentation?',
    options: ['Disappointed', 'Nervous', 'Positive and satisfied', 'Confused'],
    answer: 2,
  },

  // ── WRITING STRUCTURE (5 soal) ──
  {
    id: 'w1',
    criteria: 'writing_structure',
    question: 'Which sentence is written correctly?',
    options: [
      'Yesterday, I going to the market.',
      'Yesterday, I went to the market.',
      'Yesterday, I go to the market.',
      'Yesterday, I goed to the market.',
    ],
    answer: 1,
  },
  {
    id: 'w2',
    criteria: 'writing_structure',
    question: 'Choose the best way to connect these two sentences:\n"The weather was bad." + "We still had a great picnic."',
    options: [
      'The weather was bad so we still had a great picnic.',
      'Although the weather was bad, we still had a great picnic.',
      'The weather was bad because we had a great picnic.',
      'The weather was bad, we had a great picnic.',
    ],
    answer: 1,
  },
  {
    id: 'w3',
    criteria: 'writing_structure',
    question: 'Which sentence uses punctuation correctly?',
    options: [
      'She likes reading, writing and painting',
      'She likes reading writing, and painting.',
      'She likes reading, writing, and painting.',
      'She likes: reading writing and painting.',
    ],
    answer: 2,
  },
  {
    id: 'w4',
    criteria: 'writing_structure',
    question: 'Which opening sentence is best for a formal email?',
    options: [
      'Hey, just wanted to ask about the job.',
      'Dear Mr. Santoso, I am writing to inquire about the vacancy.',
      'Yo! I saw your job post and I\'m interested.',
      'Hi there, can I work for you?',
    ],
    answer: 1,
  },
  {
    id: 'w5',
    criteria: 'writing_structure',
    question: 'Arrange these words into a correct sentence:\n"always / she / early / arrives / work / to"',
    options: [
      'She always arrives early to work.',
      'Always she arrives to work early.',
      'She arrives always to work early.',
      'Early she always arrives to work.',
    ],
    answer: 0,
  },
];

// Gabungkan semua soal: kuesioner dulu, lalu akademik
const allQuestions = [...questionnaires, ...academicQuestions];
const TOTAL = allQuestions.length; // 27

// ─────────────────────────────────────────────
// HELPER: hitung skor per kriteria
// ─────────────────────────────────────────────
function calculateResult(answers) {
  const criteriaMax = {
    grammar: 5,
    vocabulary: 5,
    reading: 5,
    listening: 5,
    writing_structure: 5,
    riwayat_belajar: 4,
    alasan_belajar: 4,
  };

  const scores = {
    grammar: 0,
    vocabulary: 0,
    reading: 0,
    listening: 0,
    writing_structure: 0,
    riwayat_belajar: 0,
    alasan_belajar: 0,
  };

  allQuestions.forEach((q) => {
    const chosen = answers[q.id];
    if (chosen === undefined || chosen === null) return;

    if (q.type === 'questionnaire') {
      scores[q.criteria] = q.options[chosen].value;
    } else {
      if (chosen === q.answer) scores[q.criteria] += 1;
    }
  });

  // Normalisasi ke 0–100
  const normalized = {};
  Object.keys(scores).forEach((k) => {
    normalized[k] = Math.round((scores[k] / criteriaMax[k]) * 100);
  });

  // Rata-rata akademik (5 kriteria)
  const academic = ['grammar', 'vocabulary', 'reading', 'listening', 'writing_structure'];
  const avgAcademic = Math.round(
    academic.reduce((sum, k) => sum + normalized[k], 0) / academic.length
  );

  // Tentukan rekomendasi kelas
  let kelas;
  if (avgAcademic >= 70) kelas = 'Kelas Lanjut';
  else if (avgAcademic >= 40) kelas = 'Kelas Menengah';
  else kelas = 'Kelas Pemula';

  return { normalized, avgAcademic, kelas };
}

// ─────────────────────────────────────────────
// KOMPONEN UTAMA
// ─────────────────────────────────────────────
function PlacementTestPage() {
  const [phase, setPhase] = useState('intro'); // 'intro' | 'profile' | 'test' | 'result'
  const [profile, setProfile] = useState({ nama: '', noHp: '' });
  const [profileError, setProfileError] = useState('');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const q = allQuestions[current];
  const isAnswered = answers[q?.id] !== undefined;
  const progress = Math.round((current / TOTAL) * 100);

  function handleSelect(optionIndex) {
    setAnswers((prev) => ({ ...prev, [q.id]: optionIndex }));
  }

  function handleNext() {
    if (current < TOTAL - 1) {
      setCurrent((c) => c + 1);
    } else {
      const res = calculateResult(answers);
      setResult(res);
      setPhase('result');
    }
  }

  function handlePrev() {
    if (current > 0) setCurrent((c) => c - 1);
  }

  function handleProfileSubmit(e) {
    e.preventDefault();
    if (!profile.nama.trim()) {
      setProfileError('Nama wajib diisi.');
      return;
    }
    setProfileError('');
    setPhase('test');
  }

  function handleRestart() {
    setPhase('intro');
    setCurrent(0);
    setAnswers({});
    setResult(null);
    setProfile({ nama: '', noHp: '' });
    setProfileError('');
  }

  const criteriaLabels = {
    grammar: 'Grammar',
    vocabulary: 'Vocabulary',
    reading: 'Reading',
    listening: 'Listening',
    writing_structure: 'Writing Structure',
    riwayat_belajar: 'Learning History',
    alasan_belajar: 'Learning Motivation',
  };

  // ── INTRO ──
  if (phase === 'intro') {
    return (
      <div className="test-page">
        <header className="test-header">
          <Link to="/" className="landing-brand">
            <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
          </Link>
        </header>

        <main className="test-intro">
          <div className="test-intro-card">
            <span className="test-intro-icon"><ClipboardList size={40} /></span>
            <h1>Tes Penempatan Kelas</h1>
            <p className="test-intro-sub">
              Tes ini membantu kami menemukan kelas Bahasa Inggris yang paling sesuai dengan kemampuanmu.
            </p>
            <ul className="test-intro-info">
              <li><CheckCircle2 size={16} /> <strong>27 pertanyaan</strong> — 25 soal + 2 kuesioner</li>
              <li><CheckCircle2 size={16} /> Mencakup Grammar, Vocabulary, Reading, Listening, dan Writing Structure</li>
              <li><CheckCircle2 size={16} /> Tidak ada batas waktu — kerjakan dengan santai</li>
              <li><CheckCircle2 size={16} /> Hasil langsung keluar setelah selesai</li>
            </ul>
            <button
              type="button"
              className="primary-button test-start-btn"
              onClick={() => setPhase('profile')}
            >
              Mulai Tes Sekarang
            </button>
            <Link to="/" className="test-back-link">← Kembali ke Beranda</Link>
          </div>
        </main>
      </div>
    );
  }

  // ── PROFILE ──
  if (phase === 'profile') {
    return (
      <div className="test-page">
        <header className="test-header">
          <Link to="/" className="landing-brand">
            <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
          </Link>
        </header>

        <main className="test-intro">
          <div className="test-intro-card">
            <h1>Data Diri</h1>
            <p className="test-intro-sub">
              Isi data diri kamu sebelum memulai tes. Nama digunakan untuk menampilkan hasil tesmu.
            </p>

            <form className="test-profile-form" onSubmit={handleProfileSubmit} noValidate>
              <div className="test-form-group">
                <label htmlFor="nama">
                  Nama Lengkap <span className="test-required">*</span>
                </label>
                <input
                  id="nama"
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={profile.nama}
                  onChange={(e) => setProfile((p) => ({ ...p, nama: e.target.value }))}
                  className={profileError ? 'input-error' : ''}
                  autoComplete="name"
                />
                {profileError && <p className="test-field-error">{profileError}</p>}
              </div>

              <div className="test-form-group">
                <label htmlFor="noHp">
                  Nomor HP <span className="test-optional">(opsional)</span>
                </label>
                <input
                  id="noHp"
                  type="tel"
                  placeholder="Contoh: 0812-3456-7890"
                  value={profile.noHp}
                  onChange={(e) => setProfile((p) => ({ ...p, noHp: e.target.value }))}
                  autoComplete="tel"
                />
              </div>

              <button type="submit" className="primary-button test-start-btn">
                Lanjut ke Tes
              </button>
              <button
                type="button"
                className="test-back-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                onClick={() => setPhase('intro')}
              >
                ← Kembali
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  // ── RESULT ──
  if (phase === 'result') {
    return (
      <div className="test-page">
        <header className="test-header">
          <Link to="/" className="landing-brand">
            <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
          </Link>
        </header>

        <main className="test-result">
          <div className="test-result-card">
            <span className="test-result-icon"><CheckCircle2 size={44} /></span>
            <h1>Hasil Tes Penempatan</h1>
            {profile.nama && (
              <p className="test-result-name">Halo, <strong>{profile.nama}</strong>! Berikut hasil tesmu.</p>
            )}

            <div className="test-result-recommendation">
              <small>Rekomendasi Kelas untuk Kamu</small>
              <strong className="test-result-class">{result.kelas}</strong>
              <p className="test-result-note">
                {result.kelas === 'Kelas Pemula' &&
                  'Kamu akan membangun fondasi Bahasa Inggris yang kuat mulai dari dasar. Tenang, semua orang pernah mulai dari sini!'}
                {result.kelas === 'Kelas Menengah' &&
                  'Kamu sudah punya dasar yang cukup. Saatnya tingkatkan kemampuan komunikasi dan tata bahasamu lebih jauh.'}
                {result.kelas === 'Kelas Lanjut' &&
                  'Kemampuanmu sudah bagus! Di kelas ini kamu akan dipersiapkan untuk Bahasa Inggris profesional dan akademik.'}
              </p>
            </div>

            <div className="test-result-scores">
              <h3>Skor per Kriteria</h3>
              <ul>
                {Object.entries(result.normalized).map(([key, val]) => (
                  <li key={key}>
                    <span className="score-label">{criteriaLabels[key]}</span>
                    <div className="score-bar-wrap">
                      <div className="score-bar-fill" style={{ width: `${val}%` }} />
                    </div>
                    <span className="score-val">{val}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="test-result-actions">
              <a
                href={`https://wa.me/6285920059191?text=${encodeURIComponent('Halo, saya ingin mendaftar kursus Bahasa Inggris di Life Course. Rekomendasi kelas saya: ' + result.kelas)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-button"
              >Daftar Sekarang</a>
              <button type="button" className="secondary-button" onClick={handleRestart}>Ulangi Tes</button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── TEST ──
  const isQuestionnaire = q.type === 'questionnaire';
  const sectionLabel = criteriaLabels[q.criteria] ?? 'Questionnaire';

  return (
    <div className="test-page">
      <header className="test-header">
        <Link to="/" className="landing-brand">
          <img src={logoImg} alt="Life Course Logo" className="landing-brand-logo" />
        </Link>
        <div className="test-progress-wrap">
          <div className="test-progress-bar">
            <div className="test-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span className="test-progress-label">{current + 1} / {TOTAL}</span>
        </div>
      </header>

      <main className="test-main">
        <div className="test-card">
          <div className="test-card-meta">
            <span className="test-badge">{sectionLabel}</span>
            <span className="test-qnum">Soal {current + 1} dari {TOTAL}</span>
          </div>

          <p className="test-question">{q.question}</p>

          <ul className="test-options">
            {q.options.map((opt, i) => {
              const label = typeof opt === 'string' ? opt : opt.label;
              const selected = answers[q.id] === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    className={`test-option-btn ${selected ? 'selected' : ''}`}
                    onClick={() => handleSelect(i)}
                  >
                    <span className="test-option-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="test-nav">
            <button
              type="button"
              className="secondary-button test-nav-btn"
              onClick={handlePrev}
              disabled={current === 0}
            >
              <ChevronLeft size={18} /> Sebelumnya
            </button>
            <button
              type="button"
              className="primary-button test-nav-btn"
              onClick={handleNext}
              disabled={!isAnswered}
            >
              {current === TOTAL - 1 ? 'Lihat Hasil' : 'Berikutnya'} <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PlacementTestPage;
