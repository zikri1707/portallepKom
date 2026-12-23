import React from 'react';
import { Link } from 'react-router-dom';
import {
  Monitor,
  CheckCircle2,
  XCircle,
  Gauge,
  ArrowRight,
  Clock,
  Layers,
  Server,
  Headphones,
  ShieldCheck,
  CalendarCheck,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { SERVICES, SURVEY_METADATA } from '../data/labData';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { StatusBadge } from '../components/StatusBadge';

const chartData = [
  { name: 'Tersedia (37 Unit)', value: SURVEY_METADATA.availableComputers, color: '#16A34A' },
  { name: 'Tidak Tersedia (9 Unit)', value: SURVEY_METADATA.unavailableComputers, color: '#DC2626' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1F3A] via-[#132E54] to-[#2563EB] text-white p-6 sm:p-10 shadow-lg">
        <div className="hero-grid-pattern absolute inset-0 pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-cyan-200">
            <CalendarCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>Data Survei – {SURVEY_METADATA.surveyDate}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight">
            Portal Manajemen Layanan F4112
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Satu Platform Terintegrasi untuk Layanan TI Laboratorium, Infrastruktur, dan Dukungan Teknis.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#06B6D4] hover:text-[#0B1F3A] text-white text-sm font-semibold transition-all duration-150 shadow-md"
            >
              <Layers className="w-4 h-4" />
              <span>Jelajahi Layanan</span>
            </Link>
            <Link
              to="/infrastructure"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-all duration-150"
            >
              <Server className="w-4 h-4" />
              <span>Lihat Infrastruktur</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Kartu KPI Utama */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Komputer
            </span>
            <div className="w-9 h-9 rounded-lg bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center">
              <Monitor className="w-5 h-5" />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#0B1F3A] mt-3">
            <AnimatedCounter target={SURVEY_METADATA.totalComputers} suffix=" Unit" />
          </p>
          <p className="text-xs text-slate-500 mt-1">Terpasang di Laboratorium F4112</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Komputer Tersedia
            </span>
            <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#16A34A] mt-3">
            <AnimatedCounter target={SURVEY_METADATA.availableComputers} suffix=" Unit" />
          </p>
          <p className="text-xs text-slate-500 mt-1">Menyala &amp; siap praktikum / ujian</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Komputer Tidak Tersedia
            </span>
            <div className="w-9 h-9 rounded-lg bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#DC2626] mt-3">
            <AnimatedCounter target={SURVEY_METADATA.unavailableComputers} suffix=" Unit" />
          </p>
          <p className="text-xs text-slate-500 mt-1">Kendala Power / Motherboard</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Tingkat Ketersediaan
            </span>
            <div className="w-9 h-9 rounded-lg bg-[#CFFAFE] text-[#0E7490] flex items-center justify-center">
              <Gauge className="w-5 h-5" />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#0B1F3A] mt-3">
            <AnimatedCounter target={SURVEY_METADATA.availabilityRate} decimals={1} suffix="%" />
          </p>
          <div className="w-full h-2 rounded-full bg-slate-100 mt-2.5 overflow-hidden">
            <div
              className="h-full bg-[#2563EB] rounded-full transition-all duration-700"
              style={{ width: `${SURVEY_METADATA.availabilityRate}%` }}
            />
          </div>
        </div>
      </section>

      {/* Grafik Donat + Ringkasan Layanan */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kartu Grafik Donat */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                Kondisi Komputer
              </h2>
              <StatusBadge status="Peringatan" label="9 PC Mati" />
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Distribusi 46 unit PC berdasarkan survei 16 Oktober 2026
            </p>
          </div>

          <div className="h-56 w-full my-2 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={84}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} Unit`, 'Jumlah']}
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-display text-2xl font-bold text-[#0B1F3A]">80,4%</span>
              <span className="text-[11px] font-medium text-slate-500">Tersedia</span>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
                Komputer Tersedia
              </span>
              <span className="font-semibold text-[#0B1F3A]">37 Unit</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
                Komputer Tidak Tersedia
              </span>
              <span className="font-semibold text-[#0B1F3A]">9 Unit</span>
            </div>
          </div>
        </div>

        {/* Ringkasan Layanan */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                Ringkasan Layanan (LAB-01 – LAB-06)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik layanan untuk melihat detail Configuration Items &amp; KPI
              </p>
            </div>
            <Link
              to="/services"
              className="text-xs font-semibold text-[#2563EB] hover:text-[#0B1F3A] inline-flex items-center gap-1"
            >
              <span>Semua Layanan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {SERVICES.map((svc) => (
              <Link
                key={svc.id}
                to={`/services/${svc.id}`}
                className="py-3 px-2 -mx-2 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#DBEAFE] text-[#1E3A8A] shrink-0">
                    {svc.id}
                  </span>
                  <span className="text-sm font-medium text-[#1E293B] truncate">
                    {svc.name}
                  </span>
                </div>
                <StatusBadge status={svc.status} label={svc.statusLabel} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Akses Cepat + Jam Operasional */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] mb-4">
            Menu Akses Cepat
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/infrastructure"
              className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:bg-slate-50 transition-all group"
            >
              <Server className="w-6 h-6 text-[#2563EB] mb-2" />
              <p className="font-display font-semibold text-sm text-[#0B1F3A] group-hover:text-[#2563EB]">
                Peta Infrastruktur
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Inventaris &amp; grid 46 PC
              </p>
            </Link>

            <Link
              to="/helpdesk"
              className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:bg-slate-50 transition-all group"
            >
              <Headphones className="w-6 h-6 text-[#06B6D4] mb-2" />
              <p className="font-display font-semibold text-sm text-[#0B1F3A] group-hover:text-[#2563EB]">
                Tiket Helpdesk
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Lapor gangguan &amp; eskalasi
              </p>
            </Link>

            <Link
              to="/sla"
              className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:bg-slate-50 transition-all group"
            >
              <Clock className="w-6 h-6 text-[#F59E0B] mb-2" />
              <p className="font-display font-semibold text-sm text-[#0B1F3A] group-hover:text-[#2563EB]">
                SLA Layanan
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Target respons P1–P4
              </p>
            </Link>

            <Link
              to="/security"
              className="p-4 rounded-xl border border-slate-200 hover:border-[#2563EB] hover:bg-slate-50 transition-all group"
            >
              <ShieldCheck className="w-6 h-6 text-[#16A34A] mb-2" />
              <p className="font-display font-semibold text-sm text-[#0B1F3A] group-hover:text-[#2563EB]">
                Keamanan &amp; Kontinuitas
              </p>
              <p className="text-xs text-slate-500 mt-1">
                7 aspek keamanan &amp; backup
              </p>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#0B1F3A] text-white rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#06B6D4] text-xs font-semibold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Jam Operasional Laboratorium</span>
            </div>
            <h3 className="font-display text-xl font-bold">
              Senin – Sabtu
            </h3>
            <p className="text-2xl font-display font-bold text-[#06B6D4]">
              07:30 – 21:00 WIB
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-white/15 flex items-center justify-between text-xs text-slate-300">
            <span>Sesi 0–4</span>
            <span>Maks. {SURVEY_METADATA.maxPractitionersPerSession} Praktikan / Sesi</span>
          </div>
        </div>
      </section>
    </div>
  );
};
