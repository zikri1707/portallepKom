import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Monitor,
  Network,
  AppWindow,
  ShieldAlert,
  Headphones,
  Building2,
  ArrowRight,
  SearchX,
} from 'lucide-react';
import { SERVICES } from '../data/labData';
import type { ServiceItem } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

const categories = ['Semua', 'Infrastruktur', 'Jaringan', 'Aplikasi', 'Keamanan', 'Pengguna Akhir'] as const;

const iconMap: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  Monitor,
  Network,
  AppWindow,
  ShieldAlert,
  Headphones,
  Building2,
};

export const ServiceCatalog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return SERVICES.filter((svc) => {
      const matchCat = selectedCategory === 'Semua' || svc.category === selectedCategory;
      const matchQuery =
        !q ||
        svc.id.toLowerCase().includes(q) ||
        svc.name.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Katalog Desain Layanan TI • LAB-01 – LAB-06
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Katalog Layanan
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Katalog enam layanan resmi Laboratorium Komputer F4112 Universitas Gunadarma.
          </p>
        </div>
        <p className="text-xs font-medium text-slate-500">
          Menampilkan <span className="font-bold text-[#0B1F3A]">{filteredServices.length}</span> dari {SERVICES.length} layanan
        </p>
      </div>

      {/* Pencarian & Filter Kategori */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari ID (LAB-01) atau nama layanan..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Kartu Layanan */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((svc) => {
            const Icon = iconMap[svc.iconName];
            return (
              <Link
                key={svc.id}
                to={`/services/${svc.id}`}
                className="group bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-[#2563EB] transition-all duration-150 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-[#0B1F3A]">
                        {svc.id}
                      </span>
                    </div>
                    <StatusBadge status={svc.status} label={svc.status} />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#2563EB] transition-colors">
                      {svc.name}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {svc.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium px-2.5 py-1 rounded bg-slate-100 text-slate-600">
                    {svc.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] group-hover:translate-x-0.5 transition-transform">
                    <span>Lihat Detail</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
          <SearchX className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="font-display text-lg font-bold text-[#0B1F3A] mt-3">
            Layanan tidak ditemukan
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Coba ubah kata kunci pencarian atau pilih kategori "Semua".
          </p>
        </div>
      )}
    </div>
  );
};
