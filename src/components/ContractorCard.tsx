import {
  AlertTriangle,
  BadgeCheck,
  Check,
  Clock,
  Eye,
  MapPin,
  MinusCircle,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Star,
} from 'lucide-react';
import type { Contractor } from '../types/contractor';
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
  const isUnggul = contractor.qualityTier === 'unggul';
  const isCukup = contractor.qualityTier === 'cukup';
  const isBuruk = contractor.qualityTier === 'buruk';

  const cardBorderClass = isBuruk
    ? 'border-[#C23B3B]/45 hover:border-[#C23B3B]'
    : isCukup
      ? 'border-[#D97706]/35 hover:border-[#D97706]'
      : 'border-[#E6E2D8] hover:border-[#0F2C26]/40';

  const scoreBoxClass = isBuruk
    ? 'bg-[#7F1D1D] text-white'
    : isCukup
      ? 'bg-[#78350F] text-white'
      : 'bg-[#0F2C26] text-white';

  const scoreNumberClass = isBuruk
    ? 'text-[#FCA5A5]'
    : isCukup
      ? 'text-[#FCD34D]'
      : 'text-[#6EE7B7]';

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-14px_rgba(15,44,38,0.14)] ${cardBorderClass}`}
    >
      {/* Cover Project Photo */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#161B1A]">
        <img
          src={contractor.coverImage}
          alt={`Portofolio ${contractor.name}`}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
            isBuruk ? 'grayscale-[25%]' : ''
          }`}
          loading="lazy"
        />
        <div
          className={`absolute inset-0 ${
            isBuruk
              ? 'bg-gradient-to-t from-[#450A0A]/85 via-[#450A0A]/15 to-[#161B1A]/30'
              : 'bg-gradient-to-t from-[#0F2C26]/80 via-transparent to-[#0F2C26]/20'
          }`}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-1.5">
          {isUnggul && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#0F2C26] shadow-xs sm:text-[11px]">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
              <span>Terverifikasi Unggul</span>
              <span className="font-mono text-[10px] text-[#586360]">
                · {contractor.verificationId}
              </span>
            </span>
          )}

          {isCukup && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#FEF3C7]/95 px-2.5 py-1 text-[10px] font-bold text-[#92400E] shadow-xs sm:text-[11px]">
              <MinusCircle className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <span>Cukup · B Aja</span>
              <span className="font-mono text-[10px] text-[#92400E]/80">
                · {contractor.verificationId}
              </span>
            </span>
          )}

          {isBuruk && (
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#C23B3B] px-2.5 py-1 text-[10px] font-bold text-white shadow-xs sm:text-[11px]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              <span>Waspada · Risiko Ndobol</span>
            </span>
          )}

          {isBuruk ? (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#161B1A]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#FCA5A5] shadow-xs sm:text-[11px]">
              {contractor.disputeCount} Sengketa Aktif
            </span>
          ) : (
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold shadow-xs sm:text-[11px] ${
                contractor.availableThisMonth
                  ? 'bg-[#0D8A62] text-white'
                  : 'bg-[#161B1A]/85 text-[#F8F7F4]'
              }`}
            >
              {contractor.availableThisMonth ? 'Slot Tersedia' : 'Antrean Bulan Depan'}
            </span>
          )}
        </div>

        {/* Bottom Score Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-1.5 shadow-sm backdrop-blur-xs">
            <Star
              className={`h-3.5 w-3.5 ${
                isBuruk
                  ? 'fill-[#C23B3B] text-[#C23B3B]'
                  : isCukup
                    ? 'fill-[#D97706] text-[#D97706]'
                    : 'fill-[#C86432] text-[#C86432]'
              }`}
            />
            <span className="font-mono text-xs font-bold text-[#161B1A]">
              {contractor.rating.toFixed(1)}
            </span>
            <span className="text-[11px] text-[#586360]">
              ({contractor.reviewCount} ulasan)
            </span>
          </div>

          <div className={`rounded-xl px-3 py-1.5 text-right shadow-sm ${scoreBoxClass}`}>
            <div className="text-[9px] font-semibold tracking-wider text-white/80 uppercase">
              Skor Anti-Ndobol
            </div>
            <div className={`font-mono text-sm font-extrabold ${scoreNumberClass}`}>
              {contractor.antiNdobolScore}
              <span className="text-[11px] font-normal text-white/75">/100</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#586360]">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
            {contractor.headquarters}
          </span>
          {contractor.warrantyYears > 0 ? (
            <span
              className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                isCukup ? 'text-[#B45309]' : 'text-[#0F2C26]'
              }`}
            >
              <ShieldCheck
                className={`h-3.5 w-3.5 ${
                  isCukup ? 'text-[#D97706]' : 'text-[#0D8A62]'
                }`}
              />
              Garansi {contractor.warrantyYears} Thn
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#C23B3B]">
              <AlertTriangle className="h-3.5 w-3.5" />
              Tanpa Garansi
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#161B1A]">
          {contractor.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#586360]">
          {contractor.tagline}
        </p>

        {/* Curator Audit Verdict Strip */}
        <div
          className={`mt-3 rounded-xl border px-3 py-2 text-[11px] leading-relaxed ${
            isBuruk
              ? 'border-[#C23B3B]/25 bg-[#FDF2F2] text-[#991B1B]'
              : isCukup
                ? 'border-[#D97706]/25 bg-[#FFFBEB] text-[#92400E]'
                : 'border-[#0D8A62]/20 bg-[#EAF3F0]/60 text-[#0F2C26]'
          }`}
        >
          <span className="font-bold">
            {isBuruk
              ? 'Temuan Audit: '
              : isCukup
                ? 'Catatan Kurator: '
                : 'Verdict Kurator: '}
          </span>
          <span className="line-clamp-2">{contractor.auditNote}</span>
        </div>

        {/* Specialization Pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {contractor.specialties.map((spec) => (
            <span
              key={spec}
              className="rounded-lg border border-[#E6E2D8] bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-semibold text-[#161B1A]"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* 3 Tabular Monospace KPIs */}
        <div className="mt-4 grid grid-cols-3 divide-x divide-[#E6E2D8] rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4]/70 py-2.5 text-center">
          <div className="px-1.5">
            <div
              className={`font-mono text-sm font-bold ${
                isBuruk
                  ? 'text-[#C23B3B]'
                  : isCukup
                    ? 'text-[#B45309]'
                    : 'text-[#0D8A62]'
              }`}
            >
              {contractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-[#586360]">
              Akurasi RAB
            </div>
          </div>
          <div className="px-1.5">
            <div
              className={`font-mono text-sm font-bold ${
                isBuruk
                  ? 'text-[#C23B3B]'
                  : isCukup
                    ? 'text-[#B45309]'
                    : 'text-[#0F2C26]'
              }`}
            >
              {contractor.onTimePct}%
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-[#586360]">
              Tepat Waktu
            </div>
          </div>
          <div className="px-1.5">
            <div className="font-mono text-sm font-bold text-[#161B1A]">
              {contractor.verifiedProjectsCount}
            </div>
            <div className="mt-0.5 text-[10px] font-semibold text-[#586360]">
              Proyek Diaudit
            </div>
          </div>
        </div>

        {/* Indicative Pricing & Response */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6E2D8] pt-3.5 text-xs">
          <div>
            <span className="block text-[11px] font-medium text-[#586360]">
              {isBuruk ? 'Harga Pancingan Awal' : 'Kisaran Biaya Bangun'}
            </span>
            <span
              className={`font-mono text-sm font-bold ${
                isBuruk ? 'text-[#C23B3B]' : 'text-[#161B1A]'
              }`}
            >
              {formatRupiahShort(contractor.priceMinPerM2)} –{' '}
              {formatRupiahShort(contractor.priceMaxPerM2)}
              <span className="font-sans text-[11px] font-normal text-[#586360]">
                /m²
              </span>
            </span>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-[11px] text-[#586360]">
              <Clock className="h-3 w-3 text-[#C86432]" />
              {isBuruk ? contractor.responseTimeText : `Respon ${contractor.responseTimeText}`}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => onSelectContractor(contractor)}
            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white transition-colors ${
              isBuruk
                ? 'bg-[#C23B3B] hover:bg-[#991B1B]'
                : 'bg-[#0F2C26] hover:bg-[#174037]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{isBuruk ? 'Lihat Catatan Merah' : 'Lihat Bukti & Profil'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompare(contractor.id)}
            aria-pressed={isCompared}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
              isCompared
                ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]'
            }`}
            title={
              isCompared
                ? 'Hapus dari perbandingan'
                : 'Tambahkan ke perbandingan (maks. 4)'
            }
          >
            {isCompared ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Scale className="h-3.5 w-3.5" />
            )}
            <span>{isCompared ? 'Dipilih' : 'Bandingkan'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
