import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ShieldAlert,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getSoloRayaAreaStats } from '../data/forensics';
import type { CityArea } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRupiahShort } from '../utils/format';

interface SoloRayaAreaMapProps {
  selectedCity: CityArea | 'Semua';
  onFilterByCity: (city: CityArea) => void;
  onOpenContractorById: (contractorId: string) => void;
}

interface RegionShape {
  city: CityArea;
  shortName: string;
  path: string;
  labelX: number;
  labelY: number;
  pinX: number;
  pinY: number;
}

/**
 * Schematic geographic layout of the 7 Solo Raya regencies/cities:
 * Boyolali (NW), Sragen (NE), Klaten (SW), Surakarta (center),
 * Sukoharjo (S-center), Karanganyar (E), Wonogiri (far South).
 */
const SOLO_RAYA_SHAPES: RegionShape[] = [
  {
    city: 'Kab. Boyolali',
    shortName: 'Boyolali',
    path: 'M 42 54 L 178 36 L 222 108 L 166 156 L 62 146 Z',
    labelX: 122,
    labelY: 96,
    pinX: 158,
    pinY: 112,
  },
  {
    city: 'Kab. Sragen',
    shortName: 'Sragen',
    path: 'M 184 34 L 352 38 L 368 122 L 236 124 L 226 108 Z',
    labelX: 288,
    labelY: 78,
    pinX: 276,
    pinY: 98,
  },
  {
    city: 'Kota Surakarta (Solo)',
    shortName: 'Solo',
    path: 'M 174 128 L 230 126 L 234 168 L 176 170 Z',
    labelX: 204,
    labelY: 147,
    pinX: 204,
    pinY: 158,
  },
  {
    city: 'Kab. Karanganyar',
    shortName: 'Karanganyar',
    path: 'M 238 126 L 372 126 L 386 218 L 274 226 L 236 172 Z',
    labelX: 312,
    labelY: 170,
    pinX: 282,
    pinY: 184,
  },
  {
    city: 'Kab. Klaten',
    shortName: 'Klaten',
    path: 'M 48 152 L 170 162 L 166 254 L 68 258 L 36 206 Z',
    labelX: 106,
    labelY: 204,
    pinX: 128,
    pinY: 218,
  },
  {
    city: 'Kab. Sukoharjo',
    shortName: 'Sukoharjo',
    path: 'M 174 174 L 236 174 L 268 228 L 244 268 L 172 256 Z',
    labelX: 214,
    labelY: 214,
    pinX: 210,
    pinY: 230,
  },
  {
    city: 'Kab. Wonogiri',
    shortName: 'Wonogiri',
    path: 'M 176 262 L 248 272 L 280 232 L 384 224 L 366 334 L 204 342 L 166 300 Z',
    labelX: 276,
    labelY: 292,
    pinX: 244,
    pinY: 300,
  },
];

export function SoloRayaAreaMap({
  selectedCity,
  onFilterByCity,
  onOpenContractorById,
}: SoloRayaAreaMapProps) {
  const areaStats = useMemo(() => getSoloRayaAreaStats(), []);
  const [focusedCity, setFocusedCity] = useState<CityArea>(
    selectedCity === 'Semua' ? 'Kota Surakarta (Solo)' : selectedCity,
  );

  const activeStat =
    areaStats.find((a) => a.city === focusedCity) ?? areaStats[0];

  return (
    <section className="border-b border-[#E8C5B5] bg-white">
      <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
              Peta Audit &amp; Indeks Biaya Lokal Solo Raya
            </span>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Data proyek &amp; biaya wajar{' '}
              <strong className="font-bold">di sekitar lokasi Anda</strong>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#586360]">
              Terinspirasi dari <em>BuildZoom Permit Map</em>: klik salah satu wilayah
              Solo Raya untuk memeriksa rata-rata biaya bangun SNI per m², sebaran status
              kontraktor, dan catatan PBG terbaru.
            </p>
          </div>

          {/* Sharp 8px Area Quick Buttons */}
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Pilih wilayah Solo Raya"
          >
            {areaStats.map((stat) => {
              const active = stat.city === focusedCity;
              return (
                <button
                  key={stat.city}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFocusedCity(stat.city)}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                    active
                      ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                      : 'border-[#DCD5CE] bg-[#F7F6F5] text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]',
                  )}
                >
                  {stat.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Vector Schematic Map */}
          <div className="min-w-0 rounded-xl border border-[#DCD5CE] bg-[#F7F6F5] p-4 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCD5CE] pb-3 text-xs">
              <span className="font-bold text-[#0F2C26]">
                Peta Cakupan Eks-Karesidenan Surakarta (7 Wilayah)
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#586360]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0F2C26]" />
                  Wilayah Dipilih
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C86432]" />
                  Titik Audit
                </span>
              </div>
            </div>

            <div className="relative mt-4 flex items-center justify-center">
              <svg
                viewBox="0 0 420 365"
                className="h-auto w-full max-w-[500px] select-none"
                role="img"
                aria-label="Peta interaktif 7 kabupaten dan kota Solo Raya"
              >
                {SOLO_RAYA_SHAPES.map((region) => {
                  const stat = areaStats.find((s) => s.city === region.city);
                  const isSelected = region.city === focusedCity;
                  return (
                    <g
                      key={region.city}
                      role="button"
                      tabIndex={0}
                      aria-label={`${region.city}: ${stat?.totalContractors ?? 0} kontraktor terdata`}
                      aria-pressed={isSelected}
                      onClick={() => setFocusedCity(region.city)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFocusedCity(region.city);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <motion.path
                        d={region.path}
                        initial={false}
                        animate={{
                          fill: isSelected ? '#0F2C26' : '#EFEBE9',
                          stroke: isSelected ? '#C86432' : '#CDC3B9',
                        }}
                        transition={{ duration: 0.22 }}
                        strokeWidth={isSelected ? 2.5 : 1.5}
                        strokeLinejoin="round"
                        className="transition-opacity hover:opacity-90"
                      />

                      <text
                        x={region.labelX}
                        y={region.labelY}
                        textAnchor="middle"
                        className={cn(
                          'pointer-events-none text-[11px] font-bold',
                          isSelected ? 'fill-white' : 'fill-[#161B1A]',
                        )}
                      >
                        {region.shortName}
                      </text>

                      <circle
                        cx={region.pinX}
                        cy={region.pinY}
                        r={isSelected ? 10 : 8}
                        fill={isSelected ? '#C86432' : '#0D8A62'}
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                      <text
                        x={region.pinX}
                        y={region.pinY + 3.5}
                        textAnchor="middle"
                        className="pointer-events-none fill-white font-mono text-[9px] font-bold"
                      >
                        {stat?.totalContractors ?? 0}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Focused Region Audit Intelligence Panel */}
          <motion.div
            key={activeStat.city}
            initial={{ opacity: 0.75, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex min-w-0 flex-col justify-between rounded-xl border border-[#DCD5CE] bg-white p-6 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFEBE9] pb-4">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#0D8A62] uppercase">
                    Data Wilayah Aktif
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#161B1A]">
                    {activeStat.city}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#586360]">
                    {activeStat.auditedProjectsTotal} proyek bangunan tercatat &amp; diaudit
                  </p>
                </div>
                <div className="rounded-lg bg-[#EFEBE9] px-3.5 py-2 text-right">
                  <div className="text-[10px] font-semibold text-[#586360] uppercase">
                    Rata-Rata Wajar
                  </div>
                  <div className="font-mono text-sm font-extrabold text-[#0F2C26] tabular-nums">
                    {formatRupiahShort(activeStat.fairAvgPerM2)}/m²
                  </div>
                </div>
              </div>

              {/* Tier Distribution Counters */}
              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-lg border border-[#0D8A62]/20 bg-[#EAF3F0]/60 p-3">
                  <div className="font-mono text-lg font-extrabold text-[#0D8A62] tabular-nums">
                    {activeStat.unggulCount}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0F2C26]">Unggul</div>
                </div>
                <div className="rounded-lg border border-[#D97706]/25 bg-[#FFFBEB] p-3">
                  <div className="font-mono text-lg font-extrabold text-[#B45309] tabular-nums">
                    {activeStat.cukupCount}
                  </div>
                  <div className="text-[11px] font-semibold text-[#92400E]">Cukup</div>
                </div>
                <div className="rounded-lg border border-[#C23B3B]/25 bg-[#FDF2F2] p-3">
                  <div className="font-mono text-lg font-extrabold text-[#C23B3B] tabular-nums">
                    {activeStat.burukCount}
                  </div>
                  <div className="text-[11px] font-semibold text-[#991B1B]">Risiko</div>
                </div>
              </div>

              {/* Recent Audited Projects */}
              <div className="mt-5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                  <Building2 className="h-3.5 w-3.5 text-[#C86432]" aria-hidden="true" />
                  <span>Rekam Proyek &amp; PBG di {activeStat.shortName}</span>
                </div>

                <div className="mt-2.5 divide-y divide-[#EFEBE9] rounded-lg border border-[#DCD5CE]">
                  {activeStat.featuredProjects.map((proj) => (
                    <button
                      key={proj.contractorId}
                      type="button"
                      onClick={() => onOpenContractorById(proj.contractorId)}
                      className="flex w-full items-center justify-between gap-3 bg-white px-3.5 py-2.5 text-left transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-[#F7F6F5]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          {proj.qualityTier === 'buruk' ? (
                            <ShieldAlert
                              className="h-3.5 w-3.5 shrink-0 text-[#C23B3B]"
                              aria-hidden="true"
                            />
                          ) : (
                            <BadgeCheck
                              className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="truncate text-xs font-bold text-[#161B1A]">
                            {proj.projectName}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[11px] text-[#586360]">
                          {proj.contractorName} ·{' '}
                          <span className="font-mono">{proj.permitNo}</span>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-mono text-xs font-bold text-[#0F2C26] tabular-nums">
                          {formatRupiahShort(proj.valuationIdr)}
                        </div>
                        <span className="text-[10px] font-semibold text-[#C86432]">
                          Dossier →
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onFilterByCity(activeStat.city)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F2C26] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#174037]"
            >
              <span>Filter Direktori untuk {activeStat.shortName}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
