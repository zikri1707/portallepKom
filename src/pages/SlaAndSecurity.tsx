import React from 'react';
import { Info, ShieldAlert, ShieldCheck, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SLA_TIERS, SECURITY_ITEMS } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

const slaChartData = [
  { name: 'P1 Kritis', minutes: 5, color: '#DC2626' },
  { name: 'P2 Tinggi', minutes: 10, color: '#F59E0B' },
  { name: 'P3 Sedang', minutes: 30, color: '#2563EB' },
  { name: 'P4 Rendah (1 Hari)', minutes: 480, color: '#64748B' },
];

export const SlaAndSecurity: React.FC = () => {
  return (
    <div className="space-y-10">
      <div>
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          Perjanjian Tingkat Layanan &amp; Kelangsungan Keamanan
        </span>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
          SLA &amp; Keamanan
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Usulan target waktu respons dan penyelesaian layanan serta kondisi keamanan &amp; kontinuitas Laboratorium F4112.
        </p>
      </div>

      {/* Banner Penafian SLA */}
      <div className="rounded-xl bg-[#FEF3C7] border border-[#FDE68A] p-4 flex items-start gap-3 text-[#78350F]">
        <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#B45309]" />
        <div className="text-xs sm:text-sm">
          <p className="font-semibold">Penting: Status SLA Masih Berupa Usulan (Draf 0.1)</p>
          <p className="mt-0.5">
            Seluruh target SLA di bawah ini adalah usulan dalam dokumen Katalog Desain Layanan dan{' '}
            <strong>belum merupakan SLA resmi yang disepakati</strong>.
          </p>
        </div>
      </div>

      {/* Tabel Perbandingan SLA */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#2563EB]" />
          <span>Matriks Perjanjian Tingkat Layanan (SLA)</span>
        </h2>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Prioritas</th>
                  <th className="px-5 py-3">Waktu Respons (Usulan)</th>
                  <th className="px-5 py-3">Waktu Penyelesaian (Usulan)</th>
                  <th className="px-5 py-3">Penjelasan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SLA_TIERS.map((tier) => (
                  <tr key={tier.priority} className="hover:bg-slate-50">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${tier.badgeClass}`}
                      >
                        {tier.priority}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#0B1F3A] whitespace-nowrap">
                      {tier.responseTime}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-700 whitespace-nowrap">
                      {tier.resolutionTime}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{tier.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Visualisasi Waktu Respons */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-display text-lg font-bold text-[#0B1F3A]">
          Visualisasi Waktu Respons (Menit)
        </h3>
        <p className="text-xs text-slate-500 mt-0.5 mb-4">
          Perbandingan target waktu respons awal (P4 = 1 hari kerja / 480 menit operasional).
        </p>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={slaChartData} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => [`${v} Menit`, 'Waktu Respons']} />
              <Bar dataKey="minutes" radius={[6, 6, 0, 0]} barSize={44}>
                {slaChartData.map((entry, idx) => (
                  <Cell key={`sla-bar-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Bagian Keamanan & Kontinuitas */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#2563EB]" />
              <span>Penilaian Keamanan &amp; Kelangsungan Layanan (7 Area)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan Kondisi Saat Ini dan Rekomendasi Perbaikan berdasarkan survei 16 Oktober 2026.
            </p>
          </div>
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

        {/* 7 Kartu Perbandingan Keamanan */}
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
                  <span className={item.status === 'Kritis' ? 'text-[#DC2626] font-medium' : 'text-slate-600'}>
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
