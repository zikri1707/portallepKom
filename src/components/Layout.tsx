import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  BookOpen,
  Clock,
  HelpCircle,
  SearchCheck,
  Server,
  Headphones,
  ShieldCheck,
  Info,
  Menu,
  X,
  Search,
  Bell,
  ChevronRight,
  ChevronDown,
  PlusCircle,
  LogIn,
  LogOut,
  UserCircle2,
} from 'lucide-react';
import { SERVICES, SURVEY_METADATA } from '../data/labData';
import { useAuth } from '../context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const mainNavItems = [
  { to: '/', label: 'Dasbor', icon: LayoutDashboard },
  { to: '/services', label: 'Kategori Layanan', icon: Layers },
  { to: '/panduan', label: 'Panduan Pengajuan', icon: BookOpen },
  { to: '/sla', label: 'SLA & Informasi', icon: Clock },
  { to: '/faq', label: 'FAQ', icon: HelpCircle },
  { to: '/lacak', label: 'Lacak Pengajuan', icon: SearchCheck },
];

const labNavItems = [
  { to: '/infrastructure', label: 'Infrastruktur', icon: Server },
  { to: '/helpdesk', label: 'Helpdesk', icon: Headphones },
  { to: '/security', label: 'Keamanan & Kontinuitas', icon: ShieldCheck },
  { to: '/about', label: 'Tentang Lab', icon: Info },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/services?q=${encodeURIComponent(q)}` : '/services');
    setSearchQuery('');
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] text-[#1E293B]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 bg-[#0B1F3A] text-white border-r border-white/10 z-30">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center shadow-sm">
            <Server className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm tracking-tight text-white truncate">
              PORTAL LAYANAN F4112
            </p>
            <p className="text-[11px] text-[#06B6D4] font-medium truncate">
              Universitas Gunadarma
            </p>
          </div>
        </div>

        {/* Tombol + Ajukan Layanan di Sidebar */}
        <div className="px-4 pt-4">
          <Link
            to="/ajukan"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#06B6D4] hover:text-[#0B1F3A] text-white text-sm font-semibold transition-colors shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Ajukan Layanan</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Navigasi Utama">
          <p className="px-3.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Layanan Portal
          </p>
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/' || item.to === '/services'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </NavLink>
            );
          })}

          {/* Daftar Layanan Satu per Satu */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setServicesExpanded(!servicesExpanded)}
              className="w-full px-3.5 py-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              <span>Layanan Satu per Satu</span>
              {servicesExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
            </button>

            {servicesExpanded && (
              <div className="mt-1 space-y-0.5">
                {SERVICES.map((svc) => (
                  <NavLink
                    key={svc.id}
                    to={`/services/${svc.id}`}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs transition-all duration-150 ${
                        isActive
                          ? 'bg-[#06B6D4]/20 text-[#06B6D4] font-semibold border border-[#06B6D4]/40'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`
                    }
                  >
                    <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-white/10 shrink-0">
                      {svc.id}
                    </span>
                    <span className="truncate">{svc.name}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <p className="px-3.5 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Operasional Lab F4112
          </p>
          {labNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3.5 m-3 rounded-xl bg-white/5 border border-white/10 space-y-1 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
            <span className="text-xs font-semibold text-white">Data Survei</span>
          </div>
          <p className="text-xs text-slate-300">{SURVEY_METADATA.surveyDate}</p>
          <p className="text-[11px] text-slate-400">{SURVEY_METADATA.documentVersion}</p>
        </div>
      </aside>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col lg:pl-72 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Buka menu navigasi"
              className="p-2 rounded-lg bg-slate-100 text-[#0B1F3A] hover:bg-slate-200 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/" className="font-display font-bold text-sm text-[#0B1F3A]">
              Portal F4112
            </Link>
          </div>

          <form onSubmit={handleSearch} className="hidden md:flex items-center flex-1 max-w-sm relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari layanan (LAB-01, Jaringan, Backup...)"
              className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all"
            />
          </form>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Tombol + Ajukan Layanan */}
            <Link
              to="/ajukan"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#0B1F3A] transition-colors shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Ajukan Layanan</span>
            </Link>

            {/* Login / Profil Peran */}
            {user ? (
              <div className="flex items-center gap-2 pl-2.5 pr-1.5 py-1 rounded-lg bg-slate-100 border border-slate-200">
                <UserCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                <div className="hidden sm:block leading-tight">
                  <p className="text-[11px] font-bold text-[#0B1F3A]">{user.name}</p>
                  <p className="text-[10px] font-semibold uppercase text-[#2563EB]">{user.role}</p>
                </div>
                <Link
                  to="/login"
                  className="px-2 py-1 rounded bg-white text-[11px] font-semibold text-slate-600 hover:text-[#0B1F3A]"
                >
                  Ganti
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="Keluar"
                  className="p-1 rounded hover:bg-red-100 text-slate-500 hover:text-[#DC2626]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[#0B1F3A] text-xs font-semibold transition-colors"
              >
                <LogIn className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Login</span>
              </Link>
            )}

            {/* Notifikasi */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                aria-label="Notifikasi"
                className="relative p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F3A] transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC2626]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl p-4 z-50">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                    <span className="font-display font-semibold text-sm text-[#0B1F3A]">
                      Status Lab F4112
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Survei 16 Okt 2026
                    </span>
                  </div>
                  <ul className="divide-y divide-slate-100 mt-2 text-xs">
                    <li className="py-2.5">
                      <p className="font-semibold text-[#DC2626]">9 Unit PC Tidak Aktif</p>
                      <p className="text-slate-500 mt-0.5">Kendala Power / Motherboard; belum ada PC cadangan.</p>
                    </li>
                    <li className="py-2.5">
                      <p className="font-semibold text-[#F59E0B]">Windows Firewall Nonaktif</p>
                      <p className="text-slate-500 mt-0.5">Dinonaktifkan demi koneksi Virtual Machine.</p>
                    </li>
                    <li className="py-2.5">
                      <p className="font-semibold text-[#2563EB]">Target SLA: Usulan Draf</p>
                      <p className="text-slate-500 mt-0.5">Belum merupakan SLA resmi yang disepakati.</p>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B1F3A] text-white px-4 py-3 space-y-1 border-b border-white/10">
            {[...mainNavItems, ...labNavItems].map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/' || item.to === '/services'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:bg-white/10'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
            <div className="pt-2 mt-2 border-t border-white/10 space-y-1">
              <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Layanan Satu per Satu
              </p>
              {SERVICES.map((svc) => (
                <NavLink
                  key={svc.id}
                  to={`/services/${svc.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs ${
                      isActive ? 'bg-[#06B6D4]/20 text-[#06B6D4] font-semibold' : 'text-slate-300 hover:bg-white/10'
                    }`
                  }
                >
                  <span className="font-mono font-semibold">{svc.id}</span>
                  <span className="truncate">{svc.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}

        {/* Konten Halaman */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8 py-5">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>
              <strong className="text-[#0B1F3A]">PORTAL LAYANAN F4112</strong> — Laboratorium Komputer F4112 Universitas Gunadarma
            </p>
            <p>Data Survei – {SURVEY_METADATA.surveyDate} • {SURVEY_METADATA.documentVersion}</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
