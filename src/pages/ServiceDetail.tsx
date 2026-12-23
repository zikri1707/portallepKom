import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  GitBranch,
  Clock,
  Headphones,
  Activity,
  BarChart3,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { SERVICES } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

export const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const currentIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === serviceId)
  );
  const service = SERVICES[currentIndex] || SERVICES[0];
  const prevService = currentIndex > 0 ? SERVICES[currentIndex - 1] : null;
  const nextService = currentIndex < SERVICES.length - 1 ? SERVICES[currentIndex + 1] : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#0B1F3A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Layanan</span>
        </Link>

        {/* Pengalih Satu per Satu */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SERVICES.map((s) => (
            <Link
              key={s.id}
              to={`/services/${s.id}`}
              className={`px-2.5 py-1 rounded font-mono text-xs font-semibold transition-colors ${
                s.id === service.id
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {s.id}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Konten Utama Kiri */}
        <div className="lg:col-span-8 space-y-6">
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-semibold px-3 py-1 rounded bg-[#DBEAFE] text-[#1E3A8A]">
                  {service.id}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {service.category}
                </span>
              </div>
              <StatusBadge status={service.status} label={service.statusLabel} />
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              {service.name}
            </h1>
            <p className="text-sm font-medium text-[#2563EB]">{service.overview}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{service.fullDescription}</p>
          </section>

          {/* Item Konfigurasi */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#2563EB]" />
              <span>Item Konfigurasi (Configuration Items / CI)</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {service.configurationItems.map((ci, idx) => (
                <li key={idx}>{ci}</li>
              ))}
            </ul>
          </section>

          {/* Ketergantungan Layanan */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-[#06B6D4]" />
              <span>Ketergantungan Layanan (Dependencies)</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {service.dependencies.map((dep, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-medium text-slate-700"
                >
                  {dep}
                </span>
              ))}
            </div>
          </section>

          {/* Kondisi Saat Ini & Rekomendasi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-2">
              <h2 className="font-display text-base font-bold text-[#0B1F3A] flex items-center gap-2">
                <Activity className="w-4.5 h-4.5 text-[#F59E0B]" />
                <span>Kondisi Layanan Saat Ini</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{service.currentCondition}</p>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-2">
              <h2 className="font-display text-base font-bold text-[#0B1F3A] flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-[#2563EB]" />
                <span>Rekomendasi Perbaikan</span>
              </h2>
              <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                {service.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Tabel KPI */}
          <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-200 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#2563EB]" />
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                Indikator Kinerja Utama (KPI)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3">Indikator</th>
                    <th className="px-5 py-3">Nilai Awal (Survei)</th>
                    <th className="px-5 py-3">Target Usulan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {service.kpi.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-5 py-3 font-medium text-[#0B1F3A]">{item.metric}</td>
                      <td className="px-5 py-3 text-slate-600">{item.baseline}</td>
                      <td className="px-5 py-3 text-[#2563EB] font-medium">{item.target}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Navigasi Layanan Sebelumnya / Berikutnya */}
          <div className="flex items-center justify-between gap-4 pt-2">
            {prevService ? (
              <Link
                to={`/services/${prevService.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-xs font-semibold text-[#0B1F3A] shadow-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#2563EB]" />
                <span>Sebelumnya: {prevService.id}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextService && (
              <Link
                to={`/services/${nextService.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-[#2563EB] text-xs font-semibold text-[#0B1F3A] shadow-sm transition-colors"
              >
                <span>Berikutnya: {nextService.id}</span>
                <ArrowRight className="w-4 h-4 text-[#2563EB]" />
              </Link>
            )}
          </div>
        </div>

        {/* Panel Informasi Kanan */}
        <aside className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">Informasi Layanan</h2>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
              Draf 0.1
            </span>
          </div>

          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold text-slate-500">Pemilik Layanan</dt>
              <dd className="text-[#0B1F3A] font-medium mt-0.5">{service.owner}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Kategori Layanan</dt>
              <dd className="text-[#0B1F3A] font-medium mt-0.5">{service.category}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Pengguna Layanan</dt>
              <dd className="text-slate-700 mt-0.5">{service.users}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Jam Operasional</span>
              </dt>
              <dd className="text-slate-700 mt-0.5">{service.operatingHours}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                <Headphones className="w-3.5 h-3.5" />
                <span>Informasi Dukungan</span>
              </dt>
              <dd className="text-slate-700 mt-0.5">{service.supportInfo}</dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-slate-100">
            <Link
              to="/helpdesk"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Laporkan Gangguan {service.id}</span>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
};
