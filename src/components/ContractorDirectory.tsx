import {
  ArrowUpDown,
  BadgeCheck,
  MinusCircle,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type {
  CityArea,
  Contractor,
  ProjectCategory,
  QualityTier,
} from '../types/contractor';
import type { BudgetFilterRange } from './HeroSection';
import { ContractorCard } from './ContractorCard';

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
    <section
      id="direktori"
      className="border-y border-[#E6E2D8] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D8A62]/25 bg-[#EAF3F0] px-3 py-1 text-xs font-bold text-[#0F2C26]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0D8A62]" />
              Direktori Audit Kontraktor Solo Raya
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#161B1A] sm:text-4xl">
              Kenali Mana yang{' '}
              <span className="font-serif font-normal italic text-[#C86432]">
                Unggul, B Aja, atau Nakal
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#586360] sm:text-base">
              Data dummy {tierCounts.all} kontraktor se-Solo Raya ditampilkan apa adanya—dari
              yang presisi RAB, standar biasa saja, sampai yang bermasalah—agar Anda bisa
              membandingkan langsung sebelum menentukan pilihan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onComparePresetTiers}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C86432] bg-[#FDF1EB] px-4 py-2.5 text-xs font-bold text-[#B05326] transition-colors hover:bg-[#fae4d8]"
            >
              <Scale className="h-4 w-4 text-[#C86432]" />
              <span>Demo Bandingkan: Bagus vs B Aja vs Jelek</span>
            </button>

            <div className="font-mono text-xs font-semibold text-[#586360]">
              Menampilkan{' '}
              <span className="text-[#0F2C26]">{contractors.length}</span> dari{' '}
              {tierCounts.all}
            </div>
          </div>
        </div>

        {/* Quality Tier Tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter tingkat kualitas kontraktor"
        >
          <button
            type="button"
            onClick={() => onTierChange('Semua')}
            aria-pressed={selectedTier === 'Semua'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-colors ${
              selectedTier === 'Semua'
                ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                : 'border-[#E6E2D8] bg-[#F8F7F4] text-[#161B1A] hover:border-[#0F2C26]'
            }`}
          >
            <span>Semua Status</span>
            <span className="font-mono opacity-80">({tierCounts.all})</span>
          </button>

          <button
            type="button"
            onClick={() => onTierChange('unggul')}
            aria-pressed={selectedTier === 'unggul'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-colors ${
              selectedTier === 'unggul'
                ? 'border-[#0D8A62] bg-[#0D8A62] text-white'
                : 'border-[#0D8A62]/30 bg-[#EAF3F0] text-[#0F2C26] hover:border-[#0D8A62]'
            }`}
          >
            <BadgeCheck className="h-3.5 w-3.5" />
            <span>Sangat Bagus / Unggul</span>
            <span className="font-mono opacity-85">({tierCounts.unggul})</span>
          </button>

          <button
            type="button"
            onClick={() => onTierChange('cukup')}
            aria-pressed={selectedTier === 'cukup'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-colors ${
              selectedTier === 'cukup'
                ? 'border-[#D97706] bg-[#D97706] text-white'
                : 'border-[#D97706]/30 bg-[#FFFBEB] text-[#92400E] hover:border-[#D97706]'
            }`}
          >
            <MinusCircle className="h-3.5 w-3.5" />
            <span>Cukup / B Aja</span>
            <span className="font-mono opacity-85">({tierCounts.cukup})</span>
          </button>

          <button
            type="button"
            onClick={() => onTierChange('buruk')}
            aria-pressed={selectedTier === 'buruk'}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-colors ${
              selectedTier === 'buruk'
                ? 'border-[#C23B3B] bg-[#C23B3B] text-white'
                : 'border-[#C23B3B]/30 bg-[#FDF2F2] text-[#C23B3B] hover:border-[#C23B3B]'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Jelek / Risiko Ndobol</span>
            <span className="font-mono opacity-85">({tierCounts.buruk})</span>
          </button>
        </div>

        {/* Filter Controls Box */}
        <div className="mt-4 rounded-3xl border border-[#E6E2D8] bg-[#F8F7F4] p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            {/* Search Input */}
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#586360]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari nama PT/CV, kecamatan, atau ID..."
                className="w-full rounded-xl border border-[#E6E2D8] bg-white py-2.5 pr-4 pl-10 text-sm text-[#161B1A] placeholder:text-[#586360]/70 focus:border-[#0F2C26] focus:outline-none"
              />
            </div>

            {/* Area Dropdown */}
            <div className="md:col-span-3">
              <select
                value={selectedCity}
                onChange={(e) =>
                  onCityChange(e.target.value as CityArea | 'Semua')
                }
                aria-label="Filter berdasarkan area Solo Raya"
                className="w-full cursor-pointer rounded-xl border border-[#E6E2D8] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'Semua' ? 'Semua Area Solo Raya' : c}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget Dropdown */}
            <div className="md:col-span-2">
              <select
                value={selectedBudget}
                onChange={(e) =>
                  onBudgetChange(e.target.value as BudgetFilterRange)
                }
                aria-label="Filter berdasarkan kisaran anggaran"
                className="w-full cursor-pointer rounded-xl border border-[#E6E2D8] bg-white px-3 py-2.5 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                {(Object.keys(BUDGET_LABELS) as BudgetFilterRange[]).map((key) => (
                  <option key={key} value={key}>
                    {key === 'all' ? 'Semua Budget' : BUDGET_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Selector */}
            <div className="relative md:col-span-3">
              <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#586360]" />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Urutkan kontraktor"
                className="w-full cursor-pointer rounded-xl border border-[#E6E2D8] bg-white py-2.5 pr-3 pl-8 text-sm font-semibold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
              >
                <option value="score">Skor Anti-Ndobol Tertinggi</option>
                <option value="score_asc">Skor Terendah (Risiko Ndobol)</option>
                <option value="rab">Akurasi RAB Tertinggi</option>
                <option value="ontime">Tepat Waktu Tertinggi</option>
                <option value="price">Harga/m² Terendah</option>
              </select>
            </div>
          </div>

          {/* Category Pills & Quick Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2D8] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onCategoryChange(cat)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#0F2C26] text-white'
                        : 'border border-[#E6E2D8] bg-white text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleLongWarranty}
                aria-pressed={onlyLongWarranty}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  onlyLongWarranty
                    ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                    : 'border-[#E6E2D8] bg-white text-[#586360] hover:text-[#161B1A]'
                }`}
              >
                Garansi Struktur ≥ 5 Thn
              </button>

              <button
                type="button"
                onClick={onToggleAvailableNow}
                aria-pressed={onlyAvailableNow}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  onlyAvailableNow
                    ? 'border-[#C86432] bg-[#FDF1EB] text-[#C86432]'
                    : 'border-[#E6E2D8] bg-white text-[#586360] hover:text-[#161B1A]'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Tersedia Bulan Ini
                </span>
              </button>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-[#C86432] hover:bg-[#FDF1EB]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Filter
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Compare limit notice */}
        {compareNotice && (
          <div
            role="status"
            className="mt-4 rounded-2xl border border-[#C86432]/30 bg-[#FDF1EB] px-4 py-2.5 text-xs font-semibold text-[#B05326]"
          >
            {compareNotice}
          </div>
        )}

        {/* Grid or Empty State */}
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
          <div className="mt-8 rounded-3xl border border-dashed border-[#E6E2D8] bg-[#F8F7F4] p-12 text-center">
            <h3 className="text-lg font-bold text-[#161B1A]">
              Belum ada kontraktor Solo Raya yang cocok dengan kombinasi filter ini
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-[#586360]">
              Coba perluas area kabupaten/kota atau reset status filter untuk melihat
              seluruh 14 kontraktor Solo Raya.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0F2C26] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#174037]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Tampilkan Semua Kontraktor</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
