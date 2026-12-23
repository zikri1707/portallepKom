import React from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { SECURITY_ITEMS } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

export const SecurityContinuity: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          LAB-04 • Keamanan &amp; Kelangsungan Layanan
        </span>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
          Keamanan &amp; Kontinuitas Layanan
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Evaluasi 7 aspek keamanan dan kelangsungan layanan Laboratorium Komputer F4112 berdasarkan survei 16 Oktober 2026.
        </p>
      </div>

      {/* Sorotan Temuan Kritis */}
      <div className="rounded-xl bg-[#FEE2E2]/60 border border-[#FCA5A5] p-5 space-y-2">
        <p className="text-sm font-bold text-[#991B1B] flex items-center gap-2">
          <ShieldAlert className="w-4.5 h-4.5" />
          <span>Temuan Kritis yang Memerlukan Perhatian Segera:</span>
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs text-[#7F1D1D] list-disc pl-5">
          <li>Windows Firewall dinonaktifkan demi koneksi Virtual Machine.</li>
          <li>Belum tersedia backup data praktikan.</li>
          <li>Belum tersedia UPS (Uninterruptible Power Supply).</li>
          <li>Belum tersedia komputer cadangan (0 unit).</li>
          <li>Master image masih dicadangkan secara manual.</li>
        </ul>
      </div>

      {/* 7 Aspek Keamanan & Kelangsungan */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
          <span>Perbandingan Kondisi Saat Ini &amp; Rekomendasi Perbaikan</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECURITY_ITEMS.map((item) => (
            <article
              key={item.id}
              className={`bg-white rounded-xl border p-5 shadow-sm space-y-3 ${
                item.highlight ? 'border-[#FCA5A5]' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0B1F3A]">
                  {item.id}. {item.area}
                </h3>
                <StatusBadge status={item.status} label={item.status} />
              </div>

              <div className="space-y-2 text-xs leading-relaxed">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <span className="font-semibold text-slate-700 block mb-0.5">
                    Kondisi Saat Ini:
                  </span>
                  <span
                    className={
                      item.status === 'Kritis' ? 'text-[#DC2626] font-medium' : 'text-slate-600'
                    }
                  >
                    {item.currentCondition}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE]">
                  <span className="font-semibold text-[#1E3A8A] block mb-0.5">
                    Rekomendasi Perbaikan:
                  </span>
                  <span className="text-[#1E40AF]">{item.recommendedImprovement}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
