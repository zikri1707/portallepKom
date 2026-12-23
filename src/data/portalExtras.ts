import type { UserRole } from '../context/AuthContext';

export interface ServiceRequest {
  id: string;
  serviceId: string;
  serviceName: string;
  requesterName: string;
  requesterRole: UserRole;
  requesterIdentifier: string;
  sessionInfo: string;
  priority: 'P1 – Kritis' | 'P2 – Tinggi' | 'P3 – Sedang' | 'P4 – Rendah';
  notes: string;
  status: 'Diajukan' | 'Diverifikasi Asisten' | 'Sedang Diproses' | 'Selesai';
  createdAt: string;
  handlerNote?: string;
}

export const REQUEST_STORAGE_KEY = 'f4112_service_requests_v1';

export const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  {
    id: 'REQ-2026-001',
    serviceId: 'LAB-01',
    serviceName: 'Penyediaan Komputer Praktikum dan Ujian',
    requesterName: 'Dr. Hendra Wijaya',
    requesterRole: 'dosen',
    requesterIdentifier: 'NIDN-0315088201',
    sessionInfo: 'Senin, Sesi 2 (10:30 – 12:30 WIB)',
    priority: 'P1 – Kritis',
    notes: 'Persiapan 37 PC aktif untuk pelaksanaan ujian praktikum basis data kelas 3KA.',
    status: 'Sedang Diproses',
    createdAt: '16 Okt 2026, 08:15',
    handlerNote: 'Sedang dicek oleh Asisten Jaga & Teknisi (37 PC siap pakai).',
  },
  {
    id: 'REQ-2026-002',
    serviceId: 'LAB-03',
    serviceName: 'Manajemen Perangkat Lunak dan Akun Pengguna',
    requesterName: 'Raka Pratama',
    requesterRole: 'mahasiswa',
    requesterIdentifier: '51422109',
    sessionInfo: 'Rabu, Sesi 1 (08:30 – 10:30 WIB)',
    priority: 'P3 – Sedang',
    notes: 'Permintaan reset akses akun praktikan VMLepkom untuk praktikum pemrograman.',
    status: 'Diverifikasi Asisten',
    createdAt: '16 Okt 2026, 09:40',
    handlerNote: 'Diverifikasi oleh Asisten Lab Level 1, diteruskan ke Staf Lab.',
  },
  {
    id: 'REQ-2026-003',
    serviceId: 'LAB-06',
    serviceName: 'Fasilitas Ruang dan Penunjang Pengajaran',
    requesterName: 'Fariz Satrio',
    requesterRole: 'staf',
    requesterIdentifier: 'STF-F4112-01',
    sessionInfo: 'Jumat, Sesi 3 (13:30 – 15:30 WIB)',
    priority: 'P4 – Rendah',
    notes: 'Pengecekan kabel HDMI 10m dan proyektor LCD sebelum sesi sertifikasi LSP.',
    status: 'Selesai',
    createdAt: '15 Okt 2026, 15:00',
    handlerNote: 'Proyektor LCD dan kabel HDMI telah diuji dan berfungsi normal.',
  },
];

export const SUBMISSION_GUIDE_STEPS = [
  {
    step: '01',
    title: 'Masuk Sesuai Peran (Login)',
    description:
      'Pilih portal masuk sesuai peran Anda: Mahasiswa, Dosen, Staf Laboratorium, atau Asisten Laboratorium agar identitas dan hak akses tercatat akurat.',
  },
  {
    step: '02',
    title: 'Pilih Kategori & Layanan (LAB-01 – LAB-06)',
    description:
      'Klik tombol "+ Ajukan Layanan" dan tentukan layanan yang dibutuhkan (Penyediaan PC, Akses Jaringan, Software/Akun, Keamanan/Backup, Helpdesk, atau Fasilitas Ruang).',
  },
  {
    step: '03',
    title: 'Lengkapi Detail Kebutuhan & Jadwal Sesi',
    description:
      'Isi nomor sesi (Sesi 0–4), tingkat prioritas (P1–P4), serta catatan teknis secara jelas. Hindari pengajuan servis perangkat pribadi mahasiswa karena di luar cakupan lab.',
  },
  {
    step: '04',
    title: 'Simpan Kode Pelacakan & Pantau Status',
    description:
      'Setelah pengajuan dikirim, sistem memberikan kode unik (misalnya REQ-2026-004). Gunakan halaman "Lacak Pengajuan" untuk memantau progres penanganan secara real-time.',
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Umum & Pengajuan',
    question: 'Bagaimana cara mengajukan layanan atau persiapan praktikum di Lab F4112?',
    answer:
      'Klik tombol "+ Ajukan Layanan" di bagian atas portal, login sesuai peran Anda (Mahasiswa/Dosen/Staf/Asisten), pilih kode layanan (LAB-01 s.d. LAB-06), lalu kirim formulir. Anda akan memperoleh kode pelacakan (REQ-2026-XXX) yang dapat dipantau di menu Lacak Pengajuan.',
  },
  {
    category: 'Umum & Pengajuan',
    question: 'Kapan jam operasional Laboratorium Komputer F4112?',
    answer:
      'Laboratorium Komputer F4112 beroperasi hari Senin – Sabtu pukul 07:30 – 21:00 WIB (Sesi 0 hingga Sesi 4), mengikuti jadwal praktikum, perkuliahan, ujian, dan sertifikasi LSP.',
  },
  {
    category: 'Perangkat & Infrastruktur',
    question: 'Berapa jumlah komputer yang tersedia saat ini di Ruang F4112?',
    answer:
      'Berdasarkan survei 16 Oktober 2026, terdapat 46 unit PC terpasang dengan 37 unit menyala dan siap pakai (80,4%) serta 9 unit tidak aktif akibat kendala Power/Motherboard. Kapasitas maksimal adalah 40 praktikan per sesi.',
  },
  {
    category: 'Perangkat & Infrastruktur',
    question: 'Apakah laboratorium melayani perbaikan laptop pribadi mahasiswa?',
    answer:
      'Tidak. Layanan dukungan teknis (LAB-05) hanya mencakup perangkat keras, perangkat lunak, jaringan, dan fasilitas milik Laboratorium Komputer F4112. Servis laptop/perangkat pribadi mahasiswa berada di luar cakupan layanan.',
  },
  {
    category: 'Perangkat Lunak & Akun',
    question: 'Perangkat lunak apa saja yang tersedia pada PC praktikan?',
    answer:
      'Seluruh 37 PC aktif dilengkapi Windows 10 Pro / Windows 11 Pro, VS Code, XAMPP, Visual Studio 2012, Postman, PostgreSQL, SQL Server 2014, Cisco Packet Tracer, NetBeans, Delphi 32, WampServer 64, browser, serta Virtual Machine (VMLepkom).',
  },
  {
    category: 'Keamanan & Backup',
    question: 'Apakah data pekerjaan praktikan di komputer lab dicadangkan otomatis?',
    answer:
      'Belum. Berdasarkan hasil audit 16 Oktober 2026, belum tersedia sistem backup otomatis untuk data praktikan. Praktikan sangat disarankan menyimpan hasil kerja ke akun LePKom atau penyimpanan cloud/eksternal pribadi setiap selesai sesi.',
  },
  {
    category: 'SLA & Eskalasi',
    question: 'Apakah target waktu SLA (5 menit s.d. 5 hari kerja) sudah berlaku resmi?',
    answer:
      'Belum. Seluruh angka SLA pada halaman SLA & Informasi masih berstatus usulan dalam dokumen Draf 0.1 dan menunggu konfirmasi serta persetujuan resmi dari Penanggung Jawab Laboratorium.',
  },
];
