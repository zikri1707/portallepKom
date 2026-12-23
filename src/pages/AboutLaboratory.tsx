import React from 'react';
import { Building2, Clock, FileText, Calendar, CheckCircle2, Layers } from 'lucide-react';
import { SURVEY_METADATA, SERVICES } from '../data/labData';

export const AboutLaboratory: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          Profil Institusi &amp; Dokumen Katalog
        </span>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
          {SURVEY_METADATA.labName}
        </h1>
        <p className="text-sm font-medium text-[#2563EB] mt-0.5">
          {SURVEY_METADATA.institution}
        </p>
      </div>

      {/* Ringkasan & Info Dokumen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#2563EB]" />
            <span>Ringkasan Laboratorium</span>
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Laboratorium Komputer F4112 merupakan fasilitas pendukung kegiatan praktikum, ujian, dan aktivitas akademik yang membutuhkan perangkat komputer dan infrastruktur teknologi informasi di Universitas Gunadarma.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                Jam Operasional
              </p>
              <p className="text-sm font-bold text-[#0B1F3A]">Senin – Sabtu</p>
              <p className="text-xs text-slate-600">07:30 – 21:00 WIB (Sesi 0–4)</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                Tanggal Survei
              </p>
              <p className="text-sm font-bold text-[#0B1F3A]">{SURVEY_METADATA.surveyDate}</p>
              <p className="text-xs text-slate-600">{SURVEY_METADATA.documentVersion}</p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#2563EB]" />
            <span>Informasi Dokumen</span>
          </h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100">
              <dt className="text-slate-500">Nama Dokumen</dt>
              <dd className="font-semibold text-[#0B1F3A] text-right">Katalog Desain Layanan TI</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100">
              <dt className="text-slate-500">Institusi</dt>
              <dd className="font-semibold text-[#0B1F3A] text-right">{SURVEY_METADATA.institution}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100">
              <dt className="text-slate-500">Tanggal Survei</dt>
              <dd className="font-semibold text-[#0B1F3A] text-right">{SURVEY_METADATA.surveyDate}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100">
              <dt className="text-slate-500">Status Dokumen</dt>
              <dd className="font-semibold text-[#F59E0B] text-right">{SURVEY_METADATA.documentVersion}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5">
              <dt className="text-slate-500">Total Layanan</dt>
              <dd className="font-semibold text-[#0B1F3A] text-right">{SERVICES.length} Layanan Inti</dd>
            </div>
          </dl>
        </section>
      </div>

      {/* Fasilitas & Informasi Layanan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
            <span>Fasilitas</span>
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>Ruang Laboratorium Komputer F4112 (8 × 10 meter)</li>
            <li>46 Unit PC Desktop (37 Tersedia, 9 Tidak Tersedia)</li>
            <li>40 Monitor, 39 Keyboard, 40 Mouse, 41 Kursi Praktikan</li>
            <li>40 Kabel LAN Aktif, 2 Unit Switch Hub, 1 Server Lokal</li>
            <li>1 Proyektor LCD, 1 Kabel HDMI, 1 AC Central (6 Diffuser)</li>
          </ul>
        </section>

        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#2563EB]" />
            <span>Informasi Layanan</span>
          </h2>
          <ul className="space-y-2 text-sm text-slate-600">
            {SERVICES.map((s) => (
              <li key={s.id} className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-[#0B1F3A]">
                  {s.id}
                </span>
                <span className="truncate">{s.name}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
