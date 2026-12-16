import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  Lock,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Unlock,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Accordion } from 'radix-ui';
import { toast } from 'sonner';
import { CONTRACTORS } from '../data/contractors';
import { CONTRACTOR_FORENSICS } from '../data/forensics';
import {
  INITIAL_CHANGE_ORDERS,
  INITIAL_PUNCH_LIST,
  INITIAL_WORKSPACE_MILESTONES,
  WORKSPACE_PROJECT_META,
} from '../data/workspaceDemo';
import type {
  ChangeOrderRequest,
  PunchListItem,
  WorkspaceMilestone,
} from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRupiah, formatRupiahShort } from '../utils/format';

interface ProjectWorkspaceViewProps {
  contractorId: string;
  onOpenContractorDossier: (contractorId: string) => void;
}

export function ProjectWorkspaceView({
  contractorId,
  onOpenContractorDossier,
}: ProjectWorkspaceViewProps) {
  const [milestones, setMilestones] = useState<WorkspaceMilestone[]>(
    INITIAL_WORKSPACE_MILESTONES,
  );
  const [expandedMilestoneId, setExpandedMilestoneId] = useState<string>('ms-3');
  const [changeOrders, setChangeOrders] = useState<ChangeOrderRequest[]>(
    INITIAL_CHANGE_ORDERS,
  );
  const [punchList, setPunchList] = useState<PunchListItem[]>(INITIAL_PUNCH_LIST);

  const contractor =
    CONTRACTORS.find((c) => c.id === contractorId) ??
    CONTRACTORS.find((c) => c.id === WORKSPACE_PROJECT_META.defaultContractorId) ??
    CONTRACTORS[0];

  const forensics = CONTRACTOR_FORENSICS[contractor.id];

  const totals = useMemo(() => {
    const approvedAddenda = changeOrders
      .filter((co) => co.status === 'approved')
      .reduce((sum, co) => sum + co.requestedAmount, 0);
    const totalContract = WORKSPACE_PROJECT_META.lockedContractValue + approvedAddenda;
    const releasedAmount = milestones
      .filter((m) => m.status === 'released')
      .reduce((sum, m) => sum + m.amount, 0);
    const retentionAmount =
      milestones.find((m) => m.id === 'ms-5')?.amount ?? 50_500_000;
    const heldInEscrow = Math.max(0, totalContract - releasedAmount);
    const progressPct = milestones
      .filter((m) => m.status === 'released')
      .reduce((sum, m) => sum + m.percentage, 0);

    return {
      approvedAddenda,
      totalContract,
      releasedAmount,
      heldInEscrow,
      retentionAmount,
      progressPct,
    };
  }, [milestones, changeOrders]);

  const handleReleaseMilestone = (id: string) => {
    const target = milestones.find((m) => m.id === id);
    if (!target) return;

    setMilestones((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, status: 'released', releasedDate: 'Hari Ini · Terverifikasi' }
          : m,
      ),
    );
    toast.success(`${target.stage} (${formatRupiahShort(target.amount)}) berhasil dicairkan`, {
      description: `Dana escrow diteruskan ke ${contractor.name} setelah bukti lapangan Anda setujui.`,
    });
  };

  const handleDisputeMilestone = (id: string) => {
    const target = milestones.find((m) => m.id === id);
    if (!target) return;

    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: 'disputed' } : m)),
    );
    toast.warning(`Pencairan ${target.stage} ditahan sementara`, {
      description:
        'Kurator Ir. Bagus Pradipta akan menjadwalkan pemeriksaan ulang di lapangan maksimal 2×24 jam.',
    });
  };

  const handleChangeOrderDecision = (
    id: string,
    decision: 'approved' | 'rejected',
  ) => {
    const target = changeOrders.find((co) => co.id === id);
    if (!target) return;

    setChangeOrders((prev) =>
      prev.map((co) => (co.id === id ? { ...co, status: decision } : co)),
    );

    if (decision === 'approved') {
      toast.success(`${target.code} disetujui (+${formatRupiahShort(target.requestedAmount)})`, {
        description: 'Nilai kontrak terkunci diperbarui secara transparan dengan persetujuan tertulis.',
      });
    } else {
      toast.info(`${target.code} ditolak, anggaran tetap terkunci`, {
        description: 'Tidak ada biaya tambahan yang dibebankan ke kontrak awal.',
      });
    }
  };

  const handleTogglePunchItem = (id: string) => {
    setPunchList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  const handleResetSimulation = () => {
    setMilestones(INITIAL_WORKSPACE_MILESTONES);
    setExpandedMilestoneId('ms-3');
    setChangeOrders(INITIAL_CHANGE_ORDERS);
    setPunchList(INITIAL_PUNCH_LIST);
    toast.info('Simulasi Workspace Proyek dikembalikan ke kondisi awal.');
  };

  const completedPunchCount = punchList.filter((i) => i.checked).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="border-b border-[#E8C5B5] bg-[#F7F6F5]"
    >
      <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
      {/* Top Workspace Header */}
      <div className="bg-blueprint-dark overflow-hidden rounded-2xl p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D8A62] px-3 py-1 text-[11px] font-bold text-white">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Proyek Aktif · Proteksi Escrow OraNdobol
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#EAF3F0]">
                {WORKSPACE_PROJECT_META.projectCode}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {WORKSPACE_PROJECT_META.projectName}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#EAF3F0]/85">
              <span>{WORKSPACE_PROJECT_META.location}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenContractorDossier(contractor.id)}
                className="inline-flex items-center gap-1 font-bold text-[#6EE7B7] underline-offset-2 hover:underline"
              >
                <span>Kontraktor: {contractor.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs text-[#EAF3F0]">
              <Calendar className="h-3.5 w-3.5 text-[#6EE7B7]" aria-hidden="true" />
              <span>
                Target Serah Terima:{' '}
                <strong className="font-mono text-white">
                  {WORKSPACE_PROJECT_META.targetHandover}
                </strong>
              </span>
            </span>
            <button
              type="button"
              onClick={handleResetSimulation}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Simulasi</span>
            </button>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#EAF3F0]">
              Progres Fisik &amp; Pencairan Terverifikasi
            </span>
            <span className="font-mono text-sm font-extrabold text-[#6EE7B7] tabular-nums">
              {totals.progressPct}% Selesai
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={false}
              animate={{ width: `${totals.progressPct}%` }}
              transition={{ type: 'spring', stiffness: 220, damping: 28 }}
              className="h-full rounded-full bg-gradient-to-r from-[#0D8A62] to-[#4ADE80]"
            />
          </div>
        </div>

        {/* 4 Live Escrow Vault KPIs */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <div className="text-[11px] font-semibold text-[#EAF3F0]/75">
              Kontrak RAB Terkunci
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-white tabular-nums sm:text-xl">
              {formatRupiahShort(totals.totalContract)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#6EE7B7]">
              {totals.approvedAddenda > 0
                ? `Termasuk Addendum +${formatRupiahShort(totals.approvedAddenda)}`
                : '0% biaya siluman'}
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <div className="text-[11px] font-semibold text-[#EAF3F0]/75">
              Sudah Cair ke Kontraktor
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-[#6EE7B7] tabular-nums sm:text-xl">
              {formatRupiahShort(totals.releasedAmount)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#EAF3F0]/75">
              {milestones.filter((m) => m.status === 'released').length} dari 5 tahap lunas
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <div className="text-[11px] font-semibold text-[#EAF3F0]/75">
              Tertahan Aman di Escrow
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-white tabular-nums sm:text-xl">
              {formatRupiahShort(totals.heldInEscrow)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#EAF3F0]/75">
              Cair hanya atas izin Anda
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <div className="text-[11px] font-semibold text-[#EAF3F0]/75">
              Dana Retensi 90 Hari (5%)
            </div>
            <div className="mt-1 font-mono text-lg font-extrabold text-[#FCD34D] tabular-nums sm:text-xl">
              {formatRupiahShort(totals.retentionAmount)}
            </div>
            <div className="mt-0.5 text-[11px] text-[#EAF3F0]/75">
              Jaminan bebas bocor &amp; retak
            </div>
          </div>
        </div>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="mt-8 grid items-start gap-7 lg:grid-cols-12">
        {/* Left: Interactive 5-Milestone Escrow Flow + Change Order Gate */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {/* 5 Progress-Based Milestones */}
          <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E2D8] pb-4">
              <div>
                <h2 className="text-base font-extrabold text-[#161B1A]">
                  Alur Pembayaran Termin Berbasis Progres (Escrow)
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-[#586360]">
                  Setiap tahap baru cair setelah foto progres dan cek merek material Anda
                  setujui. Tinjau bukti lapangan pada <strong>Termin 3</strong> untuk
                  mencoba pencairan dana.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3F0] px-2.5 py-1 text-[11px] font-bold text-[#0D8A62]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Rekening Terproteksi
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {milestones.map((ms) => {
                const isExpanded = expandedMilestoneId === ms.id;
                const isReleased = ms.status === 'released';
                const isAwaiting = ms.status === 'awaiting_approval';
                const isDisputed = ms.status === 'disputed';

                return (
                  <div
                    key={ms.id}
                    className={cn(
                      'overflow-hidden rounded-2xl border transition-all',
                      isAwaiting
                        ? 'border-[#C86432] bg-[#FDF1EB]/35 ring-1 ring-[#C86432]/25'
                        : isDisputed
                          ? 'border-[#C23B3B] bg-[#FDF2F2]/40'
                          : isReleased
                            ? 'border-[#0D8A62]/25 bg-[#EAF3F0]/30'
                            : 'border-[#E6E2D8] bg-[#F8F7F4]/50',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedMilestoneId(isExpanded ? '' : ms.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className={cn(
                            'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white',
                            isReleased
                              ? 'bg-[#0D8A62]'
                              : isAwaiting
                                ? 'bg-[#C86432]'
                                : isDisputed
                                  ? 'bg-[#C23B3B]'
                                  : 'bg-[#586360]/50',
                          )}
                        >
                          {isReleased ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : isAwaiting ? (
                            <Unlock className="h-4 w-4" />
                          ) : isDisputed ? (
                            <AlertTriangle className="h-4 w-4" />
                          ) : (
                            <Lock className="h-4 w-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-extrabold text-[#0F2C26]">
                              {ms.stage} ({ms.percentage}%)
                            </span>
                            <span
                              className={cn(
                                'rounded-full px-2 py-0.5 text-[10px] font-bold',
                                isReleased
                                  ? 'bg-[#EAF3F0] text-[#0D8A62]'
                                  : isAwaiting
                                    ? 'bg-[#C86432] text-white'
                                    : isDisputed
                                      ? 'bg-[#C23B3B] text-white'
                                      : 'bg-[#E6E2D8] text-[#586360]',
                              )}
                            >
                              {isReleased
                                ? `Cair · ${ms.releasedDate}`
                                : isAwaiting
                                  ? 'Menunggu Verifikasi Anda'
                                  : isDisputed
                                    ? 'Dana Ditahan (Revisi)'
                                    : `Terkunci · Est. ${ms.targetDate}`}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-xs font-bold text-[#161B1A]">
                            {ms.title}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-xs font-extrabold text-[#161B1A] tabular-nums sm:text-sm">
                          {formatRupiahShort(ms.amount)}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-[#586360] transition-transform',
                            isExpanded && 'rotate-180',
                          )}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-[#E6E2D8]/80 bg-white p-4">
                        <div className="grid gap-4 sm:grid-cols-12">
                          <div className="min-w-0 overflow-hidden rounded-xl border border-[#E6E2D8] sm:col-span-5">
                            <img
                              src={ms.evidencePhoto}
                              alt={`Bukti inspeksi ${ms.stage}`}
                              className="h-36 w-full object-cover"
                            />
                            <div className="bg-[#F8F7F4] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#586360]">
                              Inspektor: {ms.inspectorName}
                            </div>
                          </div>

                          <div className="min-w-0 sm:col-span-7">
                            <div className="text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                              Laporan Bukti Lapangan
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-[#161B1A]">
                              {ms.evidenceCaption}
                            </p>

                            <div className="mt-3 space-y-1.5">
                              {ms.materialChecks.map((chk) => (
                                <div
                                  key={chk.label}
                                  className="flex min-w-0 items-center gap-2 rounded-lg bg-[#F8F7F4] px-2.5 py-1.5 text-[11px]"
                                >
                                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                                  <span className="shrink-0 font-bold text-[#161B1A]">
                                    {chk.label}:
                                  </span>
                                  <span className="min-w-0 truncate text-[#586360]">
                                    {chk.spec}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {(isAwaiting || isDisputed) && (
                          <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E6E2D8] pt-4">
                            {!isDisputed && (
                              <button
                                type="button"
                                onClick={() => handleDisputeMilestone(ms.id)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#C23B3B]/40 bg-[#FDF2F2] px-4 py-2 text-xs font-bold text-[#C23B3B] transition-colors hover:bg-[#fee2e2]"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                                <span>Tahan Dana &amp; Minta Perbaikan</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleReleaseMilestone(ms.id)}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D8A62] px-5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#0a714f]"
                            >
                              <BadgeCheck className="h-4 w-4" />
                              <span>
                                {isDisputed
                                  ? 'Konfirmasi Perbaikan & Cairkan Termin'
                                  : `Setujui Bukti & Cairkan ${formatRupiahShort(ms.amount)}`}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Change Order / Addendum Review Gate (Block Price Assurance) */}
          <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#E6E2D8] pb-4">
              <div>
                <h2 className="text-base font-extrabold text-[#161B1A]">
                  Gerbang Persetujuan Addendum / Change Order
                </h2>
                <p className="mt-0.5 text-xs text-[#586360]">
                  Tidak ada biaya tambahan yang sah tanpa audit harga wajar kurator dan
                  persetujuan Anda.
                </p>
              </div>
              <span className="rounded-full bg-[#FDF1EB] px-2.5 py-1 font-mono text-[11px] font-bold text-[#C86432]">
                {changeOrders.length} Pengajuan
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {changeOrders.map((co) => (
                <div
                  key={co.id}
                  className={cn(
                    'rounded-2xl border p-4',
                    co.status === 'approved'
                      ? 'border-[#0D8A62]/30 bg-[#EAF3F0]/40'
                      : co.status === 'rejected'
                        ? 'border-[#E6E2D8] bg-[#F8F7F4] opacity-75'
                        : 'border-[#C86432]/35 bg-[#FDF1EB]/40',
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-[#0F2C26] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          {co.code}
                        </span>
                        <span className="text-[11px] font-semibold text-[#586360]">
                          {co.requestedBy}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-sm font-extrabold text-[#161B1A]">
                        {co.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#586360]">{co.reason}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-base font-extrabold text-[#0F2C26] tabular-nums">
                        +{formatRupiah(co.requestedAmount)}
                      </div>
                      <div className="text-[10px] font-semibold text-[#0D8A62]">
                        {co.fairMarketRange}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-[#0D8A62]/20 bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#0F2C26]">
                    <strong>Review Harga Kurator:</strong> {co.curatorNote}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      Status:{' '}
                      <span
                        className={cn(
                          co.status === 'approved'
                            ? 'text-[#0D8A62]'
                            : co.status === 'rejected'
                              ? 'text-[#C23B3B]'
                              : 'text-[#C86432]',
                        )}
                      >
                        {co.status === 'approved'
                          ? 'Disetujui & Masuk Kontrak'
                          : co.status === 'rejected'
                            ? 'Ditolak (Biaya Tetap Terkunci)'
                            : 'Menunggu Keputusan Pemilik'}
                      </span>
                    </span>

                    {co.status === 'pending' && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleChangeOrderDecision(co.id, 'rejected')}
                          className="rounded-xl border border-[#E6E2D8] bg-white px-3.5 py-2 text-xs font-bold text-[#586360] hover:border-[#C23B3B] hover:text-[#C23B3B]"
                        >
                          Tolak
                        </button>
                        <button
                          type="button"
                          onClick={() => handleChangeOrderDecision(co.id, 'approved')}
                          className="rounded-xl bg-[#0F2C26] px-4 py-2 text-xs font-bold text-white hover:bg-[#174037]"
                        >
                          Setujui Addendum
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dedicated Kurator Card, Punch List & 7-Point SPK Accordion */}
        <div className="min-w-0 space-y-6 lg:col-span-5">
          {/* Dedicated Kurator / Project Planner */}
          <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F2C26] text-[#6EE7B7]">
                <UserCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#0D8A62] uppercase">
                  Kurator Proyek Khusus
                </span>
                <h2 className="mt-0.5 text-base font-extrabold text-[#161B1A]">
                  {WORKSPACE_PROJECT_META.curator.name}
                </h2>
                <p className="text-xs text-[#586360]">
                  {WORKSPACE_PROJECT_META.curator.role}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F8F7F4] p-3.5 text-xs text-[#161B1A]">
              <div className="font-bold text-[#0F2C26]">Aktivitas Lapangan Terbaru</div>
              <p className="mt-1 text-[#586360]">
                {WORKSPACE_PROJECT_META.curator.lastVisit} · Seluruh sampel material besi,
                baja ringan, dan pipa PPR sesuai spesifikasi SPK.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                toast.success('Permintaan jadwal site visit terkirim', {
                  description: `${WORKSPACE_PROJECT_META.curator.name} akan mengonfirmasi slot kunjungan lapangan di ${WORKSPACE_PROJECT_META.location}.`,
                })
              }
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0F2C26] bg-white px-4 py-2.5 text-xs font-bold text-[#0F2C26] transition-colors hover:bg-[#0F2C26] hover:text-white"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Jadwalkan Kunjungan Lapangan / Konsultasi</span>
            </button>
          </div>

          {/* Interactive 90-Day Retention Punch List */}
          <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#161B1A]">
                <ClipboardCheck className="h-4 w-4 text-[#C86432]" aria-hidden="true" />
                <span>Punch List Serah Terima &amp; Retensi 90 Hari</span>
              </h2>
              <span className="rounded-full bg-[#EAF3F0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0D8A62] tabular-nums">
                {completedPunchCount}/{punchList.length} Lulus
              </span>
            </div>
            <p className="mt-1 text-xs text-[#586360]">
              Dana retensi 5% ({formatRupiahShort(totals.retentionAmount)}) baru dilepas
              setelah seluruh poin ini tercentang lulus.
            </p>

            <div className="mt-4 space-y-2">
              {punchList.map((item) => (
                <label
                  key={item.id}
                  className={cn(
                    'flex cursor-pointer items-start gap-2.5 rounded-2xl border p-3 text-xs transition-colors',
                    item.checked
                      ? 'border-[#0D8A62]/25 bg-[#EAF3F0]/45'
                      : 'border-[#E6E2D8] bg-[#F8F7F4]/60 hover:border-[#0F2C26]/40',
                  )}
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => handleTogglePunchItem(item.id)}
                    className="mt-0.5 h-4 w-4 accent-[#0D8A62]"
                  />
                  <div>
                    <div
                      className={cn(
                        'font-bold',
                        item.checked
                          ? 'text-[#0F2C26] line-through opacity-80'
                          : 'text-[#161B1A]',
                      )}
                    >
                      {item.area} · {item.item}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#586360]">
                      Standar: {item.standard}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* 7-Point SPK Protection Summary */}
          <div className="rounded-xl border border-[#DCD5CE] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#161B1A]">
                <FileCheck2 className="h-4 w-4 text-[#0D8A62]" aria-hidden="true" />
                <span>Proteksi Kontrak SPK Aktif</span>
              </h2>
              <span className="font-mono text-xs font-bold text-[#0D8A62]">
                {forensics?.spkPassedCount ?? 7}/7 Klausul
              </span>
            </div>

            <Accordion.Root
              type="single"
              collapsible
              className="mt-3 divide-y divide-[#E6E2D8] rounded-xl border border-[#E6E2D8]"
            >
              {(forensics?.spkChecks ?? []).slice(0, 4).map((spk) => (
                <Accordion.Item key={spk.id} value={spk.id}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-bold text-[#161B1A] hover:bg-[#F8F7F4]">
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                        <span>{spk.title}</span>
                      </span>
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#586360] transition-transform group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="bg-[#F8F7F4]/70 px-3 pb-2.5 pl-8 text-[11px] leading-relaxed text-[#586360]">
                    {spk.detail}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}
