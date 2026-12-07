import { useMemo } from 'react';
import { calculateSaw } from '../lib/saw';

// ── Pemetaan skor SAW ke kelas (sama dengan RecommendationsPage) ──
function mapScoreToClass(score) {
  if (score >= 0.70) return 'Kelas Lanjut';
  if (score >= 0.45) return 'Kelas Menengah';
  return 'Kelas Pemula';
}

const CLASS_COLORS = {
  'Kelas Pemula':   { bar: '#60a5fa', bg: '#eff6ff', text: '#1d4ed8' },
  'Kelas Menengah': { bar: '#34d399', bg: '#ecfdf5', text: '#065f46' },
  'Kelas Lanjut':   { bar: '#a78bfa', bg: '#f5f3ff', text: '#5b21b6' },
};

const CRITERIA_COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316',
];

const createAlternatives = (students, scores) =>
  students.map((s) => ({ id: s.id, student: s.name, ...(scores[s.id] ?? {}) }));

// ── Komponen Grafik Bar Horizontal ──
function HorizontalBar({ label, value, max, color, suffix = '' }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="analisis-hbar-row">
      <span className="analisis-hbar-label">{label}</span>
      <div className="analisis-hbar-track">
        <div
          className="analisis-hbar-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className="analisis-hbar-val">{suffix}{typeof value === 'number' ? (Number.isInteger(value) ? value : value.toFixed(4)) : value}</span>
    </div>
  );
}

// ── Komponen Grafik Bar Vertikal ──
function VerticalBarChart({ data, maxVal, colorFn, label }) {
  return (
    <div className="analisis-vbar-chart">
      {data.map((item, i) => {
        const pct = maxVal > 0 ? (item.value / maxVal) * 100 : 0;
        return (
          <div key={i} className="analisis-vbar-col">
            <span className="analisis-vbar-top-val">{typeof item.value === 'number' ? (item.value < 1 ? item.value.toFixed(3) : item.value) : item.value}</span>
            <div className="analisis-vbar-track">
              <div
                className="analisis-vbar-fill"
                style={{ height: `${pct}%`, background: colorFn(i) }}
                title={`${item.name}: ${item.value}`}
              />
            </div>
            <span className="analisis-vbar-name">{item.name}</span>
          </div>
        );
      })}
    </div>
  );
}

// ── Komponen Donut Chart (CSS) ──
function DonutChart({ segments }) {
  // segments: [{ label, count, color }]
  const total = segments.reduce((s, x) => s + x.count, 0);
  if (total === 0) return <p className="muted-text">Tidak ada data.</p>;

  // Buat conic-gradient
  let cumulative = 0;
  const gradientParts = segments.map((seg) => {
    const pct = (seg.count / total) * 100;
    const part = `${seg.color} ${cumulative}% ${cumulative + pct}%`;
    cumulative += pct;
    return part;
  });
  const gradient = `conic-gradient(${gradientParts.join(', ')})`;

  return (
    <div className="analisis-donut-wrap">
      <div className="analisis-donut" style={{ background: gradient }} />
      <ul className="analisis-donut-legend">
        {segments.map((seg) => (
          <li key={seg.label}>
            <span className="analisis-legend-dot" style={{ background: seg.color }} />
            <span>{seg.label}</span>
            <strong>{seg.count} siswa ({total > 0 ? Math.round((seg.count / total) * 100) : 0}%)</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Komponen Radar Chart (SVG) ──
function RadarChart({ student, criteria, details }) {
  const n = criteria.length;
  if (n < 3) return null;

  const cx = 120, cy = 120, r = 90;
  const angleStep = (2 * Math.PI) / n;

  const getPoint = (index, radius) => {
    const angle = index * angleStep - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  };

  const levels = [0.25, 0.5, 0.75, 1.0];
  const scorePoints = details.map((d, i) => getPoint(i, d.normalized * r));
  const polygonPoints = scorePoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="analisis-radar-wrap">
      <p className="analisis-radar-name">{student}</p>
      <svg viewBox="0 0 240 240" className="analisis-radar-svg">
        {/* Grid circles */}
        {levels.map((lv) => {
          const pts = criteria.map((_, i) => getPoint(i, lv * r));
          return (
            <polygon
              key={lv}
              points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="1"
            />
          );
        })}
        {/* Axis lines */}
        {criteria.map((_, i) => {
          const outer = getPoint(i, r);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#e2e8f0" strokeWidth="1" />;
        })}
        {/* Score polygon */}
        <polygon points={polygonPoints} fill="#3b82f633" stroke="#3b82f6" strokeWidth="2" />
        {/* Dots */}
        {scorePoints.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3b82f6" />
        ))}
        {/* Labels */}
        {criteria.map((c, i) => {
          const lp = getPoint(i, r + 18);
          return (
            <text key={i} x={lp.x} y={lp.y} textAnchor="middle" fontSize="9" fill="#475569">
              {c.name.length > 8 ? c.name.slice(0, 8) + '…' : c.name}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ── HALAMAN UTAMA ──
function AnalisisPage({ students, criteria, scores }) {
  const sawResult = useMemo(
    () => calculateSaw(createAlternatives(students, scores), criteria),
    [students, criteria, scores]
  );

  // Distribusi kelas
  const distribution = useMemo(() => {
    if (!sawResult.valid) return {};
    return sawResult.ranked.reduce((acc, row) => {
      const kelas = mapScoreToClass(row.score);
      acc[kelas] = (acc[kelas] || 0) + 1;
      return acc;
    }, {});
  }, [sawResult]);

  const donutSegments = ['Kelas Pemula', 'Kelas Menengah', 'Kelas Lanjut'].map((k) => ({
    label: k,
    count: distribution[k] || 0,
    color: CLASS_COLORS[k].bar,
  }));

  // Rata-rata skor mentah per kriteria
  const avgByCriteria = useMemo(() => {
    if (!sawResult.valid) return [];
    return criteria.map((c) => {
      const vals = students
        .map((s) => scores[s.id]?.[c.id])
        .filter((v) => v !== undefined && v !== null);
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
      return { name: c.name, value: Math.round(avg) };
    });
  }, [sawResult, criteria, students, scores]);

  // Skor SAW per siswa
  const sawScores = useMemo(() => {
    if (!sawResult.valid) return [];
    return sawResult.ranked.map((r) => ({ name: r.student, value: r.score }));
  }, [sawResult]);

  // Bobot kriteria
  const weightData = criteria.map((c) => ({ name: c.name, value: c.weight }));

  // Statistik ringkasan
  const stats = useMemo(() => {
    if (!sawResult.valid) return null;
    const sc = sawResult.ranked.map((r) => r.score);
    return {
      max: Math.max(...sc).toFixed(4),
      min: Math.min(...sc).toFixed(4),
      avg: (sc.reduce((a, b) => a + b, 0) / sc.length).toFixed(4),
      total: sc.length,
    };
  }, [sawResult]);

  if (!sawResult.valid) {
    return (
      <div className="page-stack">
        <section className="page-header">
          <div><p className="eyebrow">Analisis</p><h1>Analisis Data SPK</h1></div>
        </section>
        <div className="panel">
          <p className="error-text" role="alert">{sawResult.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Analisis</p>
          <h1>Analisis Data SPK</h1>
        </div>
        <span className="badge neutral">Data demo</span>
      </section>

      {/* ── Stat cards ringkasan ── */}
      <section className="stat-grid">
        <div className="stat-card blue">
          <p className="stat-title">Total Dihitung</p>
          <p className="stat-value">{stats.total}</p>
          <p className="stat-hint">siswa terproses SAW</p>
        </div>
        <div className="stat-card navy">
          <p className="stat-title">Skor Tertinggi</p>
          <p className="stat-value">{stats.max}</p>
          <p className="stat-hint">{sawResult.ranked[0]?.student}</p>
        </div>
        <div className="stat-card yellow">
          <p className="stat-title">Skor Rata-rata</p>
          <p className="stat-value">{stats.avg}</p>
          <p className="stat-hint">nilai preferensi SAW</p>
        </div>
        <div className="stat-card green">
          <p className="stat-title">Skor Terendah</p>
          <p className="stat-value">{stats.min}</p>
          <p className="stat-hint">{sawResult.ranked[sawResult.ranked.length - 1]?.student}</p>
        </div>
      </section>

      {/* ── Baris 1: Distribusi kelas + Skor SAW per siswa ── */}
      <section className="content-grid two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Distribusi Kelas</h2>
            <span className="badge info">Donut chart</span>
          </div>
          <DonutChart segments={donutSegments} />
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Skor SAW per Siswa</h2>
            <span className="badge info">Bar chart</span>
          </div>
          <VerticalBarChart
            data={sawScores}
            maxVal={1}
            colorFn={(i) => {
              const kelas = mapScoreToClass(sawScores[i]?.value ?? 0);
              return CLASS_COLORS[kelas]?.bar ?? '#3b82f6';
            }}
          />
        </div>
      </section>

      {/* ── Baris 2: Rata-rata nilai per kriteria + Bobot kriteria ── */}
      <section className="content-grid two-col">
        <div className="panel">
          <div className="panel-head">
            <h2>Rata-rata Nilai per Kriteria</h2>
            <span className="badge info">Horizontal bar</span>
          </div>
          <div className="analisis-hbar-list">
            {avgByCriteria.map((item, i) => (
              <HorizontalBar
                key={item.name}
                label={item.name}
                value={item.value}
                max={100}
                color={CRITERIA_COLORS[i % CRITERIA_COLORS.length]}
              />
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-head">
            <h2>Bobot Kriteria SAW</h2>
            <span className="badge info">Horizontal bar</span>
          </div>
          <div className="analisis-hbar-list">
            {weightData.map((item, i) => (
              <HorizontalBar
                key={item.name}
                label={item.name}
                value={item.value}
                max={Math.max(...weightData.map((w) => w.value))}
                color={CRITERIA_COLORS[i % CRITERIA_COLORS.length]}
                suffix=""
              />
            ))}
          </div>
          <p className="muted-text" style={{ fontSize: '0.8rem', marginTop: '12px' }}>
            Total bobot: {criteria.reduce((s, c) => s + c.weight, 0).toFixed(2)}
          </p>
        </div>
      </section>

      {/* ── Baris 3: Radar chart per siswa ── */}
      <section className="panel">
        <div className="panel-head">
          <h2>Profil Normalisasi per Siswa</h2>
          <span className="badge info">Radar chart</span>
        </div>
        <p className="muted-text" style={{ marginBottom: '16px' }}>
          Setiap radar menggambarkan nilai normalisasi SAW (0–1) per kriteria untuk masing-masing siswa.
        </p>
        <div className="analisis-radar-grid">
          {sawResult.matrix.map((row) => (
            <RadarChart
              key={row.id}
              student={row.student}
              criteria={criteria}
              details={row.details}
            />
          ))}
        </div>
      </section>

      {/* ── Baris 4: Peringkat lengkap ── */}
      <section className="panel">
        <div className="panel-head">
          <h2>Peringkat Lengkap</h2>
          <span className="badge success">{sawResult.ranked.length} siswa</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Nama Siswa</th>
                <th>Skor SAW</th>
                <th>Rekomendasi</th>
                {criteria.map((c) => <th key={c.id}>{c.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {sawResult.ranked.map((row) => {
                const kelas = mapScoreToClass(row.score);
                return (
                  <tr key={row.id}>
                    <td><strong>#{row.rank}</strong></td>
                    <td>{row.student}</td>
                    <td><strong>{row.score.toFixed(4)}</strong></td>
                    <td>
                      <span
                        className="badge"
                        style={{
                          background: CLASS_COLORS[kelas].bg,
                          color: CLASS_COLORS[kelas].text,
                        }}
                      >
                        {kelas}
                      </span>
                    </td>
                    {row.details.map((d) => (
                      <td key={d.criterion}>{d.raw}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AnalisisPage;
