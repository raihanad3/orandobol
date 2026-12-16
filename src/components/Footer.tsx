import { ArrowRight, ShieldCheck } from 'lucide-react';
import type { AppView, CityArea } from '../types/contractor';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onOpenBrief: () => void;
  onSelectCityArea: (city: CityArea) => void;
}

const SOLO_RAYA_LOCATION_INDEX: Array<{
  label: string;
  cityArea: CityArea;
}> = [
  { label: 'Kontraktor Banjarsari, Solo', cityArea: 'Kota Surakarta (Solo)' },
  { label: 'Kontraktor Laweyan, Solo', cityArea: 'Kota Surakarta (Solo)' },
  { label: 'Kontraktor Jebres & UNS', cityArea: 'Kota Surakarta (Solo)' },
  { label: 'Kontraktor Manahan, Solo', cityArea: 'Kota Surakarta (Solo)' },
  { label: 'Kontraktor Solo Baru (Grogol)', cityArea: 'Kab. Sukoharjo' },
  { label: 'Kontraktor Kartasura', cityArea: 'Kab. Sukoharjo' },
  { label: 'Kontraktor Baki, Sukoharjo', cityArea: 'Kab. Sukoharjo' },
  { label: 'Kontraktor Sukoharjo Kota', cityArea: 'Kab. Sukoharjo' },
  { label: 'Kontraktor Colomadu', cityArea: 'Kab. Karanganyar' },
  { label: 'Kontraktor Palur & Jaten', cityArea: 'Kab. Karanganyar' },
  { label: 'Kontraktor Karanganyar Kota', cityArea: 'Kab. Karanganyar' },
  { label: 'Kontraktor Tawangmangu', cityArea: 'Kab. Karanganyar' },
  { label: 'Kontraktor Boyolali Kota', cityArea: 'Kab. Boyolali' },
  { label: 'Kontraktor Ngemplak & Bandara', cityArea: 'Kab. Boyolali' },
  { label: 'Kontraktor Klaten Kota', cityArea: 'Kab. Klaten' },
  { label: 'Kontraktor Sragen & Wonogiri', cityArea: 'Kab. Sragen' },
];

export function Footer({
  onNavigate,
  onOpenBrief,
  onSelectCityArea,
}: FooterProps) {
  return (
    <footer className="bg-white text-[#161B1A]">
      {/* 1. BuildZoom 4-Column Location Directory Index */}
      <div className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-16">
          <h2 className="text-center text-2xl font-normal tracking-tight text-[#161B1A] sm:text-3xl">
            Cari Kontraktor di <strong className="font-bold">Solo Raya</strong>
          </h2>

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-4">
            {SOLO_RAYA_LOCATION_INDEX.map((loc) => (
              <button
                key={loc.label}
                type="button"
                onClick={() => onSelectCityArea(loc.cityArea)}
                className="text-left text-xs text-[#586360] transition-colors hover:text-[#C86432] hover:underline"
              >
                {loc.label}
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => {
                onNavigate('discover');
                setTimeout(() => {
                  document
                    .getElementById('direktori')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }, 80);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#C86432] bg-white px-5 py-2.5 text-xs font-semibold text-[#C86432] transition-colors hover:bg-[#FDF1EB]"
            >
              <span>Jelajahi seluruh 7 kabupaten &amp; kota</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Light Architectural Footer (Block + BuildZoom Clean Editorial Style) */}
      <div className="bg-[#F7F6F5]">
        <div className="block-rail-frame px-4 py-12 sm:px-9 sm:py-14">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & CTA Column */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0F2C26] text-white">
                  <ShieldCheck className="h-4 w-4 text-[#6EE7B7]" aria-hidden="true" />
                </span>
                <span className="text-base font-extrabold tracking-tight text-[#161B1A]">
                  ORANDOBOL
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#C86432]">
                  by Solo Raya
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#586360]">
                Platform kurasi forensik kontraktor, Studio RAB SNI, audit penawaran
                baris demi baris, dan proteksi pembayaran termin escrow untuk wilayah
                Eks-Karesidenan Surakarta.
              </p>

              <button
                type="button"
                onClick={onOpenBrief}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#161B1A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F2C26]"
              >
                <span>Ajukan Proyek Gratis</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Links Column 1 */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] font-bold tracking-wider text-[#161B1A] uppercase">
                Workspace Produk
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#586360]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('discover')}
                    className="hover:text-[#C86432]"
                  >
                    Direktori &amp; Peta Audit Solo Raya
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('studio')}
                    className="hover:text-[#C86432]"
                  >
                    Studio RAB &amp; Detektor Harga Ndobol
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('bids')}
                    className="hover:text-[#C86432]"
                  >
                    Audit 3 Penawaran (Bid Leveling)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('workspace')}
                    className="hover:text-[#C86432]"
                  >
                    Workspace Proyek &amp; Escrow Termin
                  </button>
                </li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-[11px] font-bold tracking-wider text-[#161B1A] uppercase">
                Data &amp; Standar Audit
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[#586360]">
                <li>Skor Anti-Ndobol (5 Dimensi Lapangan)</li>
                <li>Riwayat PBG/IMB &amp; Valuasi Proyek</li>
                <li>Ceklis 7-Poin Kontrak SPK Aman</li>
                <li>Indeks Biaya Material SNI Solo Raya 2026</li>
              </ul>
            </div>

            {/* Links Column 3 */}
            <div className="md:col-span-2">
              <h3 className="font-mono text-[11px] font-bold tracking-wider text-[#161B1A] uppercase">
                Cakupan Area
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#586360]">
                <li>Kota Surakarta</li>
                <li>Kab. Sukoharjo</li>
                <li>Kab. Karanganyar</li>
                <li>Kab. Boyolali</li>
                <li>Kab. Klaten, Sragen, Wonogiri</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#E8C5B5] pt-6 text-[11px] text-[#586360] sm:flex-row">
            <span>
              © 2026 OraNdobol Solo Raya. Transparansi Kualitas, RAB &amp; Escrow
              Konstruksi.
            </span>
            <span>Prototipe Startup · 14 Data Kontraktor Simulasi 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
