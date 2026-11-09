import StatCard from '../components/StatCard';

// Data demo — data demonstrasi, bukan data produksi
const stats = [
  { title: 'Total Siswa', value: '40', hint: 'Siswa terdaftar aktif', tone: 'blue' },
  { title: 'Kelas Aktif', value: '3', hint: 'Pemula, Menengah, Lanjut', tone: 'navy' },
  { title: 'Sudah Tes', value: '28', hint: '70% siswa lengkap', tone: 'yellow' },
  { title: 'Rekomendasi', value: '12', hint: 'Perlu review petugas', tone: 'green' },
];

const activities = [
  { type: 'success', title: 'Nilai tes disimpan', meta: 'Rina Fadila · 09:20' },
  { type: 'info', title: 'Bobot kriteria diperbarui', meta: 'Grammar, Vocabulary · 08:45' },
  { type: 'warning', title: 'Review rekomendasi kelas', meta: '3 item menunggu review' },
];

const pipeline = [
  { label: 'Data siswa', value: 92, tone: 'blue' },
  { label: 'Kriteria & bobot', value: 100, tone: 'navy' },
  { label: 'Nilai tes', value: 70, tone: 'green' },
  { label: 'Rekomendasi', value: 30, tone: 'warning' },
];

const classes = [
  { name: 'Kelas Pemula', total: 14, capacity: 15, status: 'Hampir Penuh' },
  { name: 'Kelas Menengah', total: 15, capacity: 15, status: 'Penuh' },
  { name: 'Kelas Lanjut', total: 11, capacity: 15, status: 'Tersedia' },
];

function DashboardPage() {
  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Ringkasan</p>
          <h1>Dashboard</h1>
        </div>
        <span className="badge neutral">Data demo</span>
      </section>

      <section className="stat-grid">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="content-grid two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Aktivitas terbaru</h2>
            <span className="badge info">Demo</span>
          </div>
          <ul className="activity-list">
            {activities.map((activity) => (
              <li key={activity.title}>
                <span className={`dot ${activity.type}`} />
                <div>
                  <strong>{activity.title}</strong>
                  <small>{activity.meta}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Performa Bulanan</h2>
            <span className="badge neutral">Data demo</span>
          </div>
          <div className="chart-bars" aria-label="Grafik demo performa">
            <span style={{ height: '35%' }} />
            <span style={{ height: '55%' }} />
            <span style={{ height: '42%' }} />
            <span style={{ height: '68%' }} />
            <span style={{ height: '78%' }} />
            <span style={{ height: '92%' }} />
          </div>
          <div className="chart-labels">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>Mei</span>
            <span>Jun</span>
          </div>
        </div>
      </section>

      <section className="content-grid two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Progres proses</h2>
            <span className="badge neutral">Data demo</span>
          </div>
          <div className="progress-list">
            {pipeline.map((item) => (
              <div key={item.label} className="progress-item">
                <div className="progress-header">
                  <span>{item.label}</span>
                  <strong>{item.value}%</strong>
                </div>
                <div className="progress-track">
                  <span className={item.tone} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Kapasitas kelas</h2>
            <span className="badge neutral">Data demo</span>
          </div>
          <div className="class-list">
            {classes.map((klass) => (
              <div key={klass.name} className="class-row">
                <div>
                  <strong>{klass.name}</strong>
                  <small>{klass.total}/{klass.capacity} siswa</small>
                </div>
                <span className="badge neutral">{klass.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
