import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, CheckCircle2, AlertTriangle, ArrowRight, User } from 'lucide-react';
import { SERVICES } from '../data/labData';
import {
  INITIAL_SERVICE_REQUESTS,
  REQUEST_STORAGE_KEY,
} from '../data/portalExtras';
import type { ServiceRequest } from '../data/portalExtras';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

export const RequestServicePage: React.FC = () => {
  const { user } = useAuth();

  const [serviceId, setServiceId] = useState('LAB-01');
  const [requesterName, setRequesterName] = useState(user?.name || '');
  const [requesterRole, setRequesterRole] = useState<UserRole>(user?.role || 'mahasiswa');
  const [requesterIdentifier, setRequesterIdentifier] = useState(user?.identifier || '');
  const [sessionInfo, setSessionInfo] = useState('Senin, Sesi 1 (08:30 – 10:30 WIB)');
  const [priority, setPriority] = useState<ServiceRequest['priority']>('P2 – Tinggi');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<ServiceRequest | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requesterName.trim() || !requesterIdentifier.trim() || !notes.trim()) {
      setError('Mohon lengkapi Nama Pemohon, NPM/NIDN/ID, dan Keterangan Kebutuhan Layanan.');
      return;
    }

    const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];

    let existing: ServiceRequest[] = INITIAL_SERVICE_REQUESTS;
    try {
      const saved = localStorage.getItem(REQUEST_STORAGE_KEY);
      if (saved) existing = JSON.parse(saved);
    } catch {
      existing = INITIAL_SERVICE_REQUESTS;
    }

    const newReq: ServiceRequest = {
      id: `REQ-2026-00${existing.length + 1}`,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      requesterName: requesterName.trim(),
      requesterRole,
      requesterIdentifier: requesterIdentifier.trim(),
      sessionInfo: sessionInfo.trim(),
      priority,
      notes: notes.trim(),
      status: 'Diajukan',
      createdAt: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      handlerNote: 'Menunggu verifikasi Asisten Laboratorium (Level 1).',
    };

    try {
      localStorage.setItem(REQUEST_STORAGE_KEY, JSON.stringify([newReq, ...existing]));
    } catch {
      // abaikan error penyimpanan
    }

    setSubmittedRequest(newReq);
    setError('');
    setNotes('');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Formulir Permintaan Layanan Laboratorium F4112
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            + Ajukan Layanan
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Ajukan layanan praktikum, ujian, akses jaringan, instalasi perangkat lunak, atau fasilitas ruang F4112.
          </p>
        </div>

        {!user && (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B1F3A] self-start"
          >
            <User className="w-4 h-4 text-[#2563EB]" />
            <span>Masuk sebagai Mahasiswa/Dosen/Staf/Asisten</span>
          </Link>
        )}
      </div>

      {submittedRequest && (
        <div className="rounded-xl bg-[#DCFCE7] border border-[#86EFAC] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#14532D]">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
            <div>
              <p className="font-display font-bold text-base">
                Pengajuan Berhasil Dikirim — Kode: {submittedRequest.id}
              </p>
              <p className="text-xs mt-1">
                Layanan <strong>{submittedRequest.serviceId}</strong> telah tercatat atas nama{' '}
                <strong>{submittedRequest.requesterName}</strong> ({submittedRequest.requesterRole}).
              </p>
            </div>
          </div>
          <Link
            to={`/lacak?kode=${encodeURIComponent(submittedRequest.id)}`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] text-white text-xs font-semibold hover:bg-green-700 shrink-0"
          >
            <span>Lacak Sekarang</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pilih Layanan <span className="text-[#DC2626]">*</span>
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.id} – {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Peran Pemohon
              </label>
              <select
                value={requesterRole}
                onChange={(e) => setRequesterRole(e.target.value as UserRole)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              >
                <option value="mahasiswa">Mahasiswa</option>
                <option value="dosen">Dosen</option>
                <option value="staf">Staf Laboratorium</option>
                <option value="asisten">Asisten Laboratorium</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap Pemohon <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                placeholder="Nama lengkap"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                NPM / NIDN / ID Petugas <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={requesterIdentifier}
                onChange={(e) => setRequesterIdentifier(e.target.value)}
                placeholder="Contoh: 51422109 / NIDN-..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Jadwal / Sesi Praktikum (Sesi 0–4)
              </label>
              <input
                type="text"
                value={sessionInfo}
                onChange={(e) => setSessionInfo(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tingkat Prioritas (Usulan SLA)
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as ServiceRequest['priority'])}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              >
                <option value="P1 – Kritis">P1 – Kritis (Ujian / Massal)</option>
                <option value="P2 – Tinggi">P2 – Tinggi (Praktikum Terjadwal)</option>
                <option value="P3 – Sedang">P3 – Sedang (Aplikasi / Jaringan)</option>
                <option value="P4 – Rendah">P4 – Rendah (Instalasi / Umum)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Keterangan Kebutuhan Layanan <span className="text-[#DC2626]">*</span>
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Jelaskan detail kebutuhan jumlah PC, software praktikum, akses akun, atau jadwal ujian..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-[#FEE2E2] text-[#DC2626] text-xs font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3">
            <Link
              to="/panduan"
              className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              Lihat Panduan
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Kirim Pengajuan Layanan</span>
            </button>
          </div>
        </form>

        <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-base font-bold text-[#0B1F3A]">
            Ringkasan Layanan Terpilih
          </h2>
          {(() => {
            const svc = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
            return (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="font-mono font-semibold text-[#2563EB]">{svc.id}</span>
                  <p className="font-display font-bold text-sm text-[#0B1F3A] mt-0.5">{svc.name}</p>
                  <p className="text-slate-600 mt-1">{svc.shortDescription}</p>
                </div>
                <div>
                  <span className="font-semibold text-slate-700 block">Jam Operasional:</span>
                  <span className="text-slate-600">{svc.operatingHours}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-700 block">Dukungan:</span>
                  <span className="text-slate-600">{svc.supportInfo}</span>
                </div>
              </div>
            );
          })()}
        </aside>
      </div>
    </div>
  );
};
