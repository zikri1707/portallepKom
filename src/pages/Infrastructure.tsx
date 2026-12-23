import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, MonitorOff, Server, HardDrive, Search, X, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import {
  INFRASTRUCTURE_INVENTORY,
  IT_ASSET_SUMMARY,
  KEY_IT_ASSETS,
  SURVEY_METADATA,
} from '../data/labData';
import type { ItAssetRecord } from '../data/labData';
import { StatusBadge } from '../components/StatusBadge';

const availabilityChartData = [
  { name: 'Tersedia (Menyala)', count: SURVEY_METADATA.availableComputers, color: '#16A34A' },
  { name: 'Tidak Tersedia (Mati)', count: SURVEY_METADATA.unavailableComputers, color: '#DC2626' },
];

export const Infrastructure: React.FC = () => {
  const [pcFilter, setPcFilter] = useState<'all' | 'available' | 'unavailable'>('all');
  const [selectedUnit, setSelectedUnit] = useState<{ idx: number; available: boolean } | null>(null);
  const [assetSearch, setAssetSearch] = useState('');
  const [assetStatusFilter, setAssetStatusFilter] = useState<'semua' | 'aktif' | 'tidak aktif'>('semua');
  const [selectedAsset, setSelectedAsset] = useState<ItAssetRecord | null>(null);

  const units = Array.from({ length: SURVEY_METADATA.totalComputers }, (_, i) => ({
    idx: i + 1,
    available: i < SURVEY_METADATA.availableComputers,
  }));

  const visibleUnits = units.filter((u) => {
    if (pcFilter === 'available') return u.available;
    if (pcFilter === 'unavailable') return !u.available;
    return true;
  });

  const filteredAssets = useMemo(() => {
    const q = assetSearch.toLowerCase().trim();
    return KEY_IT_ASSETS.filter((asset) => {
      const matchStatus =
        assetStatusFilter === 'semua' || asset.status === assetStatusFilter;
      const matchQuery =
        !q ||
        asset.id.toLowerCase().includes(q) ||
        asset.name.toLowerCase().includes(q) ||
        asset.category.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [assetSearch, assetStatusFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold text-[#2563EB]">
            Item Konfigurasi &amp; Pemantauan Aset
          </span>
          <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
            Infrastruktur Laboratorium
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Inventaris perangkat keras, jaringan, fasilitas ruang, dan visualisasi ketersediaan 46 unit PC (Survei {SURVEY_METADATA.surveyDate}).
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-lg bg-[#DBEAFE] text-[#1E3A8A] text-xs font-semibold">
          Ketersediaan: {SURVEY_METADATA.availableComputers}/{SURVEY_METADATA.totalComputers} PC ({SURVEY_METADATA.availabilityRate}%)
        </div>
      </div>

      {/* Kartu Inventaris Infrastruktur */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {INFRASTRUCTURE_INVENTORY.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">{item.name}</span>
              <StatusBadge status={item.status} label={item.status} />
            </div>
            <p className="font-display text-2xl font-bold text-[#0B1F3A] tabular-nums">
              {item.count} <span className="text-xs font-normal text-slate-500">Unit</span>
            </p>
            <p className="text-xs text-slate-500">{item.detail}</p>
          </div>
        ))}
      </section>

      {/* Grafik Ketersediaan Komputer */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Server className="w-5 h-5 text-[#2563EB]" />
              <span>Grafik Ketersediaan Komputer</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perbandingan unit PC menyala (37) dan unit PC mati (9) dari total 46 unit.
            </p>
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={availabilityChartData} layout="vertical" margin={{ left: 20, right: 30 }}>
              <XAxis type="number" domain={[0, 46]} tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={160} tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => [`${v} Unit`, 'Jumlah']} />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={28}>
                {availabilityChartData.map((entry, idx) => (
                  <Cell key={`bar-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Grid Interaktif 46 PC */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <HardDrive className="w-5 h-5 text-[#2563EB]" />
              <span>Peta Ketersediaan Komputer (46 Unit)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Visualisasi proporsi 37 Tersedia (Hijau) dan 9 Tidak Tersedia (Merah). Nomor meja fisik spesifik belum ditetapkan dalam survei.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPcFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                pcFilter === 'all' ? 'bg-[#0B1F3A] text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              Semua (46)
            </button>
            <button
              type="button"
              onClick={() => setPcFilter('available')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                pcFilter === 'available'
                  ? 'bg-[#16A34A] text-white'
                  : 'bg-[#DCFCE7] text-[#16A34A]'
              }`}
            >
              Tersedia (37)
            </button>
            <button
              type="button"
              onClick={() => setPcFilter('unavailable')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                pcFilter === 'unavailable'
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-[#FEE2E2] text-[#DC2626]'
              }`}
            >
              Tidak Tersedia (9)
            </button>
          </div>
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#16A34A] inline-block" />
            Hijau = Tersedia (37 Unit)
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#DC2626] inline-block" />
            Merah = Tidak Tersedia (9 Unit)
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2.5">
          {visibleUnits.map((u) => (
            <button
              key={u.idx}
              type="button"
              onClick={() => setSelectedUnit(u)}
              className={`p-2.5 rounded-lg border text-center transition-all hover:-translate-y-0.5 ${
                u.available
                  ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#16A34A] hover:border-[#16A34A]'
                  : 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626] hover:border-[#DC2626]'
              } ${selectedUnit?.idx === u.idx ? 'ring-2 ring-[#2563EB]' : ''}`}
            >
              {u.available ? (
                <Monitor className="w-4 h-4 mx-auto" />
              ) : (
                <MonitorOff className="w-4 h-4 mx-auto" />
              )}
              <span className="font-mono text-[11px] font-semibold block mt-1">
                #{u.idx < 10 ? `0${u.idx}` : u.idx}
              </span>
            </button>
          ))}
        </div>

        {/* Inspektur Unit */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#0B1F3A]">
              {selectedUnit
                ? `Unit Representatif #${selectedUnit.idx < 10 ? `0${selectedUnit.idx}` : selectedUnit.idx} — ${
                    selectedUnit.available ? 'Tersedia (Menyala)' : 'Tidak Tersedia (Mati)'
                  }`
                : 'Klik salah satu unit di atas untuk melihat status'}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {selectedUnit
                ? selectedUnit.available
                  ? 'Siap digunakan untuk praktikum & ujian. Nomor meja fisik berstatus Menunggu Konfirmasi.'
                  : 'Termasuk dalam 9 unit PC mati pada survei 16 Oktober 2026 (kendala Power/Motherboard).'
                : 'Data berdasarkan hasil survei lapangan Laboratorium Komputer F4112.'}
            </p>
          </div>
          <Link
            to="/helpdesk"
            className="px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#0B1F3A] transition-colors self-start sm:self-center"
          >
            Laporkan Gangguan
          </Link>
        </div>
      </section>

      {/* Ringkasan Klasifikasi Aset IT */}
      <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#2563EB]" />
              <span>Ringkasan Klasifikasi Aset IT (Ruang F4112)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Estimasi total keseluruhan aset teknologi informasi (tidak termasuk furnitur, AC, dan kelistrikan gedung).
            </p>
          </div>
          <div className="px-3.5 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold">
            Total Estimasi: {IT_ASSET_SUMMARY.totalValueFormatted}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {IT_ASSET_SUMMARY.categories.map((cat) => (
            <div
              key={cat.category}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-bold text-[#0B1F3A]">{cat.category}</p>
                <StatusBadge status={cat.status} label={cat.status} />
              </div>
              <p className="font-display text-lg font-bold text-[#2563EB]">{cat.value}</p>
              <div className="text-xs text-slate-600 flex justify-between">
                <span>{cat.types}</span>
                <span>{cat.units}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Daftar Inventaris Aset IT */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1F3A]">
              Daftar Inventaris Aset Teknologi Informasi (IT)
            </h2>
            <p className="text-xs text-slate-500">
              Laboratorium Komputer LEPKOM / LSP — Ruang F4112 • Total Nilai Aset IT:{' '}
              <strong className="text-[#0B1F3A]">{IT_ASSET_SUMMARY.totalValueFormatted}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={assetSearch}
                onChange={(e) => setAssetSearch(e.target.value)}
                placeholder="Cari ID / nama aset..."
                className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            {(['semua', 'aktif', 'tidak aktif'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setAssetStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                  assetStatusFilter === st
                    ? 'bg-[#0B1F3A] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
              <tr>
                <th className="px-5 py-3">ID Aset</th>
                <th className="px-5 py-3">Nama Aset</th>
                <th className="px-5 py-3">Kategori</th>
                <th className="px-5 py-3">Nilai Aset</th>
                <th className="px-5 py-3">Pemeliharaan Terakhir</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAssets.map((asset) => (
                <tr
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-5 py-3 font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
                    {asset.id}
                  </td>
                  <td className="px-5 py-3 font-medium text-[#0B1F3A]">{asset.name}</td>
                  <td className="px-5 py-3 text-slate-600 whitespace-nowrap">{asset.category}</td>
                  <td className="px-5 py-3 text-slate-700 font-medium whitespace-nowrap">
                    {asset.value}
                  </td>
                  <td className="px-5 py-3 text-slate-500 whitespace-nowrap">
                    {asset.lastMaintenance}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge
                      status={asset.status === 'aktif' ? 'Baik' : 'Kritis'}
                      label={asset.status === 'aktif' ? 'Aktif' : 'Tidak Aktif'}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal Detail Aset */}
      {selectedAsset && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1F3A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100 gap-3">
              <div>
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  {selectedAsset.id}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] mt-0.5">
                  {selectedAsset.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                aria-label="Tutup detail aset"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Kategori</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedAsset.category}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Lokasi</dt>
                <dd className="font-medium text-slate-700">Ruang F4112 (Universitas Gunadarma)</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Estimasi Nilai Aset</dt>
                <dd className="font-semibold text-[#0B1F3A]">{selectedAsset.value}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Pemeliharaan Terakhir</dt>
                <dd className="text-slate-700">{selectedAsset.lastMaintenance}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Status Operasional</dt>
                <dd>
                  <StatusBadge
                    status={selectedAsset.status === 'aktif' ? 'Baik' : 'Kritis'}
                    label={selectedAsset.status === 'aktif' ? 'Aktif' : 'Tidak Aktif'}
                  />
                </dd>
              </div>
            </dl>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <Link
                to="/helpdesk"
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Laporkan Aset Ini
              </Link>
              <button
                type="button"
                onClick={() => setSelectedAsset(null)}
                className="px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#2563EB] transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
