import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Server,
  Headphones,
  ShieldCheck,
  Info,
  Menu,
  X,
  Search,
  Bell,
  ChevronRight,
} from 'lucide-react';
import { SURVEY_METADATA } from '../data/labData';

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { to: '/', label: 'Dasbor', icon: LayoutDashboard },
  { to: '/services', label: 'Katalog Layanan', icon: Layers },
  { to: '/infrastructure', label: 'Infrastruktur', icon: Server },
  { to: '/helpdesk', label: 'Helpdesk', icon: Headphones },
  { to: '/sla-security', label: 'SLA & Keamanan', icon: ShieldCheck },
  { to: '/about', label: 'Tentang Lab', icon: Info },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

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
      <aside className="hidden lg:flex lg:flex-col lg:w-68 lg:fixed lg:inset-y-0 bg-[#0B1F3A] text-white border-r border-white/10 z-30">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-white/10">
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

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="Navigasi Utama">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4.5 h-4.5 shrink-0" />
                  <span>{item.label}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 m-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
            <span className="text-xs font-semibold text-white">Data Survei</span>
          </div>
          <p className="text-xs text-slate-300">{SURVEY_METADATA.surveyDate}</p>
          <p className="text-[11px] text-slate-400">{SURVEY_METADATA.documentVersion}</p>
        </div>
      </aside>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col lg:pl-68 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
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

          <form onSubmit={handleSearch} className="hidden sm:flex items-center flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari layanan (LAB-01, Jaringan, Backup...)"
              className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all"
            />
          </form>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen(!notifOpen)}
                aria-label="Notifikasi"
                className="relative p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-[#0B1F3A] transition-colors"
              >
                <Bell className="w-4.5 h-4.5" />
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

            <Link
              to="/helpdesk"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#0B1F3A] transition-colors shadow-sm"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Laporkan Gangguan</span>
            </Link>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0B1F3A] text-white px-4 py-3 space-y-1 border-b border-white/10">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:bg-white/10'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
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
