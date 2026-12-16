import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type { AppView, CityArea, ProjectCategory } from '../types/contractor';
import { cn } from '../utils/cn';

export type BudgetFilterRange = 'all' | 'under600' | '600to1200' | 'over1200';

interface HeroSectionProps {
  onQuickSearch: (filters: {
    category: ProjectCategory | 'Semua';
    city: CityArea | 'Semua';
    budget: BudgetFilterRange;
  }) => void;
  onOpenStudio: (preset?: {
    category?: ProjectCategory;
    city?: CityArea;
  }) => void;
  onOpenBrief: () => void;
  onNavigateView: (view: AppView) => void;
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

const FOUR_PILLARS: Array<{
  title: string;
  desc: string;
  ctaLabel: string;
  image: string;
  alt: string;
  target: 'studio' | 'discover' | 'bids' | 'workspace';
}> = [
  {
    title: 'Susun scope & RAB realistis',
    desc: 'Simulasikan luas, gaya arsitektur, dan 4 kelas material SNI di Studio RAB sebelum berbicara dengan kontraktor agar bebas harga pancingan.',
    ctaLabel: 'Buka Studio RAB',
    image: '/images/project-minimalist-home.jpg',
    alt: 'Perencanaan ruang rumah minimalis Solo Raya',
    target: 'studio',
  },
  {
    title: 'Cocokkan kontraktor terkurasi',
    desc: 'Telusuri 14 kontraktor Solo Raya secara terbuka lengkap dengan Skor Anti-Ndobol, peringkat persentil, dan riwayat proyek PBG/IMB.',
    ctaLabel: 'Jelajahi Direktori',
    image: '/images/hero-tropical-house.jpg',
    alt: 'Rumah tropis terverifikasi di Solo',
    target: 'discover',
  },
  {
    title: 'Audit penawaran baris demi baris',
    desc: 'Kurator kami menyetarakan 3 proposal kontraktor secara apples-to-apples untuk menandai item hilang dan indikasi downgrade besi SNI.',
    ctaLabel: 'Lihat Audit Penawaran',
    image: '/images/project-construction-before.jpg',
    alt: 'Inspeksi struktur lapangan',
    target: 'bids',
  },
  {
    title: 'Tetap kendali penuh via escrow',
    desc: 'Dana ditahan di rekening escrow dan hanya cair per tahap progres yang lulus inspeksi foto, dilengkapi retensi pemeliharaan 90 hari.',
    ctaLabel: 'Lihat Proteksi Escrow',
    image: '/images/project-cafe.jpg',
    alt: 'Hasil akhir bangunan komersial terverifikasi',
    target: 'workspace',
  },
];

export function HeroSection({
  onQuickSearch,
  onOpenStudio,
  onOpenBrief,
  onNavigateView,
  onInspectFeatured,
}: HeroSectionProps) {
  const [heroMode, setHeroMode] = useState<'quotes' | 'browse'>('quotes');
  const [category, setCategory] = useState<ProjectCategory | 'Semua'>('Semua');
  const [city, setCity] = useState<CityArea | 'Semua'>('Semua');
  const [budget, setBudget] = useState<BudgetFilterRange>('all');

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroMode === 'quotes') {
      onOpenStudio({
        category: category === 'Semua' ? undefined : category,
        city: city === 'Semua' ? undefined : city,
      });
    } else {
      onQuickSearch({ category, city, budget });
    }
  };

  return (
    <>
      {/* Top 28px Block Architectural Rail Spacer */}
      <div className="block-rail-frame hidden h-7 sm:block" aria-hidden="true" />

      {/* 1. Full-Bleed Editorial Hero (Block Renovation Photographic Stage + BuildZoom Dual-Mode Search) */}
      <section className="relative overflow-hidden border-y border-[#E8C5B5] bg-[#161B1A]">
        <img
          src="/images/hero-tropical-house.jpg"
          alt="Rumah Tropis 2 Lantai Banyuanyar Solo — Proyek Terverifikasi OraNdobol"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1715]/88 via-[#0F1715]/68 to-[#0F1715]/35" />

        {/* Subtle Inner Architectural Hairline Overlay Matching Block's Hero Frame */}
        <div className="relative mx-auto max-w-[1400px] border-x border-[#E8C5B5]/35 px-4 py-14 sm:px-9 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <h1 className="text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-6xl lg:text-[68px]">
              BANGUN RUMAH
              <br />
              BERBASIS
              <br />
              <span className="text-[#F4A27E]">BUKTI NYATA</span>
            </h1>

            <p className="mt-5 max-w-xl font-serif text-xl leading-snug text-[#F7F6F5]/95 sm:text-2xl">
              Temukan kontraktor Solo Raya yang benar-benar amanah, bedah celah RAB
              sebelum teken kontrak, dan lindungi dana lewat termin escrow.
            </p>

            {/* Primary & Secondary Editorial Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBrief}
                className="inline-flex items-center gap-2 rounded-lg bg-[#C86432] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#B05326]"
              >
                <span>Mulai Proyek Gratis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onInspectFeatured}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <span>Lihat Audit Banyuanyar (+0,7% RAB)</span>
              </button>
            </div>
          </div>

          {/* BuildZoom-style Dual-Mode Split Search Bar Anchored Cleanly in Hero */}
          <div className="mt-10 max-w-4xl">
            <div
              className="inline-flex items-center gap-6 px-1 text-xs font-bold tracking-[0.08em] uppercase"
              role="tablist"
              aria-label="Mode pencarian proyek"
            >
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === 'quotes'}
                onClick={() => setHeroMode('quotes')}
                className={cn(
                  'border-b-2 pb-2 transition-colors',
                  heroMode === 'quotes'
                    ? 'border-[#C86432] text-white'
                    : 'border-transparent text-white/70 hover:text-white',
                )}
              >
                Rencanakan &amp; Minta 3 RAB
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={heroMode === 'browse'}
                onClick={() => setHeroMode('browse')}
                className={cn(
                  'border-b-2 pb-2 transition-colors',
                  heroMode === 'browse'
                    ? 'border-[#C86432] text-white'
                    : 'border-transparent text-white/70 hover:text-white',
                )}
              >
                Jelajahi 14 Kontraktor Solo Raya
              </button>
            </div>

            <form
              onSubmit={handleHeroSubmit}
              className="mt-2 grid gap-0 overflow-hidden rounded-lg border border-white/20 bg-white shadow-xl md:grid-cols-12"
            >
              <label className="flex flex-col justify-center border-b border-[#EFEBE9] px-4 py-3 md:col-span-4 md:border-r md:border-b-0">
                <span className="text-[10px] font-bold tracking-wider text-[#586360] uppercase">
                  Kebutuhan Bangunan
                </span>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ProjectCategory | 'Semua')
                  }
                  className="mt-0.5 cursor-pointer bg-transparent text-sm font-semibold text-[#161B1A] focus:outline-none"
                >
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item === 'Semua' ? 'Semua Tipe Bangunan' : item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col justify-center border-b border-[#EFEBE9] px-4 py-3 md:col-span-3 md:border-r md:border-b-0">
                <span className="text-[10px] font-bold tracking-wider text-[#586360] uppercase">
                  Area Solo Raya
                </span>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as CityArea | 'Semua')}
                  className="mt-0.5 cursor-pointer bg-transparent text-sm font-semibold text-[#161B1A] focus:outline-none"
                >
                  {CITIES.map((item) => (
                    <option key={item} value={item}>
                      {item === 'Semua' ? '7 Kab/Kota Solo Raya' : item}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col justify-center border-b border-[#EFEBE9] px-4 py-3 md:col-span-3 md:border-r md:border-b-0">
                <span className="text-[10px] font-bold tracking-wider text-[#586360] uppercase">
                  Kisaran Anggaran
                </span>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value as BudgetFilterRange)}
                  className="mt-0.5 cursor-pointer bg-transparent text-sm font-semibold text-[#161B1A] focus:outline-none"
                >
                  <option value="all">Semua Anggaran</option>
                  <option value="under600">&lt; Rp 600 Juta</option>
                  <option value="600to1200">Rp 600 Jt – 1,2 M</option>
                  <option value="over1200">&gt; Rp 1,2 Miliar</option>
                </select>
              </label>

              <div className="flex items-center p-2 md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-full w-full items-center justify-center gap-1.5 rounded-md bg-[#0F2C26] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#174037]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>{heroMode === 'quotes' ? 'Hitung RAB' : 'Cari'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 2. Block Renovation Signature 4-Column Architectural Hairline Feature Strip */}
      <section className="border-b border-[#E8C5B5] bg-[#F7F6F5]">
        <div className="block-rail-frame">
          {/* Asymmetric Section Header Row */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8C5B5] px-5 py-10 sm:px-9 lg:flex-row lg:items-center">
            <h2 className="max-w-2xl text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Platform audit konstruksi &amp; kepastian RAB paling transparan di Solo Raya
            </h2>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('cara-kerja')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex shrink-0 self-start rounded-lg bg-[#DCD5CE] px-5 py-3 text-xs font-semibold text-[#161B1A] transition-colors hover:bg-[#CDC3B9] lg:self-auto"
            >
              Pelajari cara kerjanya
            </button>
          </div>

          {/* 4-Column Hairline Grid (No Heavy Cards, Pure Architectural 1px Dividers) */}
          <div className="grid divide-y divide-[#E8C5B5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {FOUR_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-[#161B1A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#586360]">
                    {pillar.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (pillar.target === 'discover') {
                        document
                          .getElementById('direktori')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        onNavigateView(pillar.target);
                      }
                    }}
                    className="mt-4 inline-block text-sm font-medium text-[#C86432] underline decoration-[#C86432]/60 underline-offset-4 transition-colors hover:text-[#B05326]"
                  >
                    {pillar.ctaLabel}
                  </button>
                </div>

                <div className="mt-7 overflow-hidden rounded-lg bg-[#EFEBE9]">
                  <img
                    src={pillar.image}
                    alt={pillar.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
