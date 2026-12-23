import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, PlusCircle, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { SUBMISSION_GUIDE_STEPS } from '../data/portalExtras';

export const SubmissionGuide: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Standar Operasional Prosedur (SOP) Pengajuan
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Panduan Pengajuan Layanan
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Langkah-langkah resmi mengajukan layanan laboratorium dan melaporkan kendala teknis di Ruang F4112 Universitas Gunadarma.
          </p>
        </div>

        <Link
          to="/ajukan"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm self-start"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Ajukan Layanan</span>
        </Link>
      </div>

      {/* 4 Langkah Pengajuan */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SUBMISSION_GUIDE_STEPS.map((item) => (
          <article
            key={item.step}
            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
              {item.step}
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display text-lg font-bold text-[#0B1F3A]">{item.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </article>
        ))}
      </section>

      {/* Cakupan Layanan */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
          <h2 className="font-display text-lg font-bold text-[#16A34A] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Dapat Diajukan (Dalam Cakupan Lab)</span>
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>Penyediaan PC &amp; kesiapan ruang ujian/praktikum (`LAB-01`)</li>
            <li>Koneksi LAN, internet, &amp; akses server/VM kampus (`LAB-02`)</li>
            <li>Instalasi software praktikum &amp; akun pengguna lab (`LAB-03`)</li>
            <li>Permintaan pemulihan &amp; akses keamanan sistem (`LAB-04`)</li>
            <li>Penanganan gangguan perangkat komputer saat sesi (`LAB-05`)</li>
            <li>Fasilitas ruang: proyektor LCD, HDMI, listrik, AC (`LAB-06`)</li>
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
          <h2 className="font-display text-lg font-bold text-[#DC2626] flex items-center gap-2">
            <XCircle className="w-5 h-5" />
            <span>Di Luar Cakupan Layanan</span>
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
            <li>Perbaikan atau servis laptop/perangkat pribadi mahasiswa</li>
            <li>Instalasi aplikasi berbayar pribadi di luar daftar praktikum</li>
            <li>Pengelolaan akun pribadi di luar sistem VMLepkom / laboratorium</li>
            <li>Perbaikan fasilitas di luar area Laboratorium Komputer F4112</li>
          </ul>
        </div>
      </section>

      {/* CTA Bawah */}
      <div className="bg-[#0B1F3A] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <BookOpen className="w-6 h-6 text-[#06B6D4] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display font-bold text-base">Sudah siap membuat pengajuan?</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Anda akan memperoleh kode pelacakan otomatis setelah formulir dikirim.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/lacak"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
          >
            <span>Lacak Pengajuan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/ajukan"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#06B6D4] hover:text-[#0B1F3A] text-xs font-semibold transition-colors"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Ajukan Layanan</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
