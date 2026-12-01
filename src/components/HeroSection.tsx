import { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock3,
  MapPin,
  Search,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type { CityArea, ProjectCategory } from '../types/contractor';

export type BudgetFilterRange = 'all' | 'under600' | '600to1200' | 'over1200';

interface HeroSectionProps {
  onQuickSearch: (filters: {
    category: ProjectCategory | 'Semua';
    city: CityArea | 'Semua';
    budget: BudgetFilterRange;
  }) => void;
  onInspectFeatured: () => void;
}

const CATEGORIES: Array<ProjectCategory | 'Semua'> = [
  'Semua',
  'Rumah Tinggal',
  'Kafe & Resto',
  'Ruko & Kantor',
  'Kos & Villa',
  'Renovasi',
];

const CITIES: Array<CityArea | 'Semua'> = ['Semua', ...SOLO_RAYA_AREAS];

export function HeroSection({
  onQuickSearch,
  onInspectFeatured,
}: HeroSectionProps) {
  const [category, setCategory] = useState<ProjectCategory | 'Semua'>('Semua');
  const [city, setCity] = useState<CityArea | 'Semua'>('Semua');
  const [budget, setBudget] = useState<BudgetFilterRange>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({ category, city, budget });
  };

  return (
    <section className="bg-architectural-grid relative overflow-hidden border-b border-[#E6E2D8] pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column — Editorial Pitch & Quick Finder */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#0D8A62]/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0F2C26] shadow-xs">
            <ShieldCheck className="h-4 w-4 text-[#0D8A62]" />
            <span>Audit Transparan Khusus Solo Raya</span>
            <span className="text-[#E6E2D8]">|</span>
            <span className="font-mono font-bold text-[#0D8A62]">
              14 Kontraktor Terdata (Unggul, Cukup &amp; Berisiko)
            </span>
          </div>

          <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight text-[#161B1A] sm:text-5xl lg:text-[54px]">
            Bangun Tanpa Was-Was.{' '}
            <span className="block sm:inline">
              Pilih Kontraktor yang{' '}
              <span className="font-serif font-normal whitespace-nowrap italic text-[#C86432]">
                Ora Ndobol.
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#586360] sm:text-lg">
            Bandingkan secara terbuka mana kontraktor di{' '}
            <strong className="font-semibold text-[#161B1A]">
              Surakarta, Sukoharjo, Karanganyar, Boyolali, Klaten, Sragen, hingga Wonogiri
            </strong>{' '}
            yang benar-benar amanah, mana yang biasa saja, dan mana yang berisiko
            memanipulasi RAB serta material.
          </p>

          {/* Interactive Quick-Finder Filter Bar */}
          <form
            onSubmit={handleSubmit}
            className="mt-7 rounded-2xl border border-[#E6E2D8] bg-white p-3.5 shadow-[0_12px_32px_-12px_rgba(15,44,38,0.12)]"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {/* Tipe Bangunan */}
              <label className="flex flex-col gap-1 rounded-xl border border-[#E6E2D8]/80 bg-[#F8F7F4]/70 px-3 py-2 transition-colors focus-within:border-[#0F2C26]">
                <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#586360] uppercase">
                  <Building2 className="h-3.5 w-3.5 text-[#C86432]" />
                  Tipe Bangunan
                </span>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ProjectCategory | 'Semua')
                  }
                  className="cursor-pointer bg-transparent text-sm font-bold text-[#161B1A] focus:outline-none"
                >
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item === 'Semua' ? 'Semua Kategori' : item}
                    </option>
                  ))}
                </select>
              </label>

              {/* Lokasi Solo Raya */}
              <label className="flex flex-col gap-1 rounded-xl border border-[#E6E2D8]/80 bg-[#F8F7F4]/70 px-3 py-2 transition-colors focus-within:border-[#0F2C26]">
                <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#586360] uppercase">
                  <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
                  Area Solo Raya
                </span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as CityArea | 'Semua')}
                  className="cursor-pointer bg-transparent text-sm font-bold text-[#161B1A] focus:outline-none"
                >
                  {CITIES.map((item) => (
                    <option key={item} value={item}>
                      {item === 'Semua' ? 'Seluruh Solo Raya' : item}
                    </option>
                  ))}
                </select>
              </label>

              {/* Estimasi Budget */}
              <label className="flex flex-col gap-1 rounded-xl border border-[#E6E2D8]/80 bg-[#F8F7F4]/70 px-3 py-2 transition-colors focus-within:border-[#0F2C26]">
                <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#586360] uppercase">
                  <Wallet className="h-3.5 w-3.5 text-[#C86432]" />
                  Rentang Anggaran
                </span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as BudgetFilterRange)}
                  className="cursor-pointer bg-transparent text-sm font-bold text-[#161B1A] focus:outline-none"
                >
                  <option value="all">Semua Anggaran</option>
                  <option value="under600">&lt; Rp 600 Juta</option>
                  <option value="600to1200">Rp 600 Jt – 1,2 M</option>
                  <option value="over1200">&gt; Rp 1,2 Miliar</option>
                </select>
              </label>
            </div>

            <div className="mt-3 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <p className="px-1 text-xs text-[#586360]">
                Data dummy simulasi Solo Raya menampilkan kontraktor Unggul, B Aja, hingga
                Risiko Ndobol secara transparan.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2C26] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#174037] active:scale-[0.98]"
              >
                <Search className="h-4 w-4" />
                <span>Cari Kontraktor</span>
              </button>
            </div>
          </form>

          {/* Trust Micro-Metrics */}
          <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#E6E2D8] pt-6">
            <div>
              <div className="font-mono text-xl font-bold text-[#0F2C26] sm:text-2xl">
                7 Kab/Kota
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#586360]">
                Cakupan Penuh Wilayah Solo Raya
              </div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-[#0F2C26] sm:text-2xl">
                3 Level
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#586360]">
                Audit Terbuka: Unggul, Cukup &amp; Risiko
              </div>
            </div>
            <div>
              <div className="font-mono text-xl font-bold text-[#0F2C26] sm:text-2xl">
                100%
              </div>
              <div className="mt-0.5 text-xs font-medium text-[#586360]">
                Audit Selisih RAB &amp; Bukti Fisik
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Magazine-Grade Verified Showcase Card */}
        <div className="lg:col-span-5">
          <div className="group relative overflow-hidden rounded-3xl border border-[#E6E2D8] bg-white p-3 shadow-[0_24px_48px_-16px_rgba(15,44,38,0.16)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#161B1A]">
              <img
                src="/images/hero-tropical-house.jpg"
                alt="Rumah Tropis 2 Lantai Banyuanyar Solo — Proyek Terverifikasi OraNdobol"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C26]/90 via-[#0F2C26]/20 to-transparent" />

              {/* Top Floating Seal */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0F2C26] shadow-sm backdrop-blur-xs">
                  <BadgeCheck className="h-3.5 w-3.5 text-[#0D8A62]" />
                  <span>Audit Fisik Lulus · OND-SLO-001</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#0D8A62] px-2.5 py-1 font-mono text-[11px] font-bold text-white shadow-sm">
                  Skor 98/100
                </span>
              </div>

              {/* Bottom Verification Summary */}
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/15 bg-[#0F2C26]/88 p-3.5 text-white backdrop-blur-md">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold tracking-wider text-[#EAF3F0]/80 uppercase">
                      Proyek Terbukti · Banyuanyar, Solo
                    </div>
                    <h2 className="mt-0.5 text-base font-bold leading-snug text-white">
                      Rumah Tropis Banyuanyar 190 m²
                    </h2>
                    <p className="text-xs text-[#EAF3F0]/85">
                      Oleh PT Bengawan Karya Mandiri
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onInspectFeatured}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl bg-[#C86432] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#B05326]"
                  >
                    <span>Lihat Bukti</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/15 pt-2.5 text-xs">
                  <div className="flex items-center gap-1.5 text-[#EAF3F0]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                    <span>
                      Selisih RAB:{' '}
                      <strong className="font-mono text-white">+0,7%</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#EAF3F0]">
                    <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                    <span>
                      Waktu:{' '}
                      <strong className="font-mono text-white">
                        6 Hari Lebih Cepat
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
