import {
  ArrowUpDown,
  BadgeCheck,
  MinusCircle,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type {
  CityArea,
  Contractor,
  ProjectCategory,
  QualityTier,
} from '../types/contractor';
import { cn } from '../utils/cn';
import type { BudgetFilterRange } from './HeroSection';
import { ContractorCard } from './ContractorCard';
import { InfoTooltip } from './ui/InfoTooltip';

export type SortOption = 'score' | 'score_asc' | 'rab' | 'ontime' | 'price';

interface ContractorDirectoryProps {
  contractors: Contractor[];
  tierCounts: {
    all: number;
    unggul: number;
    cukup: number;
    buruk: number;
  };
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTier: QualityTier | 'Semua';
  onTierChange: (value: QualityTier | 'Semua') => void;
  selectedCategory: ProjectCategory | 'Semua';
  onCategoryChange: (value: ProjectCategory | 'Semua') => void;
  selectedCity: CityArea | 'Semua';
  onCityChange: (value: CityArea | 'Semua') => void;
  selectedBudget: BudgetFilterRange;
  onBudgetChange: (value: BudgetFilterRange) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onlyLongWarranty: boolean;
  onToggleLongWarranty: () => void;
  onlyAvailableNow: boolean;
  onToggleAvailableNow: () => void;
  onResetFilters: () => void;
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onComparePresetTiers: () => void;
  onOpenBidLeveling: () => void;
  onSelectContractor: (contractor: Contractor) => void;
  compareNotice: string | null;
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

const BUDGET_LABELS: Record<BudgetFilterRange, string> = {
  all: 'Semua Anggaran',
  under600: '< Rp 600 Jt (Ekonomis / Renovasi)',
  '600to1200': 'Rp 600 Jt – 1,2 M',
  over1200: '> Rp 1,2 M (Menengah–Premium)',
};

export function ContractorDirectory({
  contractors,
  tierCounts,
  searchQuery,
  onSearchChange,
  selectedTier,
  onTierChange,
  selectedCategory,
  onCategoryChange,
  selectedCity,
  onCityChange,
  selectedBudget,
  onBudgetChange,
  sortBy,
  onSortChange,
  onlyLongWarranty,
  onToggleLongWarranty,
  onlyAvailableNow,
  onToggleAvailableNow,
  onResetFilters,
  compareIds,
  onToggleCompare,
  onComparePresetTiers,
  onOpenBidLeveling,
  onSelectContractor,
  compareNotice,
}: ContractorDirectoryProps) {
  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedTier !== 'Semua' ||
    selectedCategory !== 'Semua' ||
    selectedCity !== 'Semua' ||
    selectedBudget !== 'all' ||
    onlyLongWarranty ||
    onlyAvailableNow;

  return (
    <div id="direktori" className="bg-[#F7F6F5]">
      {/* Standalone Directory & Comparison Page Header */}
      <section className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                <span>Direktori &amp; Bandingkan Kontraktor Solo Raya</span>
                <InfoTooltip
                  label="Cara kerja Skor Anti-Ndobol"
                  content="Skor Anti-Ndobol (0-100) merangkum 5 aspek audit lapangan: akurasi RAB, ketepatan jadwal, kesesuaian merek material SNI, kerapian finishing, dan komunikasi. Patokan aman kami dimulai dari skor 85 ke atas."
                />
              </div>
              <h1 className="mt-2 text-3xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
                Filter &amp; bandingkan{' '}
                <strong className="font-bold">
                  {tierCounts.all} kontraktor Solo Raya
                </strong>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#586360]">
                Pilih hingga 4 kontraktor untuk dibandingkan secara berdampingan, atau
                saring berdasarkan wilayah kabupaten/kota, kategori bangunan, kisaran
                anggaran, dan status hasil audit lapangan.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenBidLeveling}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2C26] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#174037]"
              >
                <Scale className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                <span>Bandingkan 3 Penawaran RAB</span>
              </button>
              <button
                type="button"
                onClick={onComparePresetTiers}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#DCD5CE] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[#161B1A] transition-colors hover:bg-[#CDC3B9]"
              >
                <span>Bandingkan 3 Tier</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E8C5B5]">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          {/* Category Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter kategori bangunan"
          >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={cn(
                  'rounded-lg border px-4 py-2 text-xs font-semibold transition-all',
                  active
                    ? 'border-[#C86432] bg-[#C86432] text-white shadow-xs'
                    : 'border-[#DCD5CE] bg-white text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]',
                )}
              >
                {cat === 'Semua' ? 'Semua Tipe' : cat}
              </button>
            );
          })}
        </div>

        {/* Clean Warm-Stone Filter Bar */}
        <div className="mt-7 rounded-xl border border-[#DCD5CE] bg-[#EFEBE9]/70 p-4 sm:p-5">
          {/* Quality Tier Strip + Direct Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD5CE] pb-4">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter tingkat kualitas kontraktor"
            >
              <button
                type="button"
                onClick={() => onTierChange('Semua')}
                aria-pressed={selectedTier === 'Semua'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  selectedTier === 'Semua'
                    ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                    : 'border-[#DCD5CE] bg-white text-[#161B1A] hover:border-[#0F2C26]',
                )}
              >
                <span>Semua</span>
                <span className="font-mono opacity-80">({tierCounts.all})</span>
              </button>

              <button
                type="button"
                onClick={() => onTierChange('unggul')}
                aria-pressed={selectedTier === 'unggul'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  selectedTier === 'unggul'
                    ? 'border-[#0D8A62] bg-[#0D8A62] text-white'
                    : 'border-[#0D8A62]/30 bg-white text-[#0F2C26] hover:border-[#0D8A62]',
                )}
              >
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Unggul</span>
                <span className="font-mono opacity-80">({tierCounts.unggul})</span>
              </button>

              <button
                type="button"
                onClick={() => onTierChange('cukup')}
                aria-pressed={selectedTier === 'cukup'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  selectedTier === 'cukup'
                    ? 'border-[#D97706] bg-[#D97706] text-white'
                    : 'border-[#D97706]/30 bg-white text-[#92400E] hover:border-[#D97706]',
                )}
              >
                <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cukup / B Aja</span>
                <span className="font-mono opacity-80">({tierCounts.cukup})</span>
              </button>

              <button
                type="button"
                onClick={() => onTierChange('buruk')}
                aria-pressed={selectedTier === 'buruk'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  selectedTier === 'buruk'
                    ? 'border-[#C23B3B] bg-[#C23B3B] text-white'
                    : 'border-[#C23B3B]/30 bg-white text-[#C23B3B] hover:border-[#C23B3B]',
                )}
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Risiko Ndobol</span>
                <span className="font-mono opacity-80">({tierCounts.buruk})</span>
              </button>
            </div>

            <div className="font-mono text-xs font-semibold text-[#586360] tabular-nums">
              Menampilkan <span className="text-[#0F2C26]">{contractors.length}</span> dari{' '}
              {tierCounts.all} kontraktor
            </div>
          </div>

          {/* Search & Dropdowns Row */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#586360]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari nama PT/CV, kecamatan, atau ID..."
                className="w-full rounded-lg border border-[#DCD5CE] bg-white py-2.5 pr-4 pl-10 text-sm text-[#161B1A] placeholder:text-[#586360]/70 focus:border-[#0F2C26] focus:outline-none"
              />
            </div>

            <div>
              <select
                value={selectedCity}
                onChange={(e) =>
                  onCityChange(e.target.value as CityArea | 'Semua')
                }
                aria-label="Filter berdasarkan area Solo Raya"
                className="w-full cursor-pointer rounded-lg border border-[#DCD5CE] bg-white px-3.5 py-2.5 text-sm font-medium text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'Semua' ? 'Semua Area Solo Raya' : c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={selectedBudget}
                onChange={(e) =>
                  onBudgetChange(e.target.value as BudgetFilterRange)
                }
                aria-label="Filter berdasarkan kisaran anggaran"
                className="w-full cursor-pointer rounded-lg border border-[#DCD5CE] bg-white px-3.5 py-2.5 text-sm font-medium text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                {(Object.keys(BUDGET_LABELS) as BudgetFilterRange[]).map((key) => (
                  <option key={key} value={key}>
                    {key === 'all' ? 'Semua Budget' : BUDGET_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <ArrowUpDown
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#586360]"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Urutkan kontraktor"
                className="w-full cursor-pointer rounded-lg border border-[#DCD5CE] bg-white py-2.5 pr-3 pl-8 text-sm font-medium text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                <option value="score">Skor Anti-Ndobol Tertinggi</option>
                <option value="score_asc">Skor Terendah (Risiko Ndobol)</option>
                <option value="rab">Akurasi RAB Tertinggi</option>
                <option value="ontime">Tepat Waktu Tertinggi</option>
                <option value="price">Harga/m² Terendah</option>
              </select>
            </div>
          </div>

          {/* Secondary Quick Toggles + Count */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleLongWarranty}
                aria-pressed={onlyLongWarranty}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  onlyLongWarranty
                    ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                    : 'border-[#DCD5CE] bg-white text-[#586360] hover:text-[#161B1A]',
                )}
              >
                Garansi Struktur ≥ 5 Thn
              </button>

              <button
                type="button"
                onClick={onToggleAvailableNow}
                aria-pressed={onlyAvailableNow}
                className={cn(
                  'inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  onlyAvailableNow
                    ? 'border-[#C86432] bg-[#FDF1EB] text-[#C86432]'
                    : 'border-[#DCD5CE] bg-white text-[#586360] hover:text-[#161B1A]',
                )}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>Tersedia Bulan Ini</span>
              </button>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#C86432] hover:bg-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {compareNotice && (
          <div
            role="status"
            className="mt-4 rounded-lg border border-[#C86432]/30 bg-[#FDF1EB] px-4 py-2.5 text-xs font-semibold text-[#B05326]"
          >
            {compareNotice}
          </div>
        )}

        {/* 3-Column BuildZoom Clean Card Grid */}
        {contractors.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contractors.map((contractor) => (
              <ContractorCard
                key={contractor.id}
                contractor={contractor}
                isCompared={compareIds.includes(contractor.id)}
                onToggleCompare={onToggleCompare}
                onSelectContractor={onSelectContractor}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-[#DCD5CE] bg-white p-12 text-center">
            <h3 className="text-lg font-bold text-[#161B1A]">
              Belum ada kontraktor Solo Raya yang cocok dengan kombinasi filter ini
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#586360]">
              Coba perluas area kabupaten/kota atau reset status filter untuk melihat
              seluruh {tierCounts.all} kontraktor Solo Raya.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0F2C26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#174037]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Tampilkan Semua Kontraktor</span>
            </button>
          </div>
        )}
        </div>
      </section>
    </div>
  );
}
