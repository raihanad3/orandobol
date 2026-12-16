import {
  AlertTriangle,
  ArrowUpRight,
  Check,
  MapPin,
  Scale,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { CONTRACTOR_FORENSICS } from '../data/forensics';
import type { Contractor } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRupiahShort } from '../utils/format';

interface ContractorCardProps {
  contractor: Contractor;
  isCompared: boolean;
  onToggleCompare: (id: string) => void;
  onSelectContractor: (contractor: Contractor) => void;
}

export function ContractorCard({
  contractor,
  isCompared,
  onToggleCompare,
  onSelectContractor,
}: ContractorCardProps) {
  const forensics = CONTRACTOR_FORENSICS[contractor.id];
  const isUnggul = contractor.qualityTier === 'unggul';
  const isCukup = contractor.qualityTier === 'cukup';
  const isBuruk = contractor.qualityTier === 'buruk';

  const scoreAccentColor = isBuruk
    ? '#C23B3B'
    : isCukup
      ? '#D97706'
      : '#0D8A62';

  const statusKicker = isBuruk
    ? `WASPADA · ${contractor.disputeCount} SENGKETA`
    : isCukup
      ? 'KUALITAS CUKUP · B AJA'
      : `KONTRAKTOR UNGGUL · ${forensics?.topPercentLabel ?? 'TERAUDIT'}`;

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(15,44,38,0.16)]',
        isBuruk
          ? 'border-[#C23B3B]/45'
          : isCukup
            ? 'border-[#D97706]/35'
            : 'border-[#DCD5CE]',
      )}
    >
      {/* Crisp Edge-to-Edge Cover Photo (BuildZoom Clean Discipline: ZERO Floating Badges on Photo) */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EFEBE9]">
        <img
          src={contractor.coverImage}
          alt={`Portofolio ${contractor.name}`}
          className={cn(
            'h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]',
            isBuruk && 'grayscale-[30%]',
          )}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Top Kicker + BuildZoom Score Box Below Photo */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span
              className={cn(
                'block font-mono text-[10px] font-bold tracking-[0.12em] uppercase',
                isBuruk
                  ? 'text-[#C23B3B]'
                  : isCukup
                    ? 'text-[#B45309]'
                    : 'text-[#0D8A62]',
              )}
            >
              {statusKicker}
            </span>
            <h3 className="mt-1 text-lg font-bold leading-snug text-[#161B1A]">
              {contractor.name}
            </h3>
          </div>

          <div
            className={cn(
              'flex shrink-0 flex-col items-center rounded-lg px-2.5 py-1.5 text-white',
              isBuruk
                ? 'bg-[#C23B3B]'
                : isCukup
                  ? 'bg-[#B45309]'
                  : 'bg-[#0F2C26]',
            )}
            title="Skor Anti-Ndobol (0-100)"
          >
            <span className="font-mono text-sm leading-none font-extrabold tabular-nums">
              {contractor.antiNdobolScore}
            </span>
            <span className="mt-0.5 text-[9px] font-semibold tracking-wider opacity-80 uppercase">
              Skor
            </span>
          </div>
        </div>

        {/* Hairline Percentile Progress Bar with 85-Point Safe Threshold Tick */}
        <div className="relative mt-3 h-1 w-full overflow-hidden rounded-full bg-[#EFEBE9]">
          <div
            style={{
              width: `${contractor.antiNdobolScore}%`,
              backgroundColor: scoreAccentColor,
            }}
            className="h-full rounded-full transition-all duration-300"
          />
          <span
            style={{ left: '85%' }}
            title="Batas skor direkomendasikan (85)"
            className="absolute inset-y-0 w-0.5 bg-[#161B1A]/45"
          />
        </div>

        {/* Calm Editorial Description */}
        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#586360]">
          {contractor.tagline}
        </p>

        {/* Concise Curator Note */}
        <div
          className={cn(
            'mt-3 rounded-lg border px-3 py-2 text-[11px] leading-relaxed',
            isBuruk
              ? 'border-[#C23B3B]/25 bg-[#FDF2F2] text-[#991B1B]'
              : isCukup
                ? 'border-[#D97706]/25 bg-[#FFFBEB] text-[#92400E]'
                : 'border-[#EFEBE9] bg-[#F7F6F5] text-[#161B1A]',
          )}
        >
          <span className="font-bold">
            {isBuruk
              ? 'Temuan Audit: '
              : isCukup
                ? 'Catatan Kurator: '
                : 'Audit Kurator: '}
          </span>
          <span className="line-clamp-2">{contractor.auditNote}</span>
        </div>

        {/* 3 Hairline-Divided Tabular KPIs */}
        <div className="mt-4 grid grid-cols-3 divide-x divide-[#EFEBE9] border-y border-[#EFEBE9] py-2.5 text-center">
          <div className="px-1">
            <div
              className={cn(
                'font-mono text-xs font-extrabold tabular-nums',
                isBuruk
                  ? 'text-[#C23B3B]'
                  : isCukup
                    ? 'text-[#B45309]'
                    : 'text-[#0D8A62]',
              )}
            >
              {contractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[#586360]">
              Akurasi RAB
            </div>
          </div>
          <div className="px-1">
            <div
              className={cn(
                'font-mono text-xs font-extrabold tabular-nums',
                isBuruk
                  ? 'text-[#C23B3B]'
                  : isCukup
                    ? 'text-[#B45309]'
                    : 'text-[#161B1A]',
              )}
            >
              {contractor.onTimePct}%
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[#586360]">
              Tepat Waktu
            </div>
          </div>
          <div className="px-1">
            <div className="inline-flex items-center gap-0.5 font-mono text-xs font-extrabold text-[#161B1A] tabular-nums">
              <Star
                className={cn(
                  'h-3 w-3',
                  isBuruk
                    ? 'fill-[#C23B3B] text-[#C23B3B]'
                    : isCukup
                      ? 'fill-[#D97706] text-[#D97706]'
                      : 'fill-[#C86432] text-[#C86432]',
                )}
                aria-hidden="true"
              />
              <span>{contractor.rating.toFixed(1)}</span>
            </div>
            <div className="mt-0.5 text-[10px] font-medium text-[#586360]">
              {contractor.verifiedProjectsCount} Proyek
            </div>
          </div>
        </div>

        {/* Location & Price per m² */}
        <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 truncate text-[#586360]">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[#C86432]"
              aria-hidden="true"
            />
            <span className="truncate">{contractor.headquarters}</span>
          </span>
          {contractor.warrantyYears > 0 ? (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-semibold text-[#0F2C26]">
              <ShieldCheck
                className={cn(
                  'h-3.5 w-3.5',
                  isUnggul ? 'text-[#0D8A62]' : 'text-[#D97706]',
                )}
                aria-hidden="true"
              />
              {contractor.warrantyYears} Thn
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-bold text-[#C23B3B]">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              0 Garansi
            </span>
          )}
        </div>

        <div className="mt-1.5 flex items-baseline justify-between gap-2">
          <span
            className={cn(
              'font-mono text-xs font-bold tabular-nums',
              isBuruk ? 'text-[#C23B3B]' : 'text-[#161B1A]',
            )}
          >
            {formatRupiahShort(contractor.priceMinPerM2)} –{' '}
            {formatRupiahShort(contractor.priceMaxPerM2)}
            <span className="font-sans text-[11px] font-normal text-[#586360]">
              /m²
            </span>
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#586360]">
            SPK {forensics?.spkPassedCount ?? 7}/7
          </span>
        </div>

        {/* Crisp 8px Action Buttons */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => onSelectContractor(contractor)}
            className={cn(
              'inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs font-semibold text-white transition-colors',
              isBuruk
                ? 'bg-[#C23B3B] hover:bg-[#991B1B]'
                : 'bg-[#0F2C26] hover:bg-[#174037]',
            )}
          >
            <span>{isBuruk ? 'Buka Catatan Merah' : 'Lihat Dossier'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(contractor.id)}
            aria-pressed={isCompared}
            className={cn(
              'inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors',
              isCompared
                ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                : 'border-[#DCD5CE] bg-white text-[#161B1A] hover:border-[#0F2C26]',
            )}
            title={
              isCompared
                ? 'Hapus dari perbandingan'
                : 'Tambahkan ke perbandingan (maks. 4)'
            }
          >
            {isCompared ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isCompared ? 'Dipilih' : 'Bandingkan'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
