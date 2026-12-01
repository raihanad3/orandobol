import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  MinusCircle,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Star,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import type { CityArea, Contractor } from '../types/contractor';
import { formatRabDelta, formatRupiah, formatRupiahShort } from '../utils/format';

type ModalTab = 'ringkasan' | 'portofolio' | 'ulasan' | 'legalitas';

interface ContractorModalProps {
  contractor: Contractor | null;
  isCompared: boolean;
  onClose: () => void;
  onToggleCompare: (id: string) => void;
  onRequestQuote: (contractor: Contractor) => void;
  onFindSafeAlternatives: (cityArea: CityArea) => void;
}

const SCORE_LABELS: Array<{
  key: keyof Contractor['scoreBreakdown'];
  label: string;
}> = [
  { key: 'transparansiRab', label: 'Transparansi & Akurasi RAB' },
  { key: 'ketepatanWaktu', label: 'Ketepatan Waktu Serah Terima' },
  { key: 'kualitasMaterial', label: 'Kesesuaian Merek Material SNI' },
  { key: 'kerapianFinishing', label: 'Kerapian Finishing Lapangan' },
  { key: 'komunikasiLapangan', label: 'Komunikasi & Laporan Mingguan' },
];

export function ContractorModal({
  contractor,
  isCompared,
  onClose,
  onToggleCompare,
  onRequestQuote,
  onFindSafeAlternatives,
}: ContractorModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('ringkasan');

  useEffect(() => {
    setActiveTab('ringkasan');
  }, [contractor?.id]);

  useEffect(() => {
    if (!contractor) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [contractor, onClose]);

  if (!contractor) return null;

  const isUnggul = contractor.qualityTier === 'unggul';
  const isCukup = contractor.qualityTier === 'cukup';
  const isBuruk = contractor.qualityTier === 'buruk';

  const headerBgClass = isBuruk
    ? 'bg-gradient-to-br from-[#450A0A] to-[#7F1D1D]'
    : isCukup
      ? 'bg-gradient-to-br from-[#451A03] to-[#78350F]'
      : 'bg-blueprint-dark';

  const tabs: Array<{ id: ModalTab; label: string; count?: number }> = [
    { id: 'ringkasan', label: 'Ringkasan & Skor' },
    {
      id: 'portofolio',
      label: 'Portofolio & Audit RAB',
      count: contractor.projects.length,
    },
    {
      id: 'ulasan',
      label: 'Ulasan Klien',
      count: contractor.reviews.length,
    },
    {
      id: 'legalitas',
      label: 'Legalitas & Tim',
      count: contractor.legalChecks.length,
    },
  ];

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-end justify-center bg-[#0F2C26]/65 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contractor-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-[#E6E2D8] bg-[#F8F7F4] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className={`relative px-5 py-5 text-white sm:px-7 ${headerBgClass}`}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail kontraktor"
            className="absolute top-4 right-4 cursor-pointer rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-col gap-4 pr-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {isUnggul && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0D8A62] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Terverifikasi Unggul
                  </span>
                )}
                {isCukup && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <MinusCircle className="h-3.5 w-3.5" />
                    Kualitas Cukup · B Aja
                  </span>
                )}
                {isBuruk && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B3B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Waspada · Risiko Ndobol
                  </span>
                )}
                <span className="font-mono text-xs font-semibold text-white/80">
                  ID: {contractor.verificationId} · Audit {contractor.lastAuditDate}
                </span>
              </div>

              <h2
                id="contractor-modal-title"
                className="mt-2 text-xl font-extrabold text-white sm:text-2xl"
              >
                {contractor.name}
              </h2>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/85">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
                  {contractor.headquarters} ({contractor.cityArea})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-[#C86432] text-[#C86432]" />
                  <strong className="font-mono text-white">
                    {contractor.rating.toFixed(1)}
                  </strong>
                  <span>({contractor.reviewCount} ulasan terdata)</span>
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 sm:self-auto">
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-white/80 uppercase">
                  Skor Anti-Ndobol
                </div>
                <div
                  className={`font-mono text-2xl font-extrabold ${
                    isBuruk
                      ? 'text-[#FCA5A5]'
                      : isCukup
                        ? 'text-[#FCD34D]'
                        : 'text-[#6EE7B7]'
                  }`}
                >
                  {contractor.antiNdobolScore}
                  <span className="text-xs font-normal text-white/75">/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          className="flex gap-1 overflow-x-auto border-b border-[#E6E2D8] bg-white px-5 pt-2 sm:px-7"
          role="tablist"
          aria-label="Detail profil kontraktor"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 px-3.5 py-3 text-xs font-bold transition-colors ${
                  active
                    ? 'border-[#C86432] text-[#0F2C26]'
                    : 'border-transparent text-[#586360] hover:text-[#161B1A]'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? 'bg-[#FDF1EB] text-[#C86432]'
                        : 'bg-[#F8F7F4] text-[#586360]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {activeTab === 'ringkasan' && (
            <div className="space-y-6">
              {/* Curator Verdict Banner */}
              <div
                className={`flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${
                  isBuruk
                    ? 'border-[#C23B3B]/35 bg-[#FDF2F2] text-[#991B1B]'
                    : isCukup
                      ? 'border-[#D97706]/35 bg-[#FFFBEB] text-[#92400E]'
                      : 'border-[#0D8A62]/25 bg-[#EAF3F0] text-[#0F2C26]'
                }`}
              >
                {isBuruk ? (
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#C23B3B]" />
                ) : isCukup ? (
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                ) : (
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0D8A62]" />
                )}
                <div>
                  <div className="font-extrabold">
                    {isBuruk
                      ? 'Peringatan Kurator: Terindikasi Praktik Nakal / Ndobol'
                      : isCukup
                        ? 'Catatan Kurator: Kualitas Rata-Rata (Perlu Pengawasan Ketat)'
                        : 'Rekomendasi Penuh Kurator OraNdobol'}
                  </div>
                  <p className="mt-1">{contractor.auditNote}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
                <h3 className="text-sm font-extrabold text-[#161B1A]">
                  Ringkasan Rekam Jejak di Solo Raya
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#586360]">
                  {contractor.summary}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <div className="text-[11px] font-medium text-[#586360]">
                      Akurasi RAB
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-lg font-extrabold ${
                        isBuruk
                          ? 'text-[#C23B3B]'
                          : isCukup
                            ? 'text-[#B45309]'
                            : 'text-[#0D8A62]'
                      }`}
                    >
                      {contractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <div className="text-[11px] font-medium text-[#586360]">
                      Tepat Waktu
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-lg font-extrabold ${
                        isBuruk
                          ? 'text-[#C23B3B]'
                          : isCukup
                            ? 'text-[#B45309]'
                            : 'text-[#0F2C26]'
                      }`}
                    >
                      {contractor.onTimePct}%
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <div className="text-[11px] font-medium text-[#586360]">
                      Garansi Struktur
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-lg font-extrabold ${
                        contractor.warrantyYears === 0
                          ? 'text-[#C23B3B]'
                          : 'text-[#161B1A]'
                      }`}
                    >
                      {contractor.warrantyYears === 0
                        ? 'Tidak Ada'
                        : `${contractor.warrantyYears} Tahun`}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#F8F7F4] p-3">
                    <div className="text-[11px] font-medium text-[#586360]">
                      Kasus Sengketa
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-lg font-extrabold ${
                        contractor.disputeCount > 0
                          ? 'text-[#C23B3B]'
                          : 'text-[#0D8A62]'
                      }`}
                    >
                      {contractor.disputeCount} Kasus
                    </div>
                  </div>
                </div>
              </div>

              {/* 5 Score Breakdown Progress Bars */}
              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-[#161B1A]">
                    Rincian Skor Anti-Ndobol (Audit Kurator + Klien)
                  </h3>
                  <span
                    className={`font-mono text-xs font-bold ${
                      isBuruk
                        ? 'text-[#C23B3B]'
                        : isCukup
                          ? 'text-[#B45309]'
                          : 'text-[#0D8A62]'
                    }`}
                  >
                    Skor Total {contractor.antiNdobolScore}/100
                  </span>
                </div>

                <div className="mt-4 space-y-3.5">
                  {SCORE_LABELS.map((item) => {
                    const score = contractor.scoreBreakdown[item.key];
                    const barColor =
                      score >= 85
                        ? '#0D8A62'
                        : score >= 60
                          ? '#D97706'
                          : '#C23B3B';
                    return (
                      <div key={item.key}>
                        <div className="flex justify-between text-xs">
                          <span className="font-semibold text-[#161B1A]">
                            {item.label}
                          </span>
                          <span className="font-mono font-bold text-[#0F2C26]">
                            {score}/100
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F8F7F4]">
                          <div
                            style={{ width: `${score}%`, backgroundColor: barColor }}
                            className="h-full rounded-full transition-all duration-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Preview of Legal & Physical Checks */}
              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#161B1A]">
                  <ShieldCheck className="h-4 w-4 text-[#0F2C26]" />
                  <span>Hasil Inspeksi Legal &amp; Lapangan</span>
                </h3>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {contractor.legalChecks.map((chk) => (
                    <div
                      key={chk.label}
                      className={`flex items-start gap-2 rounded-xl border p-3 text-xs ${
                        chk.passed
                          ? 'border-[#0D8A62]/20 bg-[#EAF3F0]/55'
                          : 'border-[#C23B3B]/30 bg-[#FDF2F2]'
                      }`}
                    >
                      {chk.passed ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B3B]" />
                      )}
                      <div>
                        <div className="font-bold text-[#161B1A]">{chk.label}</div>
                        <div className="mt-0.5 text-[11px] text-[#586360]">
                          {chk.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'portofolio' && (
            <div className="space-y-5">
              {contractor.projects.map((proj) => {
                const delta = formatRabDelta(proj.rabInitial, proj.rabActual);
                const badgeClass =
                  delta.tone === 'positive'
                    ? 'bg-[#EAF3F0] text-[#0D8A62]'
                    : delta.tone === 'neutral'
                      ? 'bg-[#F8F7F4] text-[#0F2C26]'
                      : delta.tone === 'warn'
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : 'bg-[#FDF2F2] text-[#C23B3B]';

                return (
                  <article
                    key={proj.id}
                    className="overflow-hidden rounded-2xl border border-[#E6E2D8] bg-white"
                  >
                    <div className="grid md:grid-cols-12">
                      <div className="relative aspect-[16/10] bg-[#161B1A] md:col-span-5 md:aspect-auto">
                        <img
                          src={proj.image}
                          alt={proj.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#0F2C26]/90 px-2.5 py-1 text-[11px] font-bold text-white">
                          {proj.category} · {proj.yearCompleted}
                        </span>
                      </div>

                      <div className="p-5 md:col-span-7">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="text-base font-extrabold text-[#161B1A]">
                              {proj.name}
                            </h3>
                            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#586360]">
                              <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
                              <span>
                                {proj.location} · {proj.areaM2} m² · {proj.floors}{' '}
                                Lantai
                              </span>
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${badgeClass}`}
                          >
                            {delta.label}
                          </span>
                        </div>

                        {/* RAB & Timeline */}
                        <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-xl bg-[#F8F7F4] p-3 text-xs">
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              RAB Awal
                            </div>
                            <div className="mt-0.5 font-mono font-bold text-[#161B1A]">
                              {formatRupiahShort(proj.rabInitial)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              Realisasi
                            </div>
                            <div
                              className={`mt-0.5 font-mono font-bold ${
                                delta.tone === 'danger'
                                  ? 'text-[#C23B3B]'
                                  : delta.tone === 'warn'
                                    ? 'text-[#B45309]'
                                    : 'text-[#0D8A62]'
                              }`}
                            >
                              {formatRupiahShort(proj.rabActual)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              Durasi
                            </div>
                            <div
                              className={`mt-0.5 font-mono font-bold ${
                                proj.actualMonths > proj.targetMonths + 1
                                  ? 'text-[#C23B3B]'
                                  : 'text-[#0F2C26]'
                              }`}
                            >
                              {proj.actualMonths}/{proj.targetMonths} Bln
                            </div>
                          </div>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-[#586360]">
                          <strong className="text-[#161B1A]">Catatan RAB:</strong>{' '}
                          {proj.rabDeltaNote}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#586360]">
                          <strong className="text-[#161B1A]">Hasil Inspeksi:</strong>{' '}
                          {proj.auditSummary}
                        </p>

                        {/* Material Audit Chips */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {proj.materials.map((m) => (
                            <span
                              key={m.component}
                              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] ${
                                m.verified
                                  ? 'border-[#0D8A62]/20 bg-[#EAF3F0]/60 text-[#0F2C26]'
                                  : 'border-[#C23B3B]/35 bg-[#FDF2F2] text-[#991B1B]'
                              }`}
                            >
                              {m.verified ? (
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-[#0D8A62]" />
                              ) : (
                                <XCircle className="h-3 w-3 shrink-0 text-[#C23B3B]" />
                              )}
                              <strong className="font-bold">{m.component}:</strong>{' '}
                              {m.spec}
                              {!m.verified && (
                                <span className="ml-1 rounded bg-[#C23B3B] px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                                  Tidak Sesuai Kontrak
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {activeTab === 'ulasan' && (
            <div className="space-y-4">
              {contractor.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-2xl border border-[#E6E2D8] bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E6E2D8] pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-[#161B1A]">
                          {rev.clientName}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isBuruk
                              ? 'bg-[#FDF2F2] text-[#C23B3B]'
                              : 'bg-[#EAF3F0] text-[#0D8A62]'
                          }`}
                        >
                          {isBuruk ? (
                            <ShieldAlert className="h-3 w-3" />
                          ) : (
                            <BadgeCheck className="h-3 w-3" />
                          )}
                          {isBuruk ? 'Laporan Audit Klien' : 'Klien Terverifikasi'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#586360]">
                        {rev.clientRole} · Proyek:{' '}
                        <strong className="text-[#161B1A]">{rev.projectName}</strong>
                      </p>
                    </div>

                    <div className="text-right">
                      <div
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white ${
                          rev.overallRating < 3
                            ? 'bg-[#C23B3B]'
                            : rev.overallRating < 4
                              ? 'bg-[#D97706]'
                              : 'bg-[#0F2C26]'
                        }`}
                      >
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {rev.overallRating.toFixed(1)}
                      </div>
                      <div className="mt-1 text-[11px] text-[#586360]">
                        {rev.verifiedDate}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#161B1A]">
                    &ldquo;{rev.comment}&rdquo;
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <div className="rounded-xl bg-[#F8F7F4] px-3 py-2 text-[11px]">
                      <span className="block text-[#586360]">Transparansi RAB</span>
                      <span className="font-mono font-bold text-[#0F2C26]">
                        {rev.ratings.transparansiRab.toFixed(1)}/5,0
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F7F4] px-3 py-2 text-[11px]">
                      <span className="block text-[#586360]">Tepat Waktu</span>
                      <span className="font-mono font-bold text-[#0F2C26]">
                        {rev.ratings.ketepatanWaktu.toFixed(1)}/5,0
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F7F4] px-3 py-2 text-[11px]">
                      <span className="block text-[#586360]">Kesesuaian Material</span>
                      <span className="font-mono font-bold text-[#0F2C26]">
                        {rev.ratings.kesesuaianMaterial.toFixed(1)}/5,0
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#F8F7F4] px-3 py-2 text-[11px]">
                      <span className="block text-[#586360]">Kerapian Finishing</span>
                      <span className="font-mono font-bold text-[#0F2C26]">
                        {rev.ratings.kerapianFinishing.toFixed(1)}/5,0
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'legalitas' && (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#586360]">
                    <Building2 className="h-4 w-4 text-[#C86432]" />
                    Bentuk Usaha
                  </div>
                  <div className="mt-1 text-base font-extrabold text-[#161B1A]">
                    {contractor.legalEntity} · {contractor.yearsActive} Thn
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#586360]">
                    <Users className="h-4 w-4 text-[#C86432]" />
                    Kapasitas Tim Tetap
                  </div>
                  <div className="mt-1 font-mono text-base font-extrabold text-[#161B1A]">
                    {contractor.teamSize} Orang
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#586360]">
                    <Calendar className="h-4 w-4 text-[#C86432]" />
                    Status Pencatatan
                  </div>
                  <div className="mt-1 font-mono text-base font-extrabold text-[#161B1A]">
                    {contractor.verifiedSince}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#161B1A]">
                  <FileCheck2 className="h-4 w-4 text-[#0F2C26]" />
                  <span>Dokumen Legalitas &amp; Hasil Inspeksi Kantor</span>
                </h3>
                <ul className="mt-4 space-y-3">
                  {contractor.legalChecks.map((chk) => (
                    <li
                      key={chk.label}
                      className={`flex flex-col justify-between gap-2 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                        chk.passed
                          ? 'border-[#E6E2D8] bg-[#F8F7F4]/70'
                          : 'border-[#C23B3B]/30 bg-[#FDF2F2]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {chk.passed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B3B]" />
                        )}
                        <div>
                          <div className="text-xs font-bold text-[#161B1A]">
                            {chk.label}
                          </div>
                          <div className="mt-0.5 text-xs text-[#586360]">
                            {chk.detail}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 self-start rounded-full px-2.5 py-1 font-mono text-[10px] font-bold sm:self-center ${
                          chk.passed
                            ? 'bg-[#EAF3F0] text-[#0D8A62]'
                            : 'bg-[#C23B3B] text-white'
                        }`}
                      >
                        {chk.passed ? `Lulus · ${chk.verifiedAt}` : 'Tidak Lulus'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="flex flex-col justify-between gap-3 border-t border-[#E6E2D8] bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-7">
          <div className="text-xs">
            <span className="text-[#586360]">
              {isBuruk ? 'Harga pancingan awal: ' : 'Indikasi harga bangun: '}
            </span>
            <strong
              className={`font-mono ${isBuruk ? 'text-[#C23B3B]' : 'text-[#161B1A]'}`}
            >
              {formatRupiah(contractor.priceMinPerM2)} –{' '}
              {formatRupiah(contractor.priceMaxPerM2)}/m²
            </strong>
            <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-[#586360]">
              <Clock className="h-3 w-3 text-[#C86432]" />
              {contractor.responseTimeText}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleCompare(contractor.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors ${
                isCompared
                  ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                  : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]'
              }`}
            >
              {isCompared ? (
                <Check className="h-4 w-4" />
              ) : (
                <Scale className="h-4 w-4" />
              )}
              <span>{isCompared ? 'Dalam Perbandingan' : 'Bandingkan'}</span>
            </button>

            {isBuruk ? (
              <button
                type="button"
                onClick={() => onFindSafeAlternatives(contractor.cityArea)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2C26] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#174037] sm:flex-initial"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Cari Alternatif Aman di Wilayah Ini</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onRequestQuote(contractor)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C86432] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B05326] sm:flex-initial"
              >
                <span>Minta Penawaran RAB</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
