# OraNdobol Solo Raya

Prototipe frontend untuk **OraNdobol** — *Platform Direktori Kontraktor Terkurasi dan Portofolio Terverifikasi untuk Transparansi Kualitas dan Kepastian Anggaran Konstruksi* dengan cakupan wilayah **Solo Raya** (*Kota Surakarta, Kab. Sukoharjo, Kab. Karanganyar, Kab. Boyolali, Kab. Klaten, Kab. Sragen, dan Kab. Wonogiri*).

## Tujuan Prototipe

Membantu pemilik rumah tinggal maupun tempat usaha memilih mitra kontraktor secara objektif berbasis bukti fisik bangunan selesai, audit RAB awal vs realisasi akhir, kesesuaian merek material SNI, dan ulasan klien terdahulu—sehingga terhindar dari kontraktor nakal (*ndobol*) yang menawarkan harga pancingan murah lalu membengkakkan biaya atau menurunkan kualitas di tengah proyek.

## Fitur Utama

- **Direktori Kontraktor Solo Raya (14 Data Simulasi, 3 Tingkat Kualitas)**
  - **5 Kontraktor Sangat Bagus / Unggul** (Skor Anti-Ndobol 92–98, 0 sengketa, garansi 5–6 tahun)
  - **5 Kontraktor Cukup / B Aja** (Skor 69–78, deviasi RAB +8,8% s.d. +13,9%, jadwal cenderung meleset)
  - **4 Kontraktor Jelek / Risiko Ndobol** (Skor 32–44, harga pancingan rendah dengan temuan pembengkakan RAB +28% s.d. +40,5%, penyusutan spek material, serta 2–4 sengketa aktif)
- **Filter Lengkap & Sortir Risiko:** Pencarian teks, filter tingkat kualitas, 7 wilayah Solo Raya, tipe bangunan, rentang anggaran, dan pengurutan hingga skor terendah.
- **Perbandingan Head-to-Head (Hingga 4 Kontraktor):** Tersedia tombol demo instan **"Demo Bandingkan: Bagus vs B Aja vs Jelek"** beserta sorotan metrik unggul (hijau) dan risiko tinggi (merah).
- **Modal Bukti & Catatan Audit (4 Tab):** Ringkasan skor 5 dimensi, portofolio & audit RAB awal vs realisasi, ulasan klien, serta status legalitas. Kontraktor berstatus *Risiko Ndobol* otomatis diblokir dari pengajuan penawaran dengan tombol pintasan pencarian alternatif aman di wilayah yang sama.
- **Pembanding Sebelum/Sesudah Interaktif (*Before/After Slider*):** Membandingkan foto progres struktur lapangan dan hasil bangunan jadi pada 3 studi kasus Solo Raya.
- **Kalkulator RAB SNI & Detektor Harga "Ndobol":** Simulasi estimasi anggaran realistis Solo Raya, batas bawah waspada harga tidak masuk akal, komposisi biaya, dan skema 5 termin terproteksi + retensi 90 hari.
- **Wizard Pengajuan Proyek (3 Langkah):** Menyusun kebutuhan proyek dan memilih hingga 3 kontraktor terkurasi (otomatis mengecualikan kontraktor berstatus *Risiko Ndobol*).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk membuat *production build*:

```bash
npm run build
```
