// Data demonstrasi — bukan data produksi
export const initialDemoStudents = [
  { id: 'S-001', name: 'Alya Putri', status: 'Aktif', contact: '0812-1111-0001' },
  { id: 'S-002', name: 'Budi Setiawan', status: 'Baru', contact: '0812-1111-0002' },
  { id: 'S-003', name: 'Citra Lestari', status: 'Aktif', contact: '0812-1111-0003' },
  { id: 'S-004', name: 'Dimas Ardi', status: 'Review', contact: '0812-1111-0004' },
];

export const initialDemoCriteria = [
  { id: 'C-01', name: 'Grammar', type: 'Benefit', weight: 0.20 },
  { id: 'C-02', name: 'Vocabulary', type: 'Benefit', weight: 0.15 },
  { id: 'C-03', name: 'Reading', type: 'Benefit', weight: 0.15 },
  { id: 'C-04', name: 'Listening', type: 'Benefit', weight: 0.15 },
  { id: 'C-05', name: 'Writing Structure', type: 'Benefit', weight: 0.15 },
  { id: 'C-06', name: 'Learning History', type: 'Benefit', weight: 0.10 },
  { id: 'C-07', name: 'Learning Motivation', type: 'Benefit', weight: 0.10 },
];

export const initialDemoScores = {
  'S-001': { 'C-01': 88, 'C-02': 90, 'C-03': 85, 'C-04': 78, 'C-05': 86, 'C-06': 75, 'C-07': 100 },
  'S-002': { 'C-01': 72, 'C-02': 74, 'C-03': 80, 'C-04': 70, 'C-05': 73, 'C-06': 50, 'C-07': 75 },
  'S-003': { 'C-01': 83, 'C-02': 88, 'C-03': 82, 'C-04': 81, 'C-05': 84, 'C-06': 75, 'C-07': 100 },
};
