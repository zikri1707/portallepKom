import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  UserCheck,
  LogIn,
  LogOut,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../context/AuthContext';

interface RoleConfig {
  role: UserRole;
  title: string;
  subtitle: string;
  idLabel: string;
  idPlaceholder: string;
  demoName: string;
  demoId: string;
  demoUnit: string;
  permissions: string[];
  accentBg: string;
  accentText: string;
  icon: React.FC<{ className?: string }>;
}

const ROLE_CONFIGS: RoleConfig[] = [
  {
    role: 'mahasiswa',
    title: 'Login Mahasiswa',
    subtitle: 'Praktikan & Peserta Ujian / LSP',
    idLabel: 'NPM Mahasiswa',
    idPlaceholder: 'Contoh: 51422109',
    demoName: 'Raka Pratama',
    demoId: '51422109',
    demoUnit: 'Kelas 3IA / Praktikan LEPKOM',
    permissions: [
      'Ajukan permintaan layanan lab (LAB-01 – LAB-06)',
      'Laporkan gangguan perangkat melalui Helpdesk',
      'Lacak status pengajuan & tiket secara mandiri',
    ],
    accentBg: 'bg-[#DBEAFE]',
    accentText: 'text-[#2563EB]',
    icon: GraduationCap,
  },
  {
    role: 'dosen',
    title: 'Login Dosen',
    subtitle: 'Pengampu Mata Kuliah Praktikum & Pengawas Ujian',
    idLabel: 'NIDN / NIP Dosen',
    idPlaceholder: 'Contoh: NIDN-0315088201',
    demoName: 'Dr. Hendra Wijaya',
    demoId: 'NIDN-0315088201',
    demoUnit: 'Fakultas Ilmu Komputer & TI',
    permissions: [
      'Ajukan kesiapan ruang & perangkat praktikum/ujian',
      'Ajukan kebutuhan software & fasilitas proyektor',
      'Pantau prioritas SLA & status pengajuan kelas',
    ],
    accentBg: 'bg-[#CFFAFE]',
    accentText: 'text-[#0E7490]',
    icon: BookOpen,
  },
  {
    role: 'staf',
    title: 'Login Staf Laboratorium',
    subtitle: 'Staf Lab / Pengelola Operasional (Level 2–4)',
    idLabel: 'ID Staf / NIP',
    idPlaceholder: 'Contoh: STF-F4112-01',
    demoName: 'Fariz Satrio',
    demoId: 'STF-F4112-01',
    demoUnit: 'Pengelola Lab F4112',
    permissions: [
      'Kelola & perbarui seluruh status pengajuan layanan',
      'Kelola status tiket Helpdesk & audit aset IT',
      'Akses penuh SLA, keamanan, dan inventaris',
    ],
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#16A34A]',
    icon: Briefcase,
  },
  {
    role: 'asisten',
    title: 'Login Asisten Laboratorium',
    subtitle: 'Asisten Jaga LEPKOM / LSP (Level 1)',
    idLabel: 'ID Asisten LEPKOM',
    idPlaceholder: 'Contoh: AST-F4112-03',
    demoName: 'Nadia Kusuma',
    demoId: 'AST-F4112-03',
    demoUnit: 'Asisten Lab F4112 (3 Personel)',
    permissions: [
      'Verifikasi & triase pengajuan layanan (Level 1)',
      'Perbarui progres tiket gangguan di ruang F4112',
      'Eskalasi kendala ke Staf Lab / Teknisi',
    ],
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#B45309]',
    icon: UserCheck,
  },
];

export const LoginPage: React.FC = () => {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<UserRole>(user?.role || 'mahasiswa');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [unit, setUnit] = useState('');
  const [error, setError] = useState('');

  const activeConfig = ROLE_CONFIGS.find((c) => c.role === selectedRole) || ROLE_CONFIGS[0];
  const ActiveIcon = activeConfig.icon;

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    setName('');
    setIdentifier('');
    setUnit('');
    setError('');
  };

  const handleFillDemo = () => {
    setName(activeConfig.demoName);
    setIdentifier(activeConfig.demoId);
    setUnit(activeConfig.demoUnit);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !identifier.trim()) {
      setError(`Mohon isi Nama Lengkap dan ${activeConfig.idLabel}.`);
      return;
    }

    login({
      role: selectedRole,
      name: name.trim(),
      identifier: identifier.trim(),
      unit: unit.trim() || activeConfig.demoUnit,
    });
    navigate('/');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Portal Autentikasi Berbasis Peran
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Login Portal Layanan F4112
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Pilih portal masuk yang terpisah sesuai peran Anda: <strong>Mahasiswa</strong>, <strong>Dosen</strong>, <strong>Staf</strong>, atau <strong>Asisten</strong>.
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#DCFCE7] border border-[#86EFAC] text-[#14532D] text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#16A34A]" />
            <div>
              <p className="font-bold">
                Aktif: {user.name} ({user.role.toUpperCase()})
              </p>
              <p>{user.identifier}</p>
            </div>
            <button
              type="button"
              onClick={logout}
              className="ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white text-[#DC2626] font-semibold hover:bg-red-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        )}
      </div>

      {/* 4 Kartu Pemilih Peran Terpisah */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROLE_CONFIGS.map((cfg) => {
          const Icon = cfg.icon;
          const isSelected = selectedRole === cfg.role;
          return (
            <button
              key={cfg.role}
              type="button"
              onClick={() => handleSelectRole(cfg.role)}
              className={`text-left p-5 rounded-xl border transition-all ${
                isSelected
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-md'
                  : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#2563EB]'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                  isSelected ? 'bg-[#2563EB] text-white' : `${cfg.accentBg} ${cfg.accentText}`
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="font-display font-bold text-base">{cfg.title}</p>
              <p className={`text-xs mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                {cfg.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Form Login Peran Terpilih */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeConfig.accentBg} ${activeConfig.accentText}`}
              >
                <ActiveIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
                  {activeConfig.title}
                </h2>
                <p className="text-xs text-slate-500">{activeConfig.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B1F3A] transition-colors"
            >
              Isi Data Demo
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {activeConfig.idLabel} <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={activeConfig.idPlaceholder}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={`Contoh: ${activeConfig.demoName}`}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kelas / Fakultas / Unit (Opsional)
              </label>
              <input
                type="text"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder={activeConfig.demoUnit}
                className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-[#FEE2E2] text-[#DC2626] text-xs font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk sebagai {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}</span>
            </button>
          </form>
        </section>

        {/* Hak Akses Peran */}
        <aside className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="font-display text-base font-bold text-[#0B1F3A]">
            Hak Akses {activeConfig.title.replace('Login ', '')}
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-600">
            {activeConfig.permissions.map((perm, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>{perm}</span>
              </li>
            ))}
          </ul>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Mode simulasi lokal (localStorage): Staf dan Asisten memperoleh tombol pembaruan status pada halaman <strong>Lacak Pengajuan</strong> &amp; <strong>Helpdesk</strong>.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
