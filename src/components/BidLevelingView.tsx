import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  Eye,
  Filter,
  MinusCircle,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Tabs } from 'radix-ui';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BID_LEVELING_ROWS,
  BID_PROPOSALS_META,
  BID_SCENARIO_CONTEXT,
  computeBidSummaries,
} from '../data/bidLeveling';
import { CONTRACTORS } from '../data/contractors';
import type { BidItemFlag, Contractor } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRupiahShort } from '../utils/format';
import { InfoTooltip } from './ui/InfoTooltip';

type BidViewTab = 'audit-rab' | 'profil';

interface BidLevelingViewProps {
  compareContractors: Contractor[];
  onRemoveCompare: (id: string) => void;
  onLoadPresetCompare: () => void;
  onSelectContractorDossier: (contractorId: string) => void;
  onRequestQuote: (contractor: Contractor) => void;
  onAwardToWorkspace: (contractorId: string) => void;
  initialSubTab?: BidViewTab;
}

const FLAG_STYLES: Record<
  BidItemFlag,
  { label: string; badgeClass: string; cellBg: string }
> = {
  sesuai: {
    label: 'Sesuai SNI',
    badgeClass: 'bg-[#EAF3F0] text-[#0D8A62]',
    cellBg: '',
  },
  waspada: {
    label: 'Perlu Klarifikasi',
    badgeClass: 'bg-[#FEF3C7] text-[#92400E]',
    cellBg: 'bg-[#FFFBEB]/60',
  },
  celah_hilang: {
    label: 'Item Dihilangkan',
    badgeClass: 'bg-[#C23B3B] text-white',
    cellBg: 'bg-[#FDF2F2]/80',
  },
  downgrade: {
    label: 'Indikasi Downgrade',
    badgeClass: 'bg-[#C23B3B] text-white',
    cellBg: 'bg-[#FDF2F2]/80',
  },
};

export function BidLevelingView({
  compareContractors,
  onRemoveCompare,
  onLoadPresetCompare,
  onSelectContractorDossier,
  onRequestQuote,
  onAwardToWorkspace,
  initialSubTab = 'audit-rab',
}: BidLevelingViewProps) {
  const [subTab, setSubTab] = useState<BidViewTab>(initialSubTab);
  const [onlyRiskRows, setOnlyRiskRows] = useState(false);

  const bidSummaries = useMemo(() => computeBidSummaries(), []);

  const proposalColumns = useMemo(
    () =>
      BID_PROPOSALS_META.map((meta) => {
        const contractor = CONTRACTORS.find((c) => c.id === meta.contractorId)!;
        const summary = bidSummaries[meta.contractorId];
        return { meta, contractor, summary };
      }),
    [bidSummaries],
  );

  const chartData = useMemo(
    () =>
      proposalColumns.map(({ contractor, summary }) => ({
        name: contractor.name
          .replace('PT ', '')
          .replace('CV ', '')
          .split(' ')
          .slice(0, 2)
          .join(' '),
        fullName: contractor.name,
        penawaranAwal: Math.round(summary.quotedTotal / 1_000_000),
        biayaSiluman: Math.round(summary.hiddenCostRisk / 1_000_000),
      })),
    [proposalColumns],
  );

  const visibleRows = useMemo(() => {
    if (!onlyRiskRows) return BID_LEVELING_ROWS;
    return BID_LEVELING_ROWS.filter((row) =>
      Object.values(row.quotes).some((q) => q.flag !== 'sesuai'),
    );
  }, [onlyRiskRows]);

  const maxScore = Math.max(...compareContractors.map((c) => c.antiNdobolScore), 0);
  const maxRab = Math.max(...compareContractors.map((c) => c.rabAccuracyPct), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-[#F7F6F5]"
    >
      {/* Architectural Header Strip */}
      <section className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          <div className="max-w-3xl">
            <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
              Audit Perbandingan RAB · Studi Kasus Solo Raya
            </span>
            <h1 className="mt-2 text-3xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Bandingkan penawaran{' '}
              <strong className="font-bold">secara setara per paket</strong>
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#586360]">
              Penawaran termurah di halaman depan sering berubah menjadi biaya terbesar
              saat proyek berjalan karena pos vital dikosongkan. Kurator kami merapikan 3
              proposal ke dalam 8 paket kerja yang sama agar setiap selisih terlihat jelas
              sebelum kontrak diteken.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E8C5B5]">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          {/* Sub-Tabs: Audit 3 Penawaran vs Perbandingan Profil Direktori */}
          <Tabs.Root
            value={subTab}
            onValueChange={(v) => setSubTab(v as BidViewTab)}
          >
            <Tabs.List
              aria-label="Mode perbandingan OraNdobol"
              className="inline-flex gap-1 rounded-xl border border-[#DCD5CE] bg-white p-1"
            >
          <Tabs.Trigger
            value="audit-rab"
            className={cn(
              'relative rounded-xl px-4 py-2 text-xs font-bold transition-colors',
              subTab === 'audit-rab'
                ? 'text-white'
                : 'text-[#586360] hover:text-[#161B1A]',
            )}
          >
            {subTab === 'audit-rab' && (
              <motion.span
                layoutId="bid-subtab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-xl bg-[#0F2C26]"
              />
            )}
            <span className="relative z-10">Audit 3 Penawaran RAB (Studi Kasus)</span>
          </Tabs.Trigger>

          <Tabs.Trigger
            value="profil"
            className={cn(
              'relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors',
              subTab === 'profil'
                ? 'text-white'
                : 'text-[#586360] hover:text-[#161B1A]',
            )}
          >
            {subTab === 'profil' && (
              <motion.span
                layoutId="bid-subtab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-xl bg-[#0F2C26]"
              />
            )}
            <span className="relative z-10">Perbandingan Profil Shortlist</span>
            <span
              className={cn(
                'relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                subTab === 'profil'
                  ? 'bg-white/20 text-white'
                  : 'bg-[#F8F7F4] text-[#0F2C26]',
              )}
            >
              {compareContractors.length}/4
            </span>
          </Tabs.Trigger>
        </Tabs.List>

        {/* TAB 1: Line-by-Line Bid Leveling */}
        <Tabs.Content value="audit-rab" className="mt-6 space-y-6">
          {/* Scenario & Curator Executive Insight + Recharts Stacked Bar */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-[#DCD5CE] bg-white p-6 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#0D8A62] uppercase">
                    Proyek Pembanding · {BID_SCENARIO_CONTEXT.location}
                  </span>
                  <span className="rounded-full bg-[#F8F7F4] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0F2C26]">
                    Wajar: {formatRupiahShort(BID_SCENARIO_CONTEXT.fairMarketMin)}–
                    {formatRupiahShort(BID_SCENARIO_CONTEXT.fairMarketMax)}
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-extrabold text-[#161B1A]">
                  {BID_SCENARIO_CONTEXT.title}
                </h2>
                <p className="mt-1 text-xs text-[#586360]">
                  Target Spesifikasi: {BID_SCENARIO_CONTEXT.specTarget}
                </p>

                <div className="mt-4 rounded-2xl border border-[#C86432]/30 bg-[#FDF1EB]/70 p-4 text-xs leading-relaxed text-[#161B1A]">
                  <div className="flex items-center gap-1.5 font-extrabold text-[#B05326]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C86432]" />
                    <span>Ringkasan Audit {BID_SCENARIO_CONTEXT.curatorName}</span>
                  </div>
                  <p className="mt-1.5">{BID_SCENARIO_CONTEXT.curatorHeadline}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E6E2D8] pt-3 text-[11px] text-[#586360]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0F2C26]" />
                  Harga Penawaran di Kertas
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C23B3B]" />
                  Estimasi Biaya Siluman &amp; Celah Tersembunyi
                </span>
              </div>
            </div>

            {/* Recharts Stacked Comparison: Quoted Price vs Hidden Cost Risk */}
            <div className="rounded-xl border border-[#DCD5CE] bg-white p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-[#161B1A]">
                    Harga Awal vs Estimasi Biaya Riil (Juta Rupiah)
                  </h3>
                  <p className="text-xs text-[#586360]">
                    Menunjukkan biaya aktual setelah item hilang &amp; downgrade dikoreksi ke standar SNI.
                  </p>
                </div>
                <InfoTooltip
                  label="Cara membaca grafik biaya riil"
                  content="Batang hijau tua adalah angka penawaran awal dari kontraktor. Batang merah di atasnya adalah estimasi biaya riil untuk menutup item yang dihilangkan (MEP, waterproofing, drainase) atau memperbaiki downgrade besi."
                />
              </div>

              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 12, left: 6, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFECE4" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: '#161B1A', fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      width={68}
                      tick={{ fontSize: 11, fill: '#586360', fontFamily: 'Google Sans, Plus Jakarta Sans, sans-serif' }}
                      axisLine={false}
                      tickLine={false}
                      unit=" Jt"
                    />
                    <RechartsTooltip
                      cursor={{ fill: '#F8F7F4' }}
                      contentStyle={{
                        backgroundColor: '#0F2C26',
                        border: 'none',
                        borderRadius: '12px',
                        color: '#F8F7F4',
                        fontSize: '12px',
                      }}
                      formatter={(val, name) => [
                        `Rp ${String(val)} Jt`,
                        name === 'penawaranAwal'
                          ? 'Penawaran Awal'
                          : 'Potensi Biaya Siluman',
                      ]}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                      formatter={(value) =>
                        value === 'penawaranAwal'
                          ? 'Harga Penawaran Awal'
                          : 'Potensi Biaya Siluman / Celah'
                      }
                    />
                    <Bar
                      dataKey="penawaranAwal"
                      stackId="a"
                      fill="#0F2C26"
                      radius={[0, 0, 0, 0]}
                      maxBarSize={56}
                    />
                    <Bar
                      dataKey="biayaSiluman"
                      stackId="a"
                      fill="#C23B3B"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={56}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* 3 Proposal Executive Summary Cards */}
          <div className="grid gap-5 lg:grid-cols-3">
            {proposalColumns.map(({ meta, contractor, summary }) => (
              <div
                key={contractor.id}
                className={cn(
                  'flex flex-col justify-between rounded-xl border bg-white p-5',
                  meta.recommended
                    ? 'border-[#0D8A62] ring-1 ring-[#0D8A62]/25'
                    : meta.blocked
                      ? 'border-[#C23B3B]/45 bg-[#FDF2F2]/25'
                      : 'border-[#DCD5CE]',
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    {meta.recommended ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0D8A62] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <Award className="h-3.5 w-3.5" />
                        Rekomendasi Kurator
                      </span>
                    ) : meta.blocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C23B3B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        Terdeteksi Harga Pancingan
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">
                        <MinusCircle className="h-3.5 w-3.5" />
                        Perlu Revisi Scope
                      </span>
                    )}
                    <span className="font-mono text-xs font-extrabold text-[#0F2C26] tabular-nums">
                      Skor {contractor.antiNdobolScore}/100
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-extrabold text-[#161B1A]">
                    {contractor.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#586360]">
                    Durasi {meta.durationMonths} bln · {meta.paymentTermsLabel}
                  </p>

                  {/* Initial vs Real Total Box */}
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F8F7F4] p-3 text-xs">
                    <div>
                      <div className="text-[10px] font-semibold text-[#586360] uppercase">
                        Harga di Kertas
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-bold text-[#161B1A] tabular-nums">
                        {formatRupiahShort(summary.quotedTotal)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold text-[#586360] uppercase">
                        Estimasi Riil SNI
                      </div>
                      <div
                        className={cn(
                          'mt-0.5 font-mono text-sm font-extrabold tabular-nums',
                          summary.hiddenCostRisk > 100_000_000
                            ? 'text-[#C23B3B]'
                            : summary.hiddenCostRisk > 0
                              ? 'text-[#B45309]'
                              : 'text-[#0D8A62]',
                        )}
                      >
                        {formatRupiahShort(summary.estimatedRealTotal)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                    <span
                      className={cn(
                        'rounded-lg px-2 py-1 font-mono font-bold',
                        summary.hiddenCostRisk > 0
                          ? 'bg-[#FDF2F2] text-[#C23B3B]'
                          : 'bg-[#EAF3F0] text-[#0D8A62]',
                      )}
                    >
                      {summary.hiddenCostRisk > 0
                        ? `+${formatRupiahShort(summary.hiddenCostRisk)} potensi celah`
                        : 'Rp 0 celah tersembunyi'}
                    </span>
                    <span className="rounded-lg bg-[#F8F7F4] px-2 py-1 font-semibold text-[#586360]">
                      {meta.warrantyLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#586360]">
                    {meta.curatorSummary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#E6E2D8] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectContractorDossier(contractor.id)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E6E2D8] bg-white px-3 py-2 text-xs font-bold text-[#161B1A] hover:border-[#0F2C26]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Dossier</span>
                  </button>

                  {meta.blocked ? (
                    <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#C23B3B]/35 bg-[#FDF2F2] px-3 py-2 text-[11px] font-bold text-[#C23B3B]">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                      <span>Diblokir dari Escrow</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAwardToWorkspace(contractor.id)}
                      className={cn(
                        'inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition-colors',
                        meta.recommended
                          ? 'bg-[#C86432] hover:bg-[#B05326]'
                          : 'bg-[#0F2C26] hover:bg-[#174037]',
                      )}
                    >
                      <span>Pilih &amp; Masuk Escrow</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Detailed 8-Package Bid Leveling Table */}
          <div className="overflow-hidden rounded-xl border border-[#DCD5CE] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD5CE] bg-[#EFEBE9]/70 px-5 py-4">
              <div>
                <h3 className="text-sm font-extrabold text-[#161B1A]">
                  Bedah 8 Paket Pekerjaan RAB (Perbandingan Setara)
                </h3>
                <p className="text-xs text-[#586360]">
                  Sorotan merah menandai paket yang belum dimasukkan ke RAB atau
                  mengalami penurunan mutu material dari target SNI.
                </p>
              </div>
              <button
                type="button"
                aria-pressed={onlyRiskRows}
                onClick={() => setOnlyRiskRows((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors',
                  onlyRiskRows
                    ? 'border-[#C23B3B] bg-[#C23B3B] text-white'
                    : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]',
                )}
              >
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {onlyRiskRows
                    ? 'Menampilkan Baris Bermasalah Saja'
                    : 'Sorot Hanya Celah & Risiko'}
                </span>
              </button>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-label="Tabel perbandingan 8 paket pekerjaan RAB"
              className="orandobol-table-wrapper"
            >
              <table className="w-full min-w-[860px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E6E2D8] bg-[#F8F7F4]/80">
                    <th className="sticky left-0 z-10 w-64 border-b border-[#E6E2D8] bg-[#F8F7F4] px-4 py-3.5 font-extrabold text-[#0F2C26]">
                      Paket Pekerjaan &amp; Benchmark SNI
                    </th>
                    {proposalColumns.map(({ contractor }) => (
                      <th
                        key={contractor.id}
                        className="min-w-[215px] border-b border-[#E6E2D8] px-4 py-3.5 font-extrabold text-[#161B1A]"
                      >
                        <div>{contractor.name}</div>
                        <div className="mt-0.5 font-mono text-[10px] font-semibold text-[#586360]">
                          Skor {contractor.antiNdobolScore}/100
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2D8]">
                  {visibleRows.map((row) => (
                    <tr key={row.id} className="align-top">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-white px-4 py-4 text-left font-normal"
                      >
                        <div className="font-extrabold text-[#161B1A]">
                          {row.workPackage}
                        </div>
                        <p className="mt-1 text-[11px] leading-snug text-[#586360]">
                          {row.description}
                        </p>
                        <div className="mt-2 inline-block rounded-lg bg-[#F8F7F4] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0F2C26] tabular-nums">
                          Wajar: {formatRupiahShort(row.benchmarkMin)}–
                          {formatRupiahShort(row.benchmarkMax)}
                        </div>
                      </th>

                      {proposalColumns.map(({ contractor }) => {
                        const q = row.quotes[contractor.id];
                        const style = FLAG_STYLES[q.flag];
                        return (
                          <td
                            key={contractor.id}
                            className={cn('px-4 py-4', style.cellBg)}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={cn(
                                  'font-mono text-sm font-extrabold tabular-nums',
                                  q.amount === null
                                    ? 'text-[#C23B3B]'
                                    : q.flag === 'downgrade'
                                      ? 'text-[#C23B3B]'
                                      : 'text-[#161B1A]',
                                )}
                              >
                                {q.amount === null
                                  ? 'Tidak Masuk (Rp 0)'
                                  : formatRupiahShort(q.amount)}
                              </span>
                              <span
                                className={cn(
                                  'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold',
                                  style.badgeClass,
                                )}
                              >
                                {style.label}
                              </span>
                            </div>

                            <p className="mt-1.5 text-[11px] leading-snug text-[#161B1A]/85">
                              {q.specSummary}
                            </p>

                            {q.curatorNote && (
                              <div className="mt-2 rounded-xl border border-[#C23B3B]/20 bg-white/85 px-2.5 py-1.5 text-[11px] leading-snug text-[#991B1B]">
                                <strong>Catatan Kurator:</strong> {q.curatorNote}
                                {q.estimatedHiddenCost > 0 && (
                                  <span className="mt-0.5 block font-mono font-bold text-[#C23B3B]">
                                    Estimasi celah: +
                                    {formatRupiahShort(q.estimatedHiddenCost)}
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Tabs.Content>

        {/* TAB 2: Shortlist Contractor Profile Matrix */}
        <Tabs.Content value="profil" className="mt-6">
          {compareContractors.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#E6E2D8] bg-white p-12 text-center">
              <Scale className="mx-auto h-8 w-8 text-[#C86432]" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-extrabold text-[#161B1A]">
                Belum Ada Kontraktor dalam Daftar Shortlist
              </h3>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#586360]">
                Pilih hingga 4 kontraktor dari Direktori Solo Raya, atau muat contoh
                perbandingan instan 3 tingkatan kualitas sekaligus.
              </p>
              <button
                type="button"
                onClick={onLoadPresetCompare}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#C86432] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#B05326]"
              >
                <span>Muat Demo: Unggul vs B Aja vs Risiko Ndobol</span>
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-[#E6E2D8] bg-white shadow-2xs">
              <div
                tabIndex={0}
                role="region"
                aria-label="Tabel perbandingan profil kontraktor"
                className="orandobol-table-wrapper p-5"
              >
                <table className="w-full min-w-[680px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E6E2D8]">
                      <th className="w-48 py-3 pr-4 font-bold text-[#586360] uppercase">
                        Metrik Audit
                      </th>
                      {compareContractors.map((c) => (
                        <th key={c.id} className="min-w-[200px] px-4 py-3 align-top">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] font-bold text-[#586360]">
                                {c.verificationId}
                              </span>
                              <div className="mt-0.5 text-sm font-extrabold text-[#161B1A]">
                                {c.name}
                              </div>
                              <div className="mt-0.5 text-[11px] font-medium text-[#586360]">
                                {c.headquarters}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveCompare(c.id)}
                              title="Hapus dari perbandingan"
                              className="rounded-lg p-1.5 text-[#586360] hover:bg-[#FDF2F2] hover:text-[#C23B3B]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E2D8]">
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">Status Audit</td>
                      {compareContractors.map((c) => (
                        <td key={c.id} className="px-4 py-3.5">
                          {c.qualityTier === 'unggul' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3F0] px-2.5 py-1 text-[11px] font-bold text-[#0D8A62]">
                              <BadgeCheck className="h-3.5 w-3.5" />
                              Unggul
                            </span>
                          )}
                          {c.qualityTier === 'cukup' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-bold text-[#92400E]">
                              <MinusCircle className="h-3.5 w-3.5" />
                              Cukup (B Aja)
                            </span>
                          )}
                          {c.qualityTier === 'buruk' && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF2F2] px-2.5 py-1 text-[11px] font-bold text-[#C23B3B]">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              Risiko Ndobol
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Skor Anti-Ndobol
                      </td>
                      {compareContractors.map((c) => (
                        <td
                          key={c.id}
                          className={cn(
                            'px-4 py-3.5 font-mono text-sm font-extrabold tabular-nums',
                            c.antiNdobolScore < 50
                              ? 'bg-[#FDF2F2]/70 text-[#C23B3B]'
                              : c.antiNdobolScore === maxScore
                                ? 'bg-[#EAF3F0]/60 text-[#0D8A62]'
                                : 'text-[#0F2C26]',
                          )}
                        >
                          {c.antiNdobolScore}/100
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">Akurasi RAB</td>
                      {compareContractors.map((c) => (
                        <td
                          key={c.id}
                          className={cn(
                            'px-4 py-3.5 font-mono font-bold tabular-nums',
                            c.rabAccuracyPct < 75
                              ? 'bg-[#FDF2F2]/70 text-[#C23B3B]'
                              : c.rabAccuracyPct === maxRab
                                ? 'bg-[#EAF3F0]/60 text-[#0D8A62]'
                                : 'text-[#161B1A]',
                          )}
                        >
                          {c.rabAccuracyPct.toFixed(1).replace('.', ',')}%
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Kisaran Biaya/m²
                      </td>
                      {compareContractors.map((c) => (
                        <td
                          key={c.id}
                          className="px-4 py-3.5 font-mono font-bold text-[#161B1A] tabular-nums"
                        >
                          {formatRupiahShort(c.priceMinPerM2)} –{' '}
                          {formatRupiahShort(c.priceMaxPerM2)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-[#161B1A]">
                        Rating &amp; Sengketa
                      </td>
                      {compareContractors.map((c) => (
                        <td key={c.id} className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 font-mono font-bold">
                              <Star className="h-3.5 w-3.5 fill-[#C86432] text-[#C86432]" />
                              {c.rating.toFixed(1)}
                            </span>
                            {c.disputeCount === 0 ? (
                              <span className="inline-flex items-center gap-1 text-[#0D8A62] font-bold">
                                <CheckCircle2 className="h-3.5 w-3.5" />0 Sengketa
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#C23B3B] font-bold">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                {c.disputeCount} Sengketa
                              </span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-4 pr-4 font-bold text-[#161B1A]">Aksi</td>
                      {compareContractors.map((c) => (
                        <td key={c.id} className="px-4 py-4">
                          {c.qualityTier === 'buruk' ? (
                            <span className="inline-flex w-full items-center justify-center gap-1 rounded-xl border border-[#C23B3B]/35 bg-[#FDF2F2] px-3 py-2 text-[11px] font-bold text-[#C23B3B]">
                              <ShieldAlert className="h-3.5 w-3.5" />
                              Pengajuan Diblokir
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onRequestQuote(c)}
                              className="w-full rounded-xl bg-[#C86432] px-3 py-2 text-xs font-bold text-white hover:bg-[#B05326]"
                            >
                              Minta Penawaran
                            </button>
                          )}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </Tabs.Content>
      </Tabs.Root>
        </div>
      </section>
    </motion.div>
  );
}
