import { useState } from 'react';
import { calculateSaw } from '../lib/saw';

// Aturan pemetaan skor SAW (0–1) ke kelas
// Threshold ini mengikuti aturan penempatan yang disepakati
function mapScoreToClass(score) {
  if (score >= 0.70) return 'Kelas Lanjut';
  if (score >= 0.45) return 'Kelas Menengah';
  return 'Kelas Pemula';
}

const STATUS_OPTIONS = ['Usulan', 'Review', 'Disetujui', 'Ditolak'];

const BADGE_TONE = {
  Usulan: 'neutral',
  Review: 'info',
  Disetujui: 'success',
  Ditolak: 'warning',
};

const createAlternatives = (students, scores) =>
  students.map((student) => ({
    id: student.id,
    student: student.name,
    ...(scores[student.id] ?? {}),
  }));

function RecommendationsPage({ students, criteria, scores }) {
  const sawResult = calculateSaw(createAlternatives(students, scores), criteria);

  // Status per siswa — bisa diubah oleh petugas
  const [statuses, setStatuses] = useState(() => {
    const initial = {};
    (sawResult.ranked ?? []).forEach((row) => {
      initial[row.id] = 'Usulan';
    });
    return initial;
  });

  const [search, setSearch] = useState('');

  const rows = (sawResult.ranked ?? [])
    .map((row) => ({
      ...row,
      kelas: mapScoreToClass(row.score),
      status: statuses[row.id] ?? 'Usulan',
    }))
    .filter((row) =>
      `${row.student} ${row.kelas}`.toLowerCase().includes(search.trim().toLowerCase())
    );

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Rekomendasi</p>
          <h1>Hasil Rekomendasi Kelas</h1>
        </div>
        <span className="badge neutral">Data demo</span>
      </section>

      {/* Info pemetaan */}
      <section className="panel">
        <div className="panel-head">
          <h2>Aturan penempatan kelas</h2>
        </div>
        <div className="class-list">
          <div className="class-row">
            <div><strong>Kelas Pemula</strong><small>Rp 50.000/bulan · maks. 15 siswa</small></div>
            <span className="badge neutral">Skor SAW &lt; 0.45</span>
          </div>
          <div className="class-row">
            <div><strong>Kelas Menengah</strong><small>Rp 60.000/bulan · maks. 15 siswa</small></div>
            <span className="badge info">0.45 ≤ Skor SAW &lt; 0.70</span>
          </div>
          <div className="class-row">
            <div><strong>Kelas Lanjut</strong><small>Rp 60.000/bulan · maks. 15 siswa</small></div>
            <span className="badge success">Skor SAW ≥ 0.70</span>
          </div>
        </div>
      </section>

      {/* Tabel rekomendasi */}
      <section className="panel">
        <div className="panel-head">
          <h2>Peringkat & rekomendasi</h2>
          <span className={`badge ${sawResult.valid ? 'success' : 'warning'}`}>
            {sawResult.valid ? `${rows.length} siswa` : 'Data belum siap'}
          </span>
        </div>

        {!sawResult.valid && (
          <p className="error-text" role="alert">{sawResult.message}</p>
        )}

        {sawResult.valid && (
          <>
            <div className="toolbar-row">
              <input
                type="search"
                placeholder="Cari nama siswa atau kelas..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Cari rekomendasi"
              />
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Peringkat</th>
                    <th>Nama Siswa</th>
                    <th>Skor SAW</th>
                    <th>Rekomendasi Kelas</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="empty-state">Tidak ada data yang cocok.</td>
                    </tr>
                  ) : rows.map((row) => (
                    <tr key={row.id}>
                      <td><strong>#{row.rank}</strong></td>
                      <td>{row.student}</td>
                      <td>{row.score.toFixed(4)}</td>
                      <td>
                        <span className={`badge ${
                          row.kelas === 'Kelas Lanjut' ? 'success' :
                          row.kelas === 'Kelas Menengah' ? 'info' : 'neutral'
                        }`}>
                          {row.kelas}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${BADGE_TONE[row.status]}`}>
                          {row.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="status-select"
                          value={row.status}
                          aria-label={`Ubah status ${row.student}`}
                          onChange={(e) =>
                            setStatuses((prev) => ({ ...prev, [row.id]: e.target.value }))
                          }
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="muted-text" style={{ marginTop: '12px', fontSize: '0.82rem' }}>
              Rekomendasi ini dihasilkan oleh perhitungan SAW. Keputusan akhir tetap pada petugas berwenang.
            </p>
          </>
        )}
      </section>
    </div>
  );
}

export default RecommendationsPage;
