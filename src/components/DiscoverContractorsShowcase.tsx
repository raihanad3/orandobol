import { useMemo, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CONTRACTORS } from '../data/contractors';
import type { Contractor, ProjectCategory } from '../types/contractor';
import { cn } from '../utils/cn';

interface DiscoverContractorsShowcaseProps {
  onSelectContractor: (contractor: Contractor) => void;
  onOpenFullDirectory: (category?: ProjectCategory) => void;
}

const DISCOVER_CATEGORIES: ProjectCategory[] = [
  'Rumah Tinggal',
  'Kafe & Resto',
  'Ruko & Kantor',
  'Kos & Villa',
  'Renovasi',
];

export function DiscoverContractorsShowcase({
  onSelectContractor,
  onOpenFullDirectory,
}: DiscoverContractorsShowcaseProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Rumah Tinggal');

  // Show up to 6 curated contractors matching the selected category (clean BuildZoom Discover rhythm)
  const visibleContractors = useMemo(() => {
    const matching = CONTRACTORS.filter(
      (c) =>
        c.qualityTier !== 'buruk' && c.specialties.includes(selectedCategory),
    ).sort((a, b) => b.antiNdobolScore - a.antiNdobolScore);

    if (matching.length >= 6) return matching.slice(0, 6);

    const others = CONTRACTORS.filter(
      (c) =>
        c.qualityTier !== 'buruk' && !matching.some((item) => item.id === c.id),
    ).sort((a, b) => b.antiNdobolScore - a.antiNdobolScore);

    return [...matching, ...others].slice(0, 6);
  }, [selectedCategory]);

  return (
    <section
      id="jelajahi-kontraktor"
      className="border-b border-[#E8C5B5] bg-white"
    >
      <div className="block-rail-frame px-4 py-16 sm:px-9 sm:py-20">
        {/* Clean Centered BuildZoom Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
            <strong className="font-bold">Jelajahi</strong> kontraktor OraNdobol
          </h2>
        </div>

        {/* Centered Floating Category Tabs Matching BuildZoom Discover */}
        <div
          className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4"
          role="tablist"
          aria-label="Pilih kategori kontraktor"
        >
          {DISCOVER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-md px-5 py-2.5 text-xs font-medium transition-all duration-200 sm:px-6',
                  active
                    ? 'bg-[#C86432] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(200,100,50,0.48)]'
                    : 'bg-white text-[#586360] shadow-[0_2px_12px_-3px_rgba(15,44,38,0.1)] hover:-translate-y-0.5 hover:text-[#161B1A] hover:shadow-[0_6px_16px_-4px_rgba(15,44,38,0.14)]',
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Serene 3-Column Edge-to-Edge Editorial Cards (No Badge Clutter) */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleContractors.map((contractor) => (
            <button
              key={contractor.id}
              type="button"
              onClick={() => onSelectContractor(contractor)}
              className="group flex flex-col overflow-hidden rounded-md bg-white text-left shadow-[0_8px_28px_-10px_rgba(15,44,38,0.15)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_38px_-12px_rgba(15,44,38,0.22)] focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFEBE9]">
                <img
                  src={contractor.coverImage}
                  alt={contractor.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#8B928F] uppercase">
                  Kontraktor · Skor {contractor.antiNdobolScore}
                </span>

                <h3 className="mt-1.5 text-base leading-snug font-bold text-[#161B1A] transition-colors group-hover:text-[#C86432]">
                  {contractor.name}
                </h3>

                <p className="mt-3 line-clamp-4 flex-1 text-xs leading-relaxed text-[#586360]">
                  {contractor.summary}
                </p>

                <div className="mt-5 flex items-center gap-1.5 text-xs text-[#8B928F]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{contractor.headquarters}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Clean Bridge to Dedicated Directory & Comparison Page */}
        <div className="mt-11 text-center">
          <button
            type="button"
            onClick={() => onOpenFullDirectory(selectedCategory)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] px-6 py-3 text-xs font-semibold text-[#161B1A] transition-colors hover:border-[#0F2C26] hover:bg-white"
          >
            <span>Lihat &amp; Bandingkan Seluruh 14 Kontraktor Solo Raya</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#C86432]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
