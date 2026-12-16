import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import { STOCK_PHOTOS } from '../data/stockPhotos';
import type { AppView, CityArea, ProjectCategory } from '../types/contractor';
import { cn } from '../utils/cn';

export type BudgetFilterRange = 'all' | 'under600' | '600to1200' | 'over1200';

interface HeroSectionProps {
  onQuickSearch: (filters: {
    category: ProjectCategory | 'Semua';
    city: CityArea | 'Semua';
    budget: BudgetFilterRange;
    query?: string;
  }) => void;
  onOpenStudio: (preset?: {
    category?: ProjectCategory;
    city?: CityArea;
  }) => void;
}

const SERVICE_SUGGESTIONS: Array<{
  label: string;
  category: ProjectCategory;
  hint: string;
}> = [
  {
    label: 'Bangun Rumah Tinggal',
    category: 'Rumah Tinggal',
    hint: 'Rumah 1 hingga 3 lantai SNI',
  },
  {
    label: 'Renovasi Rumah & Tambah Lantai',
    category: 'Renovasi',
    hint: 'Perombakan dapur, atap, atau struktur',
  },
  {
    label: 'Bangun Kafe & Resto',
    category: 'Kafe & Resto',
    hint: 'Ruang komersial & interior',
  },
  {
    label: 'Bangun Ruko & Kantor',
    category: 'Ruko & Kantor',
    hint: 'Gedung usaha bertingkat',
  },
  {
    label: 'Bangun Kos & Villa',
    category: 'Kos & Villa',
    hint: 'Properti sewa & hunian wisata',
  },
];

const CITIES: Array<CityArea | 'Semua'> = ['Semua', ...SOLO_RAYA_AREAS];

const FOUR_PILLARS: Array<{
  title: string;
  desc: string;
  ctaLabel: string;
  image: string;
  alt: string;
  target: 'studio' | 'directory' | 'bids' | 'workspace';
}> = [
  {
    title: 'Hitung RAB wajar di awal',
    desc: 'Atur luas bangunan, gaya arsitektur, dan 4 komponen material SNI untuk tahu harga pasar Solo Raya sebelum meminta penawaran.',
    ctaLabel: 'Buka Studio RAB',
    image: STOCK_PHOTOS.renovatedOpenKitchenLiving,
    alt: 'Perencanaan ruang rumah minimalis Solo Raya',
    target: 'studio',
  },
  {
    title: 'Pilih dari rekam jejak nyata',
    desc: 'Lihat skor audit lapangan, akurasi RAB masa lalu, dan catatan PBG tiap kontraktor Solo Raya secara terbuka.',
    ctaLabel: 'Buka Direktori',
    image: STOCK_PHOTOS.tropicalLuxuryHome,
    alt: 'Rumah tropis terverifikasi di Solo',
    target: 'directory',
  },
  {
    title: 'Bandingkan penawaran setara',
    desc: 'Kami merapikan 3 penawaran kontraktor ke format 8 paket kerja agar item yang hilang dan pengurangan spek besi langsung terlihat.',
    ctaLabel: 'Bandingkan 3 Penawaran',
    image: STOCK_PHOTOS.constructionConcreteFrame,
    alt: 'Inspeksi struktur lapangan',
    target: 'bids',
  },
  {
    title: 'Bayar hanya saat progres terbukti',
    desc: 'Dana disimpan di rekening escrow dan cair bertahap setelah foto lapangan lulus cek kurator, ditambah retensi 90 hari.',
    ctaLabel: 'Pelajari Skema Escrow',
    image: STOCK_PHOTOS.modernCafeWarm,
    alt: 'Hasil akhir bangunan komersial terverifikasi',
    target: 'workspace',
  },
];

function inferCategoryFromQuery(text: string): ProjectCategory | 'Semua' {
  const lower = text.trim().toLowerCase();
  if (!lower) return 'Semua';
  if (lower.includes('renov') || lower.includes('dapur') || lower.includes('atap') || lower.includes('kamar mandi')) {
    return 'Renovasi';
  }
  if (lower.includes('kafe') || lower.includes('cafe') || lower.includes('resto') || lower.includes('kopi')) {
    return 'Kafe & Resto';
  }
  if (lower.includes('ruko') || lower.includes('kantor') || lower.includes('toko')) {
    return 'Ruko & Kantor';
  }
  if (lower.includes('kos') || lower.includes('kost') || lower.includes('villa')) {
    return 'Kos & Villa';
  }
  if (lower.includes('rumah') || lower.includes('hunian') || lower.includes('tinggal')) {
    return 'Rumah Tinggal';
  }
  return 'Semua';
}

export function HeroSection({
  onQuickSearch,
  onOpenStudio,
}: HeroSectionProps) {
  const [heroMode, setHeroMode] = useState<'quotes' | 'browse'>('quotes');
  const [serviceText, setServiceText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | 'Semua'
  >('Semua');
  const [city, setCity] = useState<CityArea | 'Semua'>('Semua');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    const resolvedCategory =
      selectedCategory !== 'Semua'
        ? selectedCategory
        : inferCategoryFromQuery(serviceText);

    if (heroMode === 'quotes') {
      onOpenStudio({
        category: resolvedCategory === 'Semua' ? undefined : resolvedCategory,
        city: city === 'Semua' ? undefined : city,
      });
    } else {
      const customQuery =
        resolvedCategory === 'Semua' ? serviceText.trim() : '';
      onQuickSearch({
        category: resolvedCategory,
        city,
        budget: 'all',
        query: customQuery,
      });
    }
  };

  const handlePickSuggestion = (suggestion: (typeof SERVICE_SUGGESTIONS)[number]) => {
    setServiceText(suggestion.label);
    setSelectedCategory(suggestion.category);
    setShowSuggestions(false);
  };

  return (
    <section className="relative border-b border-[#EFEBE9] bg-white">
      {/* Airy BuildZoom White-Mist Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/images/project-minimalist-home.jpg"
          alt=""
          className="h-full w-full object-cover object-[center_58%] opacity-55 brightness-[1.08] contrast-[0.9] saturate-[0.82]"
        />
        {/* Vertical Mist Gradient: Pure White Upper Half Melting Smoothly Into Sunlit House */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.97) 26%, rgba(255,255,255,0.74) 50%, rgba(255,255,255,0.22) 78%, rgba(255,255,255,0.08) 100%)',
          }}
        />
        {/* Soft Horizontal Edge Feathering for Wide Screens */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/55 via-transparent to-white/55" />
      </div>

      {/* Centered BuildZoom Hero Content */}
      <div className="relative z-10 mx-auto max-w-[1040px] px-4 pt-20 pb-28 text-center sm:px-6 sm:pt-28 sm:pb-36 lg:pt-32 lg:pb-44">
        <h1 className="mx-auto max-w-4xl text-3xl font-normal tracking-tight text-[#252A29] sm:text-4xl lg:text-[38px] lg:leading-[1.2]">
          Temukan kontraktor terpercaya di Solo Raya, gratis
        </h1>

        {/* Centered Dual-Mode Underline Tabs */}
        <div
          className="mt-7 inline-flex items-center justify-center gap-8"
          role="tablist"
          aria-label="Mode pencarian OraNdobol"
        >
          <button
            type="button"
            role="tab"
            aria-selected={heroMode === 'quotes'}
            onClick={() => setHeroMode('quotes')}
            className={cn(
              'border-b-2 pb-2 text-[11px] font-bold tracking-[0.09em] uppercase transition-colors focus-visible:outline-none',
              heroMode === 'quotes'
                ? 'border-[#C86432] text-[#161B1A]'
                : 'border-transparent text-[#586360] hover:text-[#161B1A]',
            )}
          >
            Minta Penawaran
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={heroMode === 'browse'}
            onClick={() => setHeroMode('browse')}
            className={cn(
              'border-b-2 pb-2 text-[11px] font-bold tracking-[0.09em] uppercase transition-colors focus-visible:outline-none',
              heroMode === 'browse'
                ? 'border-[#C86432] text-[#161B1A]'
                : 'border-transparent text-[#586360] hover:text-[#161B1A]',
            )}
          >
            Jelajahi Kontraktor
          </button>
        </div>

        {/* Centered Crisp White Floating Search Box */}
        <form
          onSubmit={handleHeroSubmit}
          className="relative mx-auto mt-4 max-w-[740px] rounded-[4px] bg-white p-2.5 text-left shadow-[0_16px_42px_-12px_rgba(15,44,38,0.22),0_2px_10px_rgba(15,44,38,0.06)] sm:p-3"
        >
          <div className="grid gap-2 sm:grid-cols-12 sm:items-center sm:gap-0">
            {/* Left Service Input with Instant Solo Raya Suggestions */}
            <div className="relative sm:col-span-6 sm:border-r sm:border-[#E6E2DC]">
              <label htmlFor="hero-service-input" className="sr-only">
                Layanan bangunan yang dibutuhkan
              </label>
              <input
                id="hero-service-input"
                type="text"
                autoComplete="off"
                value={serviceText}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => {
                  window.setTimeout(() => setShowSuggestions(false), 150);
                }}
                onChange={(e) => {
                  setServiceText(e.target.value);
                  setSelectedCategory('Semua');
                }}
                placeholder={
                  heroMode === 'quotes'
                    ? 'Layanan apa yang Anda butuhkan?'
                    : 'Cari tipe proyek atau nama kontraktor...'
                }
                className="h-11 w-full bg-transparent px-3.5 text-sm text-[#161B1A] placeholder:text-[#8A9290] focus:outline-none"
              />

              {showSuggestions && (
                <div
                  role="listbox"
                  aria-label="Pilihan layanan Solo Raya"
                  className="absolute top-full right-0 left-0 z-30 mt-3 overflow-hidden rounded-md border border-[#EFEBE9] bg-white py-1.5 shadow-[0_18px_40px_-14px_rgba(15,44,38,0.24)]"
                >
                  {SERVICE_SUGGESTIONS.map((item) => (
                    <button
                      key={item.category}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handlePickSuggestion(item);
                      }}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-[#F7F6F5]"
                    >
                      <span className="font-medium text-[#161B1A]">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-[#586360]">
                        {item.hint}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Middle Solo Raya Area Selector */}
            <div className="border-t border-[#EFEBE9] pt-1 sm:col-span-3 sm:border-t-0 sm:pt-0">
              <label htmlFor="hero-city-select" className="sr-only">
                Wilayah Solo Raya
              </label>
              <select
                id="hero-city-select"
                value={city}
                onChange={(e) => setCity(e.target.value as CityArea | 'Semua')}
                className={cn(
                  'h-11 w-full cursor-pointer bg-transparent px-3.5 text-sm focus:outline-none',
                  city === 'Semua'
                    ? 'text-[#8A9290]'
                    : 'font-medium text-[#161B1A]',
                )}
              >
                {CITIES.map((item) => (
                  <option key={item} value={item} className="text-[#161B1A]">
                    {item === 'Semua' ? 'Area Solo Raya' : item}
                  </option>
                ))}
              </select>
            </div>

            {/* Right Terracotta Primary Action Button */}
            <div className="sm:col-span-3 sm:pl-2.5">
              <button
                type="submit"
                className="h-11 w-full rounded-[4px] bg-[#C86432] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B05326] focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
              >
                {heroMode === 'quotes' ? 'Mulai Sekarang' : 'Cari Kontraktor'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* BuildZoom Floating Circular Down-Chevron Straddling Bottom Edge */}
      <button
        type="button"
        onClick={() =>
          document
            .getElementById('cara-kerja')
            ?.scrollIntoView({ behavior: 'smooth' })
        }
        aria-label="Gulir ke Cara Kerja OraNdobol"
        className="absolute bottom-0 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-[#EFEBE9] bg-white text-[#586360] shadow-[0_6px_18px_-4px_rgba(15,44,38,0.22)] transition-all hover:text-[#C86432] focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
      >
        <ChevronDown className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </section>
  );
}

export function FourPillarsStrip({
  onNavigateView,
}: {
  onNavigateView: (view: AppView) => void;
}) {
  return (
    <section className="border-b border-[#E8C5B5] bg-[#F7F6F5]">
      <div className="block-rail-frame">
        {/* Asymmetric Section Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8C5B5] px-5 py-10 sm:px-9 lg:flex-row lg:items-center">
          <h2 className="max-w-2xl text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
            Satu alur kerja untuk menjaga mutu bangunan dan anggaran di Solo Raya
          </h2>
          <button
            type="button"
            onClick={() => onNavigateView('directory')}
            className="inline-flex shrink-0 self-start rounded-lg bg-[#DCD5CE] px-5 py-3 text-xs font-semibold text-[#161B1A] transition-colors hover:bg-[#CDC3B9] lg:self-auto"
          >
            Lihat seluruh 14 kontraktor
          </button>
        </div>

        {/* 4-Column Hairline Grid (Pure Architectural 1px Dividers) */}
        <div className="grid divide-y divide-[#E8C5B5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {FOUR_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <h3 className="text-lg leading-snug font-semibold text-[#161B1A]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360]">
                  {pillar.desc}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateView(pillar.target)}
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
  );
}
