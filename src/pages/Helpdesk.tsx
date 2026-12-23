import React, { useState, useEffect } from 'react';
import { Send, AlertTriangle, CheckCircle2, Clock, Eye, RotateCcw, X } from 'lucide-react';
import {
  ESCALATION_LEVELS,
  INITIAL_DEMO_TICKETS,
} from '../data/labData';
import type { HelpdeskTicket } from '../data/labData';
import { useAuth } from '../context/AuthContext';

const STORAGE_KEY = 'f4112_helpdesk_tickets_id_v1';

export const Helpdesk: React.FC = () => {
  const { user, canManageStatus } = useAuth();
  const [tickets, setTickets] = useState<HelpdeskTicket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_DEMO_TICKETS;
    } catch {
      return INITIAL_DEMO_TICKETS;
    }
  });

  const [reporterName, setReporterName] = useState(user?.name || '');
  const [computerNumber, setComputerNumber] = useState('');
  const [category, setCategory] = useState<HelpdeskTicket['category']>('Perangkat Keras Komputer');
  const [priority, setPriority] = useState<HelpdeskTicket['priority']>('P2 – Tinggi');
  const [description, setDescription] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | HelpdeskTicket['status']>('Semua');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<HelpdeskTicket | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // abaikan error penyimpanan
    }
  }, [tickets]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reporterName.trim() || !computerNumber.trim() || !description.trim()) {
      setFeedback({
        type: 'error',
        text: 'Mohon lengkapi Nama Pelapor, Nomor Komputer, dan Deskripsi Gangguan.',
      });
      return;
    }

    const newTicket: HelpdeskTicket = {
      id: `TKT-2026-00${tickets.length + 1}`,
      reporterName: reporterName.trim(),
      computerNumber: computerNumber.trim(),
      category,
      priority,
      description: description.trim(),
      status: 'Menunggu',
      createdAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setTickets([newTicket, ...tickets]);
    setReporterName('');
    setComputerNumber('');
    setDescription('');
    setFeedback({
      type: 'success',
      text: `Tiket ${newTicket.id} berhasil dibuat dengan status Menunggu (Level 1: Asisten Laboratorium).`,
    });
  };

  const updateTicketStatus = (id: string, newStatus: HelpdeskTicket['status']) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status: newStatus });
    }
  };

  const confirmResetDemo = () => {
    setTickets(INITIAL_DEMO_TICKETS);
    setResetModalOpen(false);
    setFeedback({
      type: 'success',
      text: 'Data tiket demonstrasi berhasil dikembalikan ke data awal survei.',
    });
  };

  const filteredTickets = tickets.filter((t) =>
    statusFilter === 'Semua' ? true : t.status === statusFilter
  );

  const statusBadge = (st: HelpdeskTicket['status']) => {
    if (st === 'Menunggu') return 'bg-[#FEF3C7] text-[#B45309]';
    if (st === 'Diproses') return 'bg-[#DBEAFE] text-[#2563EB]';
    return 'bg-[#DCFCE7] text-[#16A34A]';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            LAB-05 • Dukungan Teknis &amp; Helpdesk
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Helpdesk &amp; Pelaporan Gangguan
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Simulasi sistem tiket gangguan (localStorage) sebagai usulan digitalisasi dari pelaporan lisan.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Mode Demonstrasi (LocalStorage)</span>
          </span>
          <button
            type="button"
            onClick={() => setResetModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Buat Tiket */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] pb-3 border-b border-slate-100">
            Buat Tiket Dukungan
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Pelapor <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  type="text"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Nama mahasiswa / dosen"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor Komputer <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  type="text"
                  value={computerNumber}
                  onChange={(e) => setComputerNumber(e.target.value)}
                  placeholder="Contoh: Unit 29 / Proyektor"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori Gangguan
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HelpdeskTicket['category'])}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                >
                  <option value="Perangkat Keras Komputer">Perangkat Keras Komputer</option>
                  <option value="Koneksi Jaringan">Koneksi Jaringan</option>
                  <option value="Masalah Perangkat Lunak">Masalah Perangkat Lunak</option>
                  <option value="Akun Pengguna">Akun Pengguna</option>
                  <option value="Masalah Lainnya">Masalah Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Prioritas Tiket
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as HelpdeskTicket['priority'])}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                >
                  <option value="P1 – Kritis">P1 – Kritis</option>
                  <option value="P2 – Tinggi">P2 – Tinggi</option>
                  <option value="P3 – Sedang">P3 – Sedang</option>
                  <option value="P4 – Rendah">P4 – Rendah</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi Gangguan <span className="text-[#DC2626]">*</span>
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Jelaskan kendala yang dialami..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            {feedback && (
              <div
                className={`p-3 rounded-lg text-xs font-medium flex items-center gap-2 ${
                  feedback.type === 'error'
                    ? 'bg-[#FEE2E2] text-[#DC2626]'
                    : 'bg-[#DCFCE7] text-[#16A34A]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Laporan</span>
              </button>
            </div>
          </form>
        </section>

        {/* Alur Eskalasi 4 Level */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Alur Eskalasi Penanganan
            </h2>
            <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              4 Tingkat Dukungan
            </span>
          </div>

          <ol className="relative border-l-2 border-[#DBEAFE] ml-3 space-y-6">
            {ESCALATION_LEVELS.map((lvl, idx) => (
              <li key={lvl.level} className="pl-6 relative">
                <span
                  className={`absolute -left-3 top-0.5 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                    idx === 3
                      ? 'bg-[#0B1F3A] text-white'
                      : 'bg-[#2563EB] text-white'
                  }`}
                >
                  {idx + 1}
                </span>
                <p className="text-xs font-semibold text-[#2563EB]">{lvl.level}</p>
                <h3 className="font-display text-sm font-bold text-[#0B1F3A]">{lvl.role}</h3>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {lvl.description}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Riwayat Tiket */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Riwayat Tiket</h2>
            <p className="text-xs text-slate-500">
              Ubah status tiket secara langsung atau klik detail untuk melihat informasi lengkap.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['Semua', 'Menunggu', 'Diproses', 'Selesai'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  statusFilter === st
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3">ID Tiket</th>
                <th className="px-5 py-3">Pelapor</th>
                <th className="px-5 py-3">Komputer</th>
                <th className="px-5 py-3">Kategori &amp; Deskripsi</th>
                <th className="px-5 py-3">Prioritas</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTickets.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
                    {t.id}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-[#0B1F3A]">{t.reporterName}</td>
                  <td className="px-5 py-3.5 text-slate-600">{t.computerNumber}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-semibold text-[#0B1F3A] block">{t.category}</span>
                    <span className="text-xs text-slate-500">{t.description}</span>
                  </td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-slate-700 whitespace-nowrap">
                    {t.priority}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    {canManageStatus ? (
                      <select
                        value={t.status}
                        onChange={(e) =>
                          updateTicketStatus(t.id, e.target.value as HelpdeskTicket['status'])
                        }
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${statusBadge(
                          t.status
                        )}`}
                      >
                        <option value="Menunggu">Menunggu</option>
                        <option value="Diproses">Diproses</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    ) : (
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${statusBadge(t.status)}`}>
                        {t.status}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setSelectedTicket(t)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Detail</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal Detail Tiket */}
      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {selectedTicket.id}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
                  Detail Laporan Gangguan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                aria-label="Tutup modal"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Pelapor</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.reporterName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Perangkat / PC</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.computerNumber}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Kategori</dt>
                <dd className="font-medium text-slate-700">{selectedTicket.category}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Prioritas</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedTicket.priority}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Waktu Dibuat</dt>
                <dd className="text-slate-600">{selectedTicket.createdAt}</dd>
              </div>
              <div className="pt-2 border-t border-slate-100">
                <dt className="text-xs font-semibold text-slate-500 mb-1">Deskripsi Masalah</dt>
                <dd className="p-3 rounded-lg bg-slate-50 text-slate-700 text-xs leading-relaxed">
                  {selectedTicket.description}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Status:</span>
                {canManageStatus ? (
                  <select
                    value={selectedTicket.status}
                    onChange={(e) =>
                      updateTicketStatus(
                        selectedTicket.id,
                        e.target.value as HelpdeskTicket['status']
                      )
                    }
                    className={`px-3 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer ${statusBadge(
                      selectedTicket.status
                    )}`}
                  >
                    <option value="Menunggu">Menunggu</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Selesai">Selesai</option>
                  </select>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge(selectedTicket.status)}`}>
                    {selectedTicket.status}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Reset Demo */}
      {resetModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
              Reset Data Demonstrasi?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tindakan ini akan mengembalikan seluruh daftar tiket Helpdesk di penyimpanan lokal browser (localStorage) ke 3 tiket awal survei.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setResetModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmResetDemo}
                className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold"
              >
                Ya, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
