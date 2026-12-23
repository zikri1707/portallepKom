# F4112 SERVICE PORTAL – Katalog Desain Layanan TI

Portal digital manajemen layanan TI untuk **Laboratorium Komputer F4112 Universitas Gunadarma** (LEPKOM / LSP). Portal ini menyajikan katalog layanan (`LAB-01` – `LAB-06`), pemantauan infrastruktur & inventaris aset TI, simulasi pelaporan gangguan (Helpdesk), Service Level Agreement (SLA), serta penilaian keamanan & kontinuitas layanan.

> **Sumber Data:** Survei Laboratorium Komputer F4112 — **16 Oktober 2026** (Versi 0.1 – Draf)

## Fitur Utama

- **Dasbor:** Statistik interaktif (46 Total Komputer, 37 Tersedia, 9 Tidak Tersedia, 80,4% Ketersediaan), grafik donat kondisi komputer, ringkasan layanan, menu akses cepat, dan jam operasional.
- **Katalog Layanan & Detail Layanan (`LAB-01` – `LAB-06`):** Pencarian, filter kategori, Configuration Items (CI), ketergantungan, KPI, dan rekomendasi perbaikan.
- **Infrastruktur:** Peta ketersediaan 46 unit PC interaktif, grafik batang, ringkasan klasifikasi aset TI (Total Nilai Aset: **Rp 729.900.000**), serta tabel inventaris aset IT (`AST-IT-*`) dengan pencarian dan modal detail.
- **Helpdesk (Simulasi LocalStorage):** Formulir pelaporan gangguan dengan validasi, manajemen status tiket (*Menunggu, Diproses, Selesai*), modal detail tiket, serta alur eskalasi 4 tingkat.
- **SLA & Keamanan:** Matriks usulan SLA (`P1 – Kritis` s.d. `P4 – Rendah`), grafik waktu respons, serta 7 area penilaian keamanan dan kontinuitas layanan.
- **Tentang Lab:** Profil Laboratorium Komputer F4112 Universitas Gunadarma, fasilitas, dan informasi dokumen.

## Teknologi yang Digunakan

- React.js + TypeScript + Vite
- Tailwind CSS
- React Router (`HashRouter`)
- Lucide React Icons
- Recharts
- LocalStorage (untuk simulasi tiket Helpdesk)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi & Hosting (GitHub Pages / Google Sites)

```bash
npm run build
```

Repositori ini dilengkapi workflow GitHub Actions (`.github/workflows/deploy.yml`) untuk deploy otomatis ke **GitHub Pages** (`Settings` → `Pages` → `Source: GitHub Actions`). URL GitHub Pages dapat langsung disematkan (*Embed → By URL*) ke dalam **Google Sites**.
