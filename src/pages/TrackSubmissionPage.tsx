import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, CheckCircle2, Clock, PlusCircle, ShieldCheck } from 'lucide-react';
import {
  INITIAL_SERVICE_REQUESTS,
  REQUEST_STORAGE_KEY,
} from '../data/portalExtras';
import type { ServiceRequest } from '../data/portalExtras';
import { useAuth } from '../context/AuthContext';

const STATUS_STEPS: ServiceRequest['status'][] = [
  'Diajukan',
  'Diverifikasi Asisten',
  'Sedang Diproses',
  'Selesai',
];

export const TrackSubmissionPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { canManageStatus, user } = useAuth();
  const [searchCode, setSearchCode] = useState(searchParams.get('kode') || '');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ServiceRequest['status']>('Semua');

  const [requests, setRequests] = useState<ServiceRequest[]>(() => {
    try {
      const saved = localStorage.getItem(REQUEST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_SERVICE_REQUESTS;
    } catch {
      return INITIAL_SERVICE_REQUESTS;
    }
  });

  useEffect(() => {
    const k = searchParams.get('kode');
    if (k) setSearchCode(k);
  }, [searchParams]);

  useEffect(() => {
    try {
      localStorage.setItem(REQUEST_STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // abaikan error
    }
  }, [requests]);

  const updateRequestStatus = (id: string, nextStatus: ServiceRequest['status']) => {
    setRequests((prev) =>
      prev.map((req) =>
        req.id === id
          ? {
              ...req,
              status: nextStatus,
              handlerNote: `Diperbarui oleh ${user?.name || 'Petugas'} (${user?.role || 'staf'}) menjadi ${nextStatus}.`,
            }
          : req
      )
    );
  };

  const filteredRequests = useMemo(() => {
    const q = searchCode.toLowerCase().trim();
    return requests.filter((req) => {
      const matchStatus = statusFilter === 'Semua' || req.status === statusFilter;
      const matchQuery =
        !q ||
        req.id.toLowerCase().includes(q) ||
        req.requesterName.toLowerCase().includes(q) ||
        req.serviceId.toLowerCase().includes(q) ||
        req.requesterIdentifier.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [requests, searchCode, statusFilter]);

  const badgeStyle = (st: ServiceRequest['status']) => {
    if (st === 'Diajukan') return 'bg-[#FEF3C7] text-[#B45309]';
    if (st === 'Diverifikasi Asisten') return 'bg-[#CFFAFE] text-[#0E7490]';
    if (st === 'Sedang Diproses') return 'bg-[#DBEAFE] text-[#2563EB]';
    return 'bg-[#DCFCE7] text-[#16A34A]';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Pelacakan Permohonan Layanan F4112
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Lacak Pengajuan
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Masukkan kode pengajuan (mis. <code className="font-mono">REQ-2026-001</code>), nama pemohon, atau NPM/NIDN.
          </p>
        </div>

        <Link
          to="/ajukan"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm self-start"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Ajukan Layanan Baru</span>
        </Link>
      </div>

      {/* Info Hak Kelola */}
      {canManageStatus ? (
        <div className="rounded-xl bg-[#DCFCE7] border border-[#86EFAC] p-3.5 text-xs text-[#14532D] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0" />
          <span>
            Anda masuk sebagai <strong>{user?.name} ({user?.role.toUpperCase()})</strong> — Anda dapat memperbarui status pengajuan secara langsung.
          </span>
        </div>
      ) : (
        <div className="rounded-xl bg-slate-100 border border-slate-200 p-3.5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
          <span>
            Pembaruan status pengajuan hanya tersedia bagi akun <strong>Staf</strong> atau <strong>Asisten</strong>.
          </span>
          <Link to="/login" className="font-semibold text-[#2563EB] hover:underline">
            Masuk sebagai Staf / Asisten →
          </Link>
        </div>
      )}

      {/* Search & Status Filter */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
            placeholder="Cari REQ-2026-001, nama, atau NPM..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(['Semua', ...STATUS_STEPS] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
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

      {/* Daftar Pengajuan + Timeline */}
      <div className="space-y-4">
        {filteredRequests.map((req) => {
          const currentStepIdx = STATUS_STEPS.indexOf(req.status);
          return (
            <article
              key={req.id}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#DBEAFE] text-[#1E3A8A]">
                      {req.id}
                    </span>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#0B1F3A]">
                      {req.serviceId}
                    </span>
                    <span className="text-xs font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {req.requesterRole}
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                    {req.serviceName}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pemohon: <strong className="text-[#0B1F3A]">{req.requesterName}</strong> ({req.requesterIdentifier}) • {req.sessionInfo} • {req.createdAt}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {canManageStatus ? (
                    <select
                      value={req.status}
                      onChange={(e) =>
                        updateRequestStatus(req.id, e.target.value as ServiceRequest['status'])
                      }
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer ${badgeStyle(
                        req.status
                      )}`}
                    >
                      {STATUS_STEPS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${badgeStyle(req.status)}`}>
                      {req.status}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                {req.notes}
              </p>

              {/* Progress Steps */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {STATUS_STEPS.map((step, idx) => {
                  const completed = idx <= currentStepIdx;
                  return (
                    <div
                      key={step}
                      className={`p-2.5 rounded-lg border text-xs flex items-center gap-2 ${
                        completed
                          ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E3A8A] font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      {completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                      ) : (
                        <Clock className="w-4 h-4 shrink-0" />
                      )}
                      <span className="truncate">{step}</span>
                    </div>
                  );
                })}
              </div>

              {req.handlerNote && (
                <p className="text-xs text-slate-500">
                  <strong>Catatan Petugas:</strong> {req.handlerNote}
                </p>
              )}
            </article>
          );
        })}

        {filteredRequests.length === 0 && (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-sm text-slate-500">
            Tidak ditemukan pengajuan dengan kata kunci tersebut.
          </div>
        )}
      </div>
    </div>
  );
};
