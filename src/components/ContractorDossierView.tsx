import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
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
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Accordion, Tabs } from 'radix-ui';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CONTRACTOR_FORENSICS } from '../data/forensics';
import type { CityArea, Contractor } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRabDelta, formatRupiah, formatRupiahShort } from '../utils/format';
import { InfoTooltip } from './ui/InfoTooltip';

type DossierTab = 'ringkasan' | 'pbg' | 'portofolio' | 'ulasan-spk';

interface ContractorDossierViewProps {
  contractor: Contractor;
  isCompared: boolean;
  onBack: () => void;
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

export function ContractorDossierView({
  contractor,
  isCompared,
  onBack,
  onToggleCompare,
  onRequestQuote,
  onFindSafeAlternatives,
}: ContractorDossierViewProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('ringkasan');
  const forensics = CONTRACTOR_FORENSICS[contractor.id];

  const isUnggul = contractor.qualityTier === 'unggul';
  const isCukup = contractor.qualityTier === 'cukup';
  const isBuruk = contractor.qualityTier === 'buruk';

  const barAccent = isBuruk ? '#C23B3B' : isCukup ? '#D97706' : '#0D8A62';

  const tabItems: Array<{ id: DossierTab; label: string; count?: number }> = [
    { id: 'ringkasan', label: 'Ringkasan & 5 Dimensi' },
    {
      id: 'pbg',
      label: 'Riwayat PBG/IMB & Proyek',
      count: forensics?.permits.length ?? contractor.projects.length,
    },
    {
      id: 'portofolio',
      label: 'Portofolio & Bukti Material',
      count: contractor.projects.length,
    },
    {
      id: 'ulasan-spk',
      label: 'Ulasan & 7-Poin SPK',
      count: contractor.reviews.length,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-[#F7F6F5] pb-28"
    >
      <div className="block-rail-frame px-4 py-8 sm:px-9">
        {/* Breadcrumb & Back Action */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD5CE] bg-white px-4 py-2 text-xs font-semibold text-[#0F2C26] transition-colors hover:border-[#0F2C26]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Direktori Solo Raya</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#586360]">
            <span>ID Audit: {contractor.verificationId}</span>
            <span aria-hidden="true">·</span>
            <span>Pembaruan Terakhir: {contractor.lastAuditDate}</span>
          </div>
        </div>

        {/* BuildZoom-style Forensic Dossier Header */}
        <section className="overflow-hidden rounded-xl border border-[#DCD5CE] bg-white">
        <div
          className={cn(
            'px-6 py-6 text-white sm:px-8 sm:py-7',
            isBuruk
              ? 'bg-gradient-to-br from-[#450A0A] to-[#7F1D1D]'
              : isCukup
                ? 'bg-gradient-to-br from-[#451A03] to-[#78350F]'
                : 'bg-blueprint-dark',
          )}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                {isUnggul && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#0D8A62] px-3 py-1 text-xs font-bold text-white">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Terverifikasi Unggul
                  </span>
                )}
                {isCukup && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706] px-3 py-1 text-xs font-bold text-white">
                    <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Kualitas Cukup · B Aja
                  </span>
                )}
                {isBuruk && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B3B] px-3 py-1 text-xs font-bold text-white">
                    <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                    Waspada · Risiko Ndobol
                  </span>
                )}
                <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white/90">
                  {contractor.legalEntity} · Beroperasi {contractor.yearsActive} Thn
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {contractor.name}
              </h1>
              <p className="mt-1.5 text-sm text-white/85">{contractor.tagline}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C86432]" aria-hidden="true" />
                  {contractor.headquarters} ({contractor.cityArea})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Star
                    className="h-3.5 w-3.5 fill-[#C86432] text-[#C86432]"
                    aria-hidden="true"
                  />
                  <strong className="font-mono text-white tabular-nums">
                    {contractor.rating.toFixed(1)}
                  </strong>
                  <span>({contractor.reviewCount} ulasan terdata)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
                  <span>{contractor.teamSize} personel inti</span>
                </span>
              </div>
            </div>

            {/* BuildZoom-style Score + Percentile Box */}
            <div className="w-full shrink-0 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs lg:w-72">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-white/80 uppercase">
                    <span>Skor Anti-Ndobol</span>
                    <InfoTooltip
                      label="Penjelasan Skor Anti-Ndobol"
                      content="Skor 0-100 merangkum audit selisih RAB, ketepatan waktu, kesesuaian merek SNI, kerapian finishing, dan kepatuhan SPK. Patokan aman kami dimulai dari skor 85 ke atas."
                      className="text-white/80 hover:bg-white/15 hover:text-white"
                    />
                  </div>
                  <div
                    className={cn(
                      'mt-0.5 font-mono text-3xl font-extrabold tabular-nums',
                      isBuruk
                        ? 'text-[#FCA5A5]'
                        : isCukup
                          ? 'text-[#FCD34D]'
                          : 'text-[#6EE7B7]',
                    )}
                  >
                    {contractor.antiNdobolScore}
                    <span className="text-sm font-normal text-white/75">/100</span>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-xl bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white">
                  {forensics?.topPercentLabel ?? 'Teraudit'}
                </span>
              </div>

              {/* Scale Meter with 85 Recommended Threshold */}
              <div className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  style={{ width: `${contractor.antiNdobolScore}%` }}
                  className={cn(
                    'h-full rounded-full',
                    isBuruk
                      ? 'bg-[#FCA5A5]'
                      : isCukup
                        ? 'bg-[#FCD34D]'
                        : 'bg-[#6EE7B7]',
                  )}
                />
                <span
                  style={{ left: '85%' }}
                  className="absolute inset-y-0 w-0.5 bg-white"
                  title="Batas skor rekomendasi 85"
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-white/75">
                <span>0</span>
                <span>Patokan Aman: Skor 85+</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Forensic Analytics Row: 4 KPIs + Recharts Activity + Recharts Valuation Distribution */}
        <div className="grid gap-5 border-b border-[#E6E2D8] bg-[#F8F7F4]/60 p-6 lg:grid-cols-12">
          {/* Core Metrics */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-4">
            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-3.5">
              <div className="text-[11px] font-semibold text-[#586360]">Akurasi RAB</div>
              <div
                className={cn(
                  'mt-1 font-mono text-xl font-extrabold tabular-nums',
                  isBuruk
                    ? 'text-[#C23B3B]'
                    : isCukup
                      ? 'text-[#B45309]'
                      : 'text-[#0D8A62]',
                )}
              >
                {contractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
              </div>
              <div className="mt-0.5 text-[10px] text-[#586360]">Awal vs Realisasi</div>
            </div>

            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-3.5">
              <div className="text-[11px] font-semibold text-[#586360]">Tepat Waktu</div>
              <div
                className={cn(
                  'mt-1 font-mono text-xl font-extrabold tabular-nums',
                  isBuruk
                    ? 'text-[#C23B3B]'
                    : isCukup
                      ? 'text-[#B45309]'
                      : 'text-[#0F2C26]',
                )}
              >
                {contractor.onTimePct}%
              </div>
              <div className="mt-0.5 text-[10px] text-[#586360]">Sesuai jadwal BAST</div>
            </div>

            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-3.5">
              <div className="text-[11px] font-semibold text-[#586360]">
                Kepatuhan SPK
              </div>
              <div className="mt-1 font-mono text-xl font-extrabold text-[#0F2C26] tabular-nums">
                {forensics?.spkPassedCount ?? 7}/7
              </div>
              <div className="mt-0.5 text-[10px] text-[#586360]">Standar kontrak aman</div>
            </div>

            <div className="rounded-2xl border border-[#E6E2D8] bg-white p-3.5">
              <div className="text-[11px] font-semibold text-[#586360]">Sengketa</div>
              <div
                className={cn(
                  'mt-1 font-mono text-xl font-extrabold tabular-nums',
                  contractor.disputeCount > 0 ? 'text-[#C23B3B]' : 'text-[#0D8A62]',
                )}
              >
                {contractor.disputeCount} Kasus
              </div>
              <div className="mt-0.5 text-[10px] text-[#586360]">
                {contractor.warrantyYears > 0
                  ? `Garansi ${contractor.warrantyYears} Thn`
                  : 'Tanpa garansi'}
              </div>
            </div>
          </div>

          {/* Chart 1: 3-Year Project Activity (BuildZoom Activity) */}
          <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4 lg:col-span-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xs font-extrabold text-[#161B1A]">
                  Aktivitas Proyek Teraudit (2024–2026)
                </h2>
                <p className="text-[11px] text-[#586360]">
                  Total {contractor.verifiedProjectsCount} proyek tercatat di Solo Raya
                </p>
              </div>
              <Calendar className="h-4 w-4 text-[#C86432]" aria-hidden="true" />
            </div>

            <div className="mt-3 h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={forensics?.yearlyActivity ?? []}
                  margin={{ top: 6, right: 8, left: -24, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFECE4" />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: '#586360', fontFamily: 'Google Sans, Plus Jakarta Sans, sans-serif' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 10, fill: '#586360', fontFamily: 'Google Sans, Plus Jakarta Sans, sans-serif' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    cursor={{ fill: '#F8F7F4' }}
                    contentStyle={{
                      backgroundColor: '#0F2C26',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#F8F7F4',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${String(value)} proyek`, 'Teraudit']}
                  />
                  <Bar dataKey="projects" radius={[6, 6, 0, 0]} maxBarSize={36}>
                    {(forensics?.yearlyActivity ?? []).map((entry) => (
                      <Cell key={entry.year} fill={barAccent} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Project Valuation Distribution (BuildZoom Pricing) */}
          <div className="rounded-2xl border border-[#E6E2D8] bg-white p-4 lg:col-span-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xs font-extrabold text-[#161B1A]">
                  Sebaran Skala Nilai Proyek
                </h2>
                <p className="text-[11px] text-[#586360]">
                  Indikasi {formatRupiahShort(contractor.priceMinPerM2)}–
                  {formatRupiahShort(contractor.priceMaxPerM2)}/m²
                </p>
              </div>
              <Building2 className="h-4 w-4 text-[#0F2C26]" aria-hidden="true" />
            </div>

            <div className="mt-3 h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={forensics?.valuationBuckets ?? []}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 4, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#EFECE4" />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fontSize: 10, fill: '#586360', fontFamily: 'Google Sans, Plus Jakarta Sans, sans-serif' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={112}
                    tick={{ fontSize: 10, fill: '#161B1A', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    cursor={{ fill: '#F8F7F4' }}
                    contentStyle={{
                      backgroundColor: '#0F2C26',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#F8F7F4',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [`${String(value)} proyek`, 'Jumlah']}
                  />
                  <Bar
                    dataKey="count"
                    fill="#0F2C26"
                    radius={[0, 6, 6, 0]}
                    maxBarSize={18}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Accessible Radix Tabs + Motion Animated Underline */}
        <Tabs.Root
          value={activeTab}
          onValueChange={(val) => setActiveTab(val as DossierTab)}
        >
          <Tabs.List
            aria-label="Bagian dossier forensik kontraktor"
            className="flex gap-1 overflow-x-auto border-b border-[#E6E2D8] bg-white px-6 pt-2"
          >
            {tabItems.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <Tabs.Trigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    'relative inline-flex shrink-0 items-center gap-1.5 px-4 py-3 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none',
                    active
                      ? 'text-[#0F2C26]'
                      : 'text-[#586360] hover:text-[#161B1A]',
                  )}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === 'number' && (
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                        active
                          ? 'bg-[#FDF1EB] text-[#C86432]'
                          : 'bg-[#F8F7F4] text-[#586360]',
                      )}
                    >
                      {tab.count}
                    </span>
                  )}
                  {active && (
                    <motion.span
                      layoutId="dossier-tab-underline"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#C86432]"
                    />
                  )}
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          {/* Tab 1: Ringkasan & 5 Dimensi */}
          <Tabs.Content value="ringkasan" className="p-6 sm:p-8">
            <div className="space-y-6">
              {/* Curator Verdict Banner */}
              <div
                className={cn(
                  'flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed',
                  isBuruk
                    ? 'border-[#C23B3B]/35 bg-[#FDF2F2] text-[#991B1B]'
                    : isCukup
                      ? 'border-[#D97706]/35 bg-[#FFFBEB] text-[#92400E]'
                      : 'border-[#0D8A62]/25 bg-[#EAF3F0] text-[#0F2C26]',
                )}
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
                        ? 'Catatan Kurator: Kualitas Rata-Rata (Wajib Pengawasan & Escrow Ketat)'
                        : 'Rekomendasi Penuh Kurator OraNdobol Solo Raya'}
                  </div>
                  <p className="mt-1">{contractor.auditNote}</p>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4]/50 p-5 lg:col-span-7">
                  <h3 className="text-sm font-extrabold text-[#161B1A]">
                    Rincian Skor Anti-Ndobol (5 Dimensi Audit)
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    {SCORE_LABELS.map((item) => {
                      const score = contractor.scoreBreakdown[item.key];
                      const color =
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
                            <span className="font-mono font-bold text-[#0F2C26] tabular-nums">
                              {score}/100
                            </span>
                          </div>
                          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6E2D8]/70">
                            <div
                              style={{ width: `${score}%`, backgroundColor: color }}
                              className="h-full rounded-full transition-all duration-500"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5 lg:col-span-5">
                  <h3 className="text-sm font-extrabold text-[#161B1A]">
                    Ringkasan Profil &amp; Legalitas Inti
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#586360]">
                    {contractor.summary}
                  </p>

                  <div className="mt-4 space-y-2">
                    {contractor.legalChecks.map((chk) => (
                      <div
                        key={chk.label}
                        className={cn(
                          'flex items-start gap-2 rounded-xl border p-2.5 text-xs',
                          chk.passed
                            ? 'border-[#0D8A62]/20 bg-[#EAF3F0]/50'
                            : 'border-[#C23B3B]/30 bg-[#FDF2F2]',
                        )}
                      >
                        {chk.passed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D8A62]" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C23B3B]" />
                        )}
                        <div>
                          <div className="font-bold text-[#161B1A]">{chk.label}</div>
                          <div className="text-[11px] text-[#586360]">{chk.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Tabs.Content>

          {/* Tab 2: PropertyReports / BuildZoom-style Permit History & Project Ledger */}
          <Tabs.Content value="pbg" className="p-6 sm:p-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-[#161B1A]">
                  Catatan Riwayat PBG/IMB &amp; Proyek Teraudit
                </h3>
                <p className="text-xs text-[#586360]">
                  Ringkasan izin PBG/IMB dan realisasi proyek teraudit sebagai acuan
                  konsistensi kerja kontraktor di Solo Raya.
                </p>
              </div>
              <span className="rounded-md bg-[#EFEBE9] px-3 py-1 font-mono text-[11px] font-bold text-[#0F2C26]">
                {forensics?.permits.length ?? 0} Catatan Publik
              </span>
            </div>

            {/* PropertyReports.us Signature "Permits Over Time" Horizontal Meter Card */}
            <div className="mb-6 grid gap-6 rounded-xl border border-[#DCD5CE] bg-[#F7F6F5] p-5 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#586360] uppercase">
                  Riwayat PBG per Tahun
                </div>
                <div className="mt-3 space-y-2.5">
                  {[...(forensics?.yearlyActivity ?? [])]
                    .reverse()
                    .map((row) => {
                      const maxProjects = Math.max(
                        ...(forensics?.yearlyActivity ?? []).map((y) => y.projects),
                        1,
                      );
                      const widthPct = Math.max(
                        12,
                        Math.round((row.projects / maxProjects) * 100),
                      );
                      return (
                        <div
                          key={row.year}
                          className="flex items-center gap-3 text-xs"
                        >
                          <span className="w-8 font-mono font-bold text-[#586360] tabular-nums">
                            &apos;{row.year.slice(-2)}
                          </span>
                          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-[#DCD5CE]/70">
                            <div
                              style={{ width: `${widthPct}%` }}
                              className="h-full rounded-full bg-[#0F2C26]"
                            />
                          </div>
                          <span className="w-16 text-right font-mono text-[11px] font-bold text-[#161B1A] tabular-nums">
                            {row.projects} proyek
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>

              <div className="flex flex-col justify-center border-t border-[#DCD5CE] pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <div className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                  Ringkasan Forensik PBG Solo Raya
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#586360]">
                  Tercatat{' '}
                  <strong className="text-[#161B1A]">
                    {contractor.verifiedProjectsCount} proyek bangunan teraudit
                  </strong>{' '}
                  dengan akurasi RAB rata-rata{' '}
                  <strong className="font-mono text-[#0F2C26]">
                    {contractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
                  </strong>{' '}
                  di wilayah {contractor.cityArea} dan sekitarnya. Seluruh catatan PBG di
                  bawah mencantumkan valuasi realisasi dan deviasi anggaran riil.
                </p>
              </div>
            </div>

            {/* Crisp 8px-Radius PropertyReports Permit Record Cards (Quick Scannable Summary) */}
            <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(forensics?.permits ?? []).slice(0, 3).map((rec) => (
                <div
                  key={`card-${rec.permitNo}`}
                  className="rounded-lg border border-[#DCD5CE] bg-white p-4"
                >
                  <div className="grid grid-cols-3 gap-2 border-b border-[#EFEBE9] pb-2.5 text-[10px]">
                    <div>
                      <span className="block text-[#586360] uppercase">Tahun</span>
                      <span className="font-mono font-bold text-[#161B1A] tabular-nums">
                        {rec.year}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#586360] uppercase">Valuasi</span>
                      <span className="font-mono font-bold text-[#0F2C26] tabular-nums">
                        {formatRupiahShort(rec.valuationIdr)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[#586360] uppercase">Deviasi</span>
                      <span
                        className={cn(
                          'font-mono font-bold tabular-nums',
                          rec.status === 'Catatan Sengketa'
                            ? 'text-[#C23B3B]'
                            : 'text-[#0D8A62]',
                        )}
                      >
                        {rec.rabDeltaLabel}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 font-mono text-[10px] font-bold text-[#C86432]">
                    {rec.permitNo}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-[#161B1A]">
                    {rec.projectName}
                  </div>
                  <div className="mt-1 text-[11px] text-[#586360]">
                    {rec.district} · {rec.category}
                  </div>
                </div>
              ))}
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Tabel riwayat PBG dan proyek kontraktor"
              className="orandobol-table-wrapper rounded-xl border border-[#DCD5CE]"
            >
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="bg-[#F8F7F4] text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                  <tr>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Nomor PBG / IMB
                    </th>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Proyek &amp; Lokasi Kecamatan
                    </th>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Tahun
                    </th>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Valuasi Realisasi
                    </th>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Deviasi RAB
                    </th>
                    <th className="sticky top-0 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3">
                      Status Audit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2D8] bg-white">
                  {(forensics?.permits ?? []).map((rec) => (
                    <tr key={rec.permitNo} className="hover:bg-[#F8F7F4]/60">
                      <td className="px-4 py-3.5 font-mono font-bold text-[#0F2C26]">
                        {rec.permitNo}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-[#161B1A]">{rec.projectName}</div>
                        <div className="mt-0.5 text-[11px] text-[#586360]">
                          {rec.district} · {rec.category}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono font-semibold text-[#586360] tabular-nums">
                        {rec.year}
                      </td>
                      <td className="px-4 py-3.5 font-mono font-bold text-[#161B1A] tabular-nums">
                        {formatRupiahShort(rec.valuationIdr)}
                      </td>
                      <td className="px-4 py-3.5 font-mono font-bold tabular-nums">
                        <span
                          className={cn(
                            rec.status === 'Catatan Sengketa'
                              ? 'text-[#C23B3B]'
                              : rec.rabDeltaLabel.startsWith('+9') ||
                                  rec.rabDeltaLabel.startsWith('+1')
                                ? 'text-[#B45309]'
                                : 'text-[#0D8A62]',
                          )}
                        >
                          {rec.rabDeltaLabel}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            'inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold',
                            rec.status === 'Catatan Sengketa'
                              ? 'bg-[#FDF2F2] text-[#C23B3B]'
                              : rec.status === 'Dalam Retensi'
                                ? 'bg-[#FDF1EB] text-[#C86432]'
                                : 'bg-[#EAF3F0] text-[#0D8A62]',
                          )}
                        >
                          {rec.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Tabs.Content>

          {/* Tab 3: Portofolio & Audit Material */}
          <Tabs.Content value="portofolio" className="p-6 sm:p-8">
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
                                {proj.location} · {proj.areaM2} m² · {proj.floors} Lantai
                              </span>
                            </p>
                          </div>
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-1 font-mono text-[11px] font-bold',
                              badgeClass,
                            )}
                          >
                            {delta.label}
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2.5 rounded-xl bg-[#F8F7F4] p-3 text-xs">
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              RAB Awal
                            </div>
                            <div className="mt-0.5 font-mono font-bold text-[#161B1A] tabular-nums">
                              {formatRupiahShort(proj.rabInitial)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              Realisasi
                            </div>
                            <div
                              className={cn(
                                'mt-0.5 font-mono font-bold tabular-nums',
                                delta.tone === 'danger'
                                  ? 'text-[#C23B3B]'
                                  : delta.tone === 'warn'
                                    ? 'text-[#B45309]'
                                    : 'text-[#0D8A62]',
                              )}
                            >
                              {formatRupiahShort(proj.rabActual)}
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-semibold text-[#586360] uppercase">
                              Durasi
                            </div>
                            <div className="mt-0.5 font-mono font-bold text-[#0F2C26] tabular-nums">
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

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {proj.materials.map((m) => (
                            <span
                              key={m.component}
                              className={cn(
                                'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px]',
                                m.verified
                                  ? 'border-[#0D8A62]/20 bg-[#EAF3F0]/60 text-[#0F2C26]'
                                  : 'border-[#C23B3B]/35 bg-[#FDF2F2] text-[#991B1B]',
                              )}
                            >
                              {m.verified ? (
                                <CheckCircle2 className="h-3 w-3 shrink-0 text-[#0D8A62]" />
                              ) : (
                                <XCircle className="h-3 w-3 shrink-0 text-[#C23B3B]" />
                              )}
                              <strong className="font-bold">{m.component}:</strong> {m.spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Tabs.Content>

          {/* Tab 4: Verified Reviews + Radix Accordion 7-Point SPK Compliance */}
          <Tabs.Content value="ulasan-spk" className="p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h3 className="text-sm font-extrabold text-[#161B1A]">
                  Testimoni Klien Tervalidasi Kontrak
                </h3>
                {contractor.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4]/50 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E6E2D8] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-[#161B1A]">
                            {rev.clientName}
                          </h4>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold',
                              isBuruk
                                ? 'bg-[#FDF2F2] text-[#C23B3B]'
                                : 'bg-[#EAF3F0] text-[#0D8A62]',
                            )}
                          >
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
                          className={cn(
                            'inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold text-white tabular-nums',
                            rev.overallRating < 3
                              ? 'bg-[#C23B3B]'
                              : rev.overallRating < 4
                                ? 'bg-[#D97706]'
                                : 'bg-[#0F2C26]',
                          )}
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
                  </article>
                ))}
              </div>

              {/* 7-Point SPK Compliance Accordion (BuildZoom 7-point contract check) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#E6E2D8] bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#161B1A]">
                      <FileCheck2 className="h-4 w-4 text-[#0D8A62]" />
                      <span>Ceklis 7-Poin Kontrak SPK</span>
                    </h3>
                    <span className="rounded-full bg-[#EAF3F0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0F2C26]">
                      {forensics?.spkPassedCount ?? 7}/7 Lulus
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#586360]">
                    Tujuh klausul utama yang melindungi pemilik rumah dari biaya tambahan
                    sepihak, keterlambatan jadwal, dan penggantian material tanpa izin.
                  </p>

                  <Accordion.Root
                    type="single"
                    collapsible
                    defaultValue="spk-1"
                    className="mt-4 divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8]"
                  >
                    {(forensics?.spkChecks ?? []).map((spk) => (
                      <Accordion.Item key={spk.id} value={spk.id}>
                        <Accordion.Header>
                          <Accordion.Trigger className="group flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-xs font-bold text-[#161B1A] hover:bg-[#F8F7F4]">
                            <span className="flex items-center gap-2">
                              {spk.passed ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D8A62]" />
                              ) : (
                                <XCircle className="h-4 w-4 shrink-0 text-[#C23B3B]" />
                              )}
                              <span>{spk.title}</span>
                            </span>
                            <ChevronDown className="h-4 w-4 shrink-0 text-[#586360] transition-transform duration-200 group-data-[state=open]:rotate-180" />
                          </Accordion.Trigger>
                        </Accordion.Header>
                        <Accordion.Content className="bg-[#F8F7F4]/60 px-3.5 pb-3 pl-9 text-xs leading-relaxed text-[#586360]">
                          {spk.detail}
                        </Accordion.Content>
                      </Accordion.Item>
                    ))}
                  </Accordion.Root>
                </div>
              </div>
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </section>
      </div>

      {/* Sticky Bottom Dossier Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E8C5B5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-9">
          <div className="text-xs">
            <span className="text-[#586360]">
              {isBuruk ? 'Harga pancingan awal: ' : 'Indikasi biaya bangun: '}
            </span>
            <strong
              className={cn(
                'font-mono tabular-nums',
                isBuruk ? 'text-[#C23B3B]' : 'text-[#161B1A]',
              )}
            >
              {formatRupiah(contractor.priceMinPerM2)} –{' '}
              {formatRupiah(contractor.priceMaxPerM2)}/m²
            </strong>
            <span className="ml-2 inline-flex items-center gap-1 text-[11px] text-[#586360]">
              <Clock className="h-3 w-3 text-[#C86432]" aria-hidden="true" />
              {contractor.responseTimeText}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleCompare(contractor.id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors',
                isCompared
                  ? 'border-[#0D8A62] bg-[#EAF3F0] text-[#0D8A62]'
                  : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]',
              )}
            >
              {isCompared ? <Check className="h-4 w-4" /> : <Scale className="h-4 w-4" />}
              <span>{isCompared ? 'Dalam Perbandingan' : 'Bandingkan'}</span>
            </button>

            {isBuruk ? (
              <button
                type="button"
                onClick={() => onFindSafeAlternatives(contractor.cityArea)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F2C26] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#174037] sm:flex-initial"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cari Alternatif Aman di Wilayah Ini</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onRequestQuote(contractor)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#C86432] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B05326] sm:flex-initial"
              >
                <span>Minta Penawaran RAB</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
