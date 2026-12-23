import React from 'react';
import { Link } from 'react-router-dom';
import { Info, Clock, ShieldCheck, Server, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SLA_TIERS, SURVEY_METADATA } from '../data/labData';

const slaChartData = [
  { name: 'P1 Kritis', minutes: 5, color: '#DC2626' },
  { name: 'P2 Tinggi', minutes: 10, color: '#F59E0B' },
  { name: 'P3 Sedang', minutes: 30, color: '#2563EB' },
  { name: 'P4 Rendah (1 Hari)', minutes: 480, color: '#64748B' },
];

export const SlaPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          Perjanjian Tingkat Layanan &amp; Informasi Lab
        </span>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
          SLA &amp; Informasi
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Usulan target waktu respons dan penyelesaian gangguan serta informasi operasional Laboratorium Komputer F4112.
        </p>
      </div>

      {/* Banner Penafian SLA */}
      <div className="rounded-xl bg-[#FEF3C7] border border-[#FDE68A] p-4 flex items-start gap-3 text-[#78350F]">
        <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#B45309]" />
        <div className="text-xs sm:text-sm">
          <p className="font-semibold">Penting: Status SLA Masih Berupa Usulan (Draf 0.1)</p>
          <p className="mt-0.5">
            Seluruh target SLA berikut adalah usulan dalam dokumen Katalog Desain Layanan dan{' '}
            <strong>belum merupakan SLA resmi yang disepakati</strong>.
          </p>
        </div>
      </div>

      {/* Kartu Ringkasan 4 Prioritas SLA */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SLA_TIERS.map((tier) => (
          <div
            key={tier.priority}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3"
          >
            <span
              className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${tier.badgeClass}`}
            >
              {tier.priority}
            </span>
            <div>
              <p className="text-xs text-slate-500">Waktu Respons</p>
              <p className="font-display text-xl font-bold text-[#0B1F3A]">{tier.responseTime}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Waktu Penyelesaian</p>
              <p className="text-sm font-semibold text-[#2563EB]">{tier.resolutionTime}</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              {tier.description}
            </p>
          </div>
        ))}
      </section>

      {/* Tabel Perbandingan SLA */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#0B1F3A] flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#2563EB]" />
          <span>Tabel Perbandingan Target SLA</span>
        </h2>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Prioritas</th>
                  <th className="px-5 py-3">Waktu Respons (Usulan)</th>
                  <th className="px-5 py-3">Waktu Penyelesaian (Usulan)</th>
                  <th className="px-5 py-3">Penjelasan Prioritas Layanan</th>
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
        <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
          Visualisasi Waktu Respons (Menit)
        </h2>
        <p className="text-xs text-slate-500 mt-0.5 mb-4">
          Perbandingan target waktu respons awal (P4 = 1 hari kerja / 480 menit operasional).
        </p>
        <div className="h-56 w-full">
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

      {/* Informasi Operasional & Tautan Terkait */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-[#2563EB] font-display font-bold text-sm">
            <Clock className="w-4 h-4" />
            <span>Jam Operasional Lab</span>
          </div>
          <p className="text-xs text-slate-600">{SURVEY_METADATA.operatingHours}</p>
          <p className="text-xs text-slate-500">Survei: {SURVEY_METADATA.surveyDate}</p>
        </div>

        <Link
          to="/security"
          className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-[#2563EB] transition-colors space-y-1.5"
        >
          <div className="flex items-center gap-2 text-[#16A34A] font-display font-bold text-sm">
            <ShieldCheck className="w-4 h-4" />
            <span>Keamanan &amp; Kontinuitas</span>
          </div>
          <p className="text-xs text-slate-600">
            Lihat evaluasi 7 aspek keamanan, firewall VM, dan status backup data.
          </p>
        </Link>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-[#0B1F3A] font-display font-bold text-sm">
            <Building2 className="w-4 h-4 text-[#2563EB]" />
            <span>Informasi Lab &amp; Aset</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link
              to="/about"
              className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              <span>Tentang Lab</span>
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              to="/infrastructure"
              className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center gap-1"
            >
              <Server className="w-3.5 h-3.5" />
              <span>Infrastruktur</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
