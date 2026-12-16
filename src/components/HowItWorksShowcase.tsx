import { useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  DollarSign,
  FileCheck2,
  HardHat,
  Home,
  MapPin,
  MessageSquare,
  Ruler,
  Scale,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTRACTORS } from '../data/contractors';
import { STOCK_PHOTOS } from '../data/stockPhotos';
import type { AppView } from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRupiahShort } from '../utils/format';

interface HowItWorksShowcaseProps {
  onOpenContractorById: (id: string) => void;
  onNavigateView: (view: AppView) => void;
  onOpenBrief: () => void;
}

const STEP_TABS = [
  { id: 0, label: 'Ceritakan proyek Anda', icon: ClipboardList },
  { id: 1, label: 'Temui kurator sipil', icon: UserCheck },
  { id: 2, label: 'Tinjau kandidat terbaik', icon: HardHat },
  { id: 3, label: 'Terhubung dengan kontraktor', icon: ShieldCheck },
  { id: 4, label: 'Bandingkan & pilih', icon: FileCheck2 },
] as const;

const FEATURED_IDS = ['pt-bengawan-karya', 'saka-solo-build', 'lawu-griya'];

const STEP4_THREADS: Record<
  string,
  {
    shortName: string;
    unread: number;
    contractorMsg: string;
    ownerReply: string;
    followUp: string;
  }
> = {
  'pt-bengawan-karya': {
    shortName: 'Bengawan Karya',
    unread: 1,
    contractorMsg:
      'Selamat siang Pak Hendra, kami sudah pelajari denah 190 m² di Banyuanyar. Apakah Kamis pukul 10.00 cocok untuk survei lokasi?',
    ownerReply:
      'Siang Pak, Kamis jam 10.00 cocok. Tolong siapkan rincian RAB 8 paket beserta spek besi SNI-nya ya.',
    followUp:
      'Siap Pak! Estimasi RAB itemized dan sampel sertifikat besi KS Ø13 kami kirim maksimal 2 hari setelah survei.',
  },
  'saka-solo-build': {
    shortName: 'Saka Solo',
    unread: 2,
    contractorMsg:
      'Halo Pak, terima kasih undangannya. Tim arsitek kami siap diskusi konsep tropis modern dan opsi efisiensi bukaan fasad.',
    ownerReply:
      'Baik Mas, saya tunggu jadwal pertemuannya bareng kurator OraNdobol di lokasi.',
    followUp:
      'Jadwal survei hari Jumat jam 14.00 sudah tercatat bersama Ir. Bagus Pradipta.',
  },
  'lawu-griya': {
    shortName: 'Lawu Griya',
    unread: 0,
    contractorMsg:
      'Halo Pak Hendra, kami lampirkan contoh hasil uji beton K-250 dari proyek rumah 2 lantai terbaru kami di Colomadu.',
    ownerReply:
      'Terima kasih Pak, sangat membantu. Nanti kita bandingkan detail penawarannya di tabel RAB.',
    followUp:
      'Siap Pak, seluruh item waterproofing dan drainase sudah kami masukkan lengkap di proposal.',
  },
};

function getChevronClipPath(index: number, total: number): string {
  if (index === 0) {
    return 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%)';
  }
  if (index === total - 1) {
    return 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 14px 50%)';
  }
  return 'polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%, 14px 50%)';
}

export function HowItWorksShowcase({
  onOpenContractorById,
  onNavigateView,
  onOpenBrief,
}: HowItWorksShowcaseProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [focusedContractorIdx, setFocusedContractorIdx] = useState<number>(0);
  const [activeChatIdx, setActiveChatIdx] = useState<number>(0);

  const previewContractors = FEATURED_IDS.map(
    (id) => CONTRACTORS.find((c) => c.id === id) ?? CONTRACTORS[0],
  );
  const currentContractor =
    previewContractors[focusedContractorIdx] ?? previewContractors[0];
  const activeChatContractor =
    previewContractors[activeChatIdx] ?? previewContractors[0];
  const activeThread =
    STEP4_THREADS[activeChatContractor.id] ?? STEP4_THREADS['pt-bengawan-karya'];

  const stepContractor = (delta: -1 | 1) => {
    setFocusedContractorIdx(
      (prev) =>
        (prev + delta + previewContractors.length) % previewContractors.length,
    );
  };

  return (
    <section
      id="cara-kerja"
      className="border-b border-[#E8C5B5] bg-white"
    >
      {/* Top Crisp-White to Soft-Tinted Shelf with Interlocking BuildZoom Chevron Stepper */}
      <div className="border-b border-[#EFEBE9] bg-gradient-to-b from-white via-white to-[#F7F6F5]/70 pt-16">
        <div className="block-rail-frame px-4 sm:px-9">
          <div className="text-center">
            <h2 className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Cara kerja <strong className="font-bold">OraNdobol</strong>{' '}
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('standar-verifikasi')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="align-middle text-xs font-medium text-[#C86432] hover:underline sm:text-sm"
              >
                (pelajari lebih lanjut)
              </button>
            </h2>
          </div>

          {/* Desktop Interlocking 5-Chevron Stepper (Locked Row Height, Merges Into White Stage) */}
          <div
            className="mx-auto mt-9 hidden h-[118px] max-w-5xl items-end lg:grid lg:grid-cols-5"
            role="tablist"
            aria-label="5 langkah cara kerja OraNdobol"
          >
            {STEP_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const active = activeStep === tab.id;
              return (
                <div
                  key={tab.id}
                  className={cn(
                    'relative transition-transform duration-200',
                    idx > 0 && '-ml-2',
                    active ? 'z-20 -mb-px' : 'z-10',
                  )}
                  style={{
                    filter: active
                      ? 'drop-shadow(0 -6px 18px rgba(15, 44, 38, 0.11))'
                      : 'drop-shadow(0 -2px 8px rgba(15, 44, 38, 0.05))',
                  }}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStep(tab.id)}
                    style={{
                      clipPath: getChevronClipPath(idx, STEP_TABS.length),
                    }}
                    className={cn(
                      'flex w-full flex-col items-start justify-center text-left transition-all duration-200 focus-visible:outline-none',
                      idx === 0 ? 'pr-7 pl-6' : 'pr-6 pl-8',
                      active
                        ? 'h-[118px] bg-white pt-4 pb-5'
                        : 'h-[104px] bg-[#FCFBFA] pt-4 pb-4 hover:bg-white',
                    )}
                  >
                    <Icon
                      strokeWidth={1.6}
                      className={cn(
                        'h-6 w-6 transition-colors duration-200',
                        active ? 'text-[#C86432]' : 'text-[#C86432]/50',
                      )}
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'mt-2.5 text-xs leading-snug transition-colors duration-200',
                        active
                          ? 'font-bold text-[#161B1A]'
                          : 'font-medium text-[#586360]',
                      )}
                    >
                      {tab.label}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet Compact 5-Step Tabs */}
          <div
            className="mt-7 grid grid-cols-2 gap-2 pb-5 sm:grid-cols-5 lg:hidden"
            role="tablist"
            aria-label="5 langkah cara kerja OraNdobol"
          >
            {STEP_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeStep === tab.id;
              return (
                <button
                  key={`mob-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStep(tab.id)}
                  className={cn(
                    'flex flex-col items-start rounded-lg border p-3 text-left transition-all',
                    active
                      ? 'border-[#C86432] bg-white shadow-sm'
                      : 'border-[#DCD5CE] bg-white/75 text-[#586360]',
                  )}
                >
                  <Icon
                    strokeWidth={1.6}
                    className={cn(
                      'h-5 w-5',
                      active ? 'text-[#C86432]' : 'text-[#586360]',
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      'mt-2 text-[11px] leading-snug',
                      active
                        ? 'font-bold text-[#161B1A]'
                        : 'font-medium text-[#586360]',
                    )}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pure White Interactive Stage (Fixed Height Prevents Vertical Page Jump on Tab Switch) */}
      <div className="block-rail-frame px-4 py-12 sm:px-9 lg:flex lg:h-[520px] lg:items-center lg:py-0">
        <AnimatePresence mode="wait">
          {/* STEP 1: Visual LEFT (Room Photo + Floating Homeowner Brief Card) | Copy RIGHT */}
          {activeStep === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12"
            >
              <div className="relative pb-10 sm:pb-12 lg:col-span-7">
                <div className="w-[82%] overflow-hidden rounded-lg bg-[#EFEBE9] shadow-sm">
                  <img
                    src={STOCK_PHOTOS.renovatedHomeLighting}
                    alt="Referensi desain rumah tinggal Solo Raya"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                {/* Overlapping Floating White Homeowner Brief Card */}
                <div className="relative z-10 -mt-20 ml-auto w-[86%] rounded-lg border border-[#EFEBE9] bg-white p-5 shadow-[0_20px_48px_-14px_rgba(15,44,38,0.2)] sm:absolute sm:right-4 sm:bottom-0 sm:mt-0 sm:w-[270px]">
                  <div className="text-center">
                    <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#586360] uppercase">
                      Pemilik Proyek
                    </span>
                    <div className="mx-auto mt-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF3F0] font-mono text-sm font-bold text-[#0F2C26] ring-4 ring-[#F7F6F5]">
                      HW
                    </div>
                    <div className="mt-2 text-sm font-bold text-[#161B1A]">
                      Hendra Wijaya
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 border-t border-[#EFEBE9] pt-4 text-xs text-[#586360]">
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                      <Home className="h-3.5 w-3.5 shrink-0 text-[#586360]" />
                      <span>Bangun Rumah 2 Lantai</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                      <DollarSign className="h-3.5 w-3.5 shrink-0 text-[#586360]" />
                      <span className="font-mono">Rp 850 Jt – Rp 1,1 M</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                      <Ruler className="h-3.5 w-3.5 shrink-0 text-[#586360]" />
                      <span>Luas Bangunan: 190 m²</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#586360]" />
                      <span>Target Mulai: Bulan Depan</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-2xl font-bold tracking-tight text-[#161B1A] sm:text-3xl">
                  Ceritakan proyek Anda
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360] sm:text-base">
                  Isi formulir singkat tentang luas lahan, lokasi Solo Raya, kisaran
                  anggaran, dan kelas material SNI yang Anda inginkan. Dalam beberapa
                  menit, kurator kami siap memetakan kebutuhan proyek Anda.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenBrief}
                    className="rounded-lg bg-[#C86432] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
                  >
                    Mulai Rencana Proyek
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateView('studio')}
                    className="text-xs font-semibold text-[#C86432] underline decoration-[#C86432]/50 underline-offset-4 hover:text-[#B05326]"
                  >
                    Atau hitung di Studio RAB
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Copy LEFT | Visual RIGHT (Floating Consultant Chat Card over Architectural Backdrop) */}
          {activeStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12"
            >
              <div className="order-2 lg:order-1 lg:col-span-6">
                <h3 className="text-2xl font-bold tracking-tight text-[#161B1A] sm:text-3xl">
                  Temui kurator sipil Anda
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360] sm:text-base">
                  Setiap proyek didampingi satu kurator teknik sipil khusus dari awal
                  hingga selesai. Orang yang sama membantu merapikan lingkup kerja,
                  mendampingi pertemuan survei bersama tiap kontraktor, dan membantu Anda
                  memilih mitra paling sesuai.
                </p>
                <p className="mt-4 text-sm text-[#586360]">
                  Ingin lihat bagaimana pengawasan lapangan berjalan?{' '}
                  <button
                    type="button"
                    onClick={() => onNavigateView('workspace')}
                    className="font-semibold text-[#C86432] hover:underline"
                  >
                    Lihat Workspace Pendampingan &amp; Escrow
                  </button>
                </p>
              </div>

              <div className="relative order-1 lg:order-2 lg:col-span-6">
                {/* Soft Architectural Backdrop on Right */}
                <div className="ml-auto w-[78%] overflow-hidden rounded-lg bg-[#EFEBE9]">
                  <img
                    src={STOCK_PHOTOS.tropicalLuxuryHome}
                    alt="Pendampingan proyek rumah di Solo Raya"
                    className="aspect-[4/4] w-full object-cover opacity-85"
                  />
                </div>

                {/* Overlapping Floating White Consultant Chat Card on Left */}
                <div className="relative z-10 -mt-56 w-[88%] rounded-lg border border-[#EFEBE9] bg-white p-5 shadow-[0_22px_50px_-14px_rgba(15,44,38,0.22)] sm:absolute sm:top-6 sm:left-2 sm:mt-0 sm:w-[275px]">
                  <div className="text-center">
                    <span className="text-[10px] font-medium text-[#586360]">
                      Kurator Anda: <strong className="text-[#161B1A]">Ir. Bagus Pradipta</strong>
                    </span>
                    <div className="mx-auto mt-2.5 flex h-14 w-14 items-center justify-center rounded-full bg-[#0F2C26] font-mono text-base font-bold text-[#6EE7B7] shadow-sm">
                      BP
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5 text-[11px] leading-relaxed">
                    <div className="rounded-lg border border-[#EFEBE9] bg-[#F7F6F5] p-2.5 text-[#161B1A]">
                      Pagi Pak, saya berencana bangun rumah 2 lantai di Banyuanyar. Mulai
                      dari mana ya?
                    </div>
                    <div className="rounded-lg bg-[#EAF3F0] p-2.5 text-[#0F2C26]">
                      Pagi Pak! Sketsa lahannya bagus. Saya sudah siapkan 3 kontraktor
                      Solo yang lulus audit besi SNI untuk survei minggu ini.
                    </div>
                    <div className="rounded-lg border border-[#EFEBE9] bg-[#F7F6F5] p-2.5 text-[#161B1A]">
                      Terima kasih Pak, besok sore saya siap diskusi!
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Visual LEFT (Interactive Contractor Switcher + Floating Card over 2x2 Photo Grid) | Copy RIGHT */}
          {activeStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                  {/* Vertical Up/Down Contractor Switcher Matching BuildZoom Image 3 */}
                  <div className="flex flex-row items-center gap-2 sm:flex-col">
                    <button
                      type="button"
                      onClick={() => stepContractor(-1)}
                      aria-label="Kontraktor sebelumnya"
                      className="hidden rounded p-1 text-[#586360] hover:bg-[#F7F6F5] hover:text-[#161B1A] sm:inline-flex"
                    >
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {previewContractors.map((c, idx) => {
                      const selected = idx === focusedContractorIdx;
                      const shortLabel = c.name
                        .replace('PT ', '')
                        .replace('CV ', '')
                        .split(' ')[0];
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setFocusedContractorIdx(idx)}
                          className="flex flex-col items-center gap-1 focus-visible:outline-none"
                        >
                          <span
                            className={cn(
                              'flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-all',
                              selected
                                ? 'scale-105 border-[#C86432] bg-[#0F2C26] text-white shadow-md'
                                : 'border-[#DCD5CE] bg-white text-[#586360] hover:border-[#0F2C26]',
                            )}
                          >
                            {c.antiNdobolScore}
                          </span>
                          <span
                            className={cn(
                              'text-[10px]',
                              selected
                                ? 'font-bold text-[#161B1A]'
                                : 'text-[#586360]',
                            )}
                          >
                            {shortLabel}
                          </span>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => stepContractor(1)}
                      aria-label="Kontraktor berikutnya"
                      className="hidden rounded p-1 text-[#586360] hover:bg-[#F7F6F5] hover:text-[#161B1A] sm:inline-flex"
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Overlapping Floating Contractor Mini-Card + 2x2 Project Mosaic */}
                  <div className="relative flex w-full flex-col items-stretch sm:flex-row sm:items-center">
                    <div className="z-10 w-full rounded-lg border border-[#EFEBE9] bg-white p-5 shadow-[0_20px_44px_-14px_rgba(15,44,38,0.22)] sm:w-64 sm:shrink-0">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAF3F0] font-mono text-xs font-bold text-[#0D8A62]">
                          {currentContractor.antiNdobolScore}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[#161B1A]">
                            {currentContractor.name}
                          </div>
                          <div className="text-[11px] font-semibold text-[#C86432]">
                            Skor Audit {currentContractor.antiNdobolScore}/100
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 border-t border-[#EFEBE9] pt-3.5 text-[11px] text-[#586360]">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-[#586360]" />
                          <span>{currentContractor.specialties[0]}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86432]" />
                          <span className="truncate">
                            {currentContractor.cityArea}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Scale className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                          <span>
                            {currentContractor.verifiedProjectsCount} Proyek Teraudit ·
                            RAB{' '}
                            {currentContractor.rabAccuracyPct
                              .toFixed(1)
                              .replace('.', ',')}
                            %
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenContractorById(currentContractor.id)}
                        className="mt-4 w-full rounded-md bg-[#C86432] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
                      >
                        Lihat Profil
                      </button>
                    </div>

                    <div className="mt-3 grid flex-1 grid-cols-2 gap-2.5 sm:mt-0 sm:-ml-6">
                      <img
                        src={STOCK_PHOTOS.modernHouseWhiteBalcony}
                        alt="Rumah Tropis Banyuanyar"
                        className="aspect-[4/3] w-full rounded-md object-cover shadow-xs"
                      />
                      <img
                        src={STOCK_PHOTOS.modernCafeInterior}
                        alt="Kafe Solo Baru"
                        className="aspect-[4/3] w-full rounded-md object-cover shadow-xs"
                      />
                      <img
                        src={STOCK_PHOTOS.renovatedKitchenWood}
                        alt="Rumah Minimalis Manahan"
                        className="aspect-[4/3] w-full rounded-md object-cover shadow-xs"
                      />
                      <img
                        src={STOCK_PHOTOS.commercialStorefrontCity}
                        alt="Ruko Colomadu"
                        className="aspect-[4/3] w-full rounded-md object-cover shadow-xs"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-2xl font-bold tracking-tight text-[#161B1A] sm:text-3xl">
                  Tinjau kandidat terbaik Anda
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360] sm:text-base">
                  Kurator kami memperkenalkan Anda pada kontraktor lokal Solo Raya yang
                  berpengalaman, terulas baik, dan terbukti tepat RAB. Kami memeriksa
                  riwayat izin PBG/IMB, akurasi anggaran masa lalu, serta mutu material
                  lapangan untuk menemukan mitra paling cocok.
                </p>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Copy LEFT | Visual RIGHT (Interactive Mini Messaging Workspace UI Mockup) */}
          {activeStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12"
            >
              <div className="order-2 lg:order-1 lg:col-span-5">
                <h3 className="text-2xl font-bold tracking-tight text-[#161B1A] sm:text-3xl">
                  Terhubung dengan kontraktor
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360] sm:text-base">
                  Para kandidat menghubungi Anda untuk menjadwalkan survei lapangan dan
                  menyusun penawaran RAB resmi. Seluruh percakapan, catatan revisi, foto
                  referensi, dan dokumen penawaran tersusun rapi di satu ruang kerja
                  OraNdobol.
                </p>
              </div>

              {/* Interactive Mini App Window Floating Over Soft Warm Tint */}
              <div className="relative order-1 lg:order-2 lg:col-span-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 -right-4 bottom-4 left-12 hidden rounded-xl bg-[#FDF1EB] sm:block"
                />

                <div className="relative z-10 overflow-hidden rounded-xl border border-[#DCD5CE] bg-white shadow-[0_22px_50px_-16px_rgba(15,44,38,0.2)]">
                  {/* Mini App Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#EFEBE9] bg-[#F7F6F5] px-4 py-2.5 text-[10px]">
                    <div className="flex items-center gap-1.5 font-bold text-[#0F2C26]">
                      <img
                        src="/images/logo-icon.png"
                        alt=""
                        className="h-4 w-auto"
                      />
                      <span>Ruang Proyek Solo Raya</span>
                    </div>
                    <div className="hidden items-center gap-1 sm:flex">
                      <span className="rounded px-2 py-0.5 text-[#586360]">
                        Info Proyek
                      </span>
                      <span className="rounded bg-[#C86432] px-2.5 py-0.5 font-semibold text-white">
                        Pesan Kontraktor
                      </span>
                      <span className="rounded px-2 py-0.5 text-[#586360]">
                        Bandingkan RAB
                      </span>
                    </div>
                  </div>

                  {/* 3-Column Mini Messaging App */}
                  <div className="grid sm:grid-cols-12">
                    {/* Left Contractor List */}
                    <div className="border-b border-[#EFEBE9] bg-[#FCFBFA] p-2.5 sm:col-span-4 sm:border-r sm:border-b-0">
                      <div className="px-2 py-1 font-mono text-[9px] font-bold tracking-wider text-[#586360] uppercase">
                        Kandidat Aktif (3)
                      </div>
                      <div className="mt-1 space-y-1">
                        {previewContractors.map((c, idx) => {
                          const thread = STEP4_THREADS[c.id];
                          const selected = idx === activeChatIdx;
                          return (
                            <button
                              key={`chat-${c.id}`}
                              type="button"
                              onClick={() => setActiveChatIdx(idx)}
                              className={cn(
                                'flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] transition-colors',
                                selected
                                  ? 'bg-[#FDF1EB] font-bold text-[#161B1A]'
                                  : 'text-[#586360] hover:bg-[#EFEBE9]/60',
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span
                                  className={cn(
                                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white',
                                    selected ? 'bg-[#C86432]' : 'bg-[#0F2C26]',
                                  )}
                                >
                                  {c.antiNdobolScore}
                                </span>
                                <span className="truncate">
                                  {thread?.shortName ?? c.name}
                                </span>
                              </span>
                              {thread?.unread ? (
                                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#C86432] font-mono text-[9px] font-bold text-white">
                                  {thread.unread}
                                </span>
                              ) : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Active Chat Stream */}
                    <div className="flex flex-col justify-between p-3.5 sm:col-span-8">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#EFEBE9] pb-2">
                          <div>
                            <div className="text-xs font-bold text-[#161B1A]">
                              {activeChatContractor.name}
                            </div>
                            <div className="text-[10px] text-[#586360]">
                              {activeChatContractor.headquarters} · Skor{' '}
                              {activeChatContractor.antiNdobolScore}/100
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenContractorById(activeChatContractor.id)
                            }
                            className="rounded border border-[#DCD5CE] px-2 py-1 text-[10px] font-semibold text-[#0F2C26] hover:border-[#0F2C26]"
                          >
                            Dossier
                          </button>
                        </div>

                        <div className="mt-3 space-y-2 text-[11px] leading-relaxed">
                          <div className="max-w-[90%] rounded-lg bg-[#F7F6F5] p-2.5 text-[#161B1A]">
                            {activeThread.contractorMsg}
                          </div>
                          <div className="ml-auto max-w-[88%] rounded-lg bg-[#0F2C26] p-2.5 text-white">
                            {activeThread.ownerReply}
                          </div>
                          <div className="max-w-[90%] rounded-lg bg-[#F7F6F5] p-2.5 text-[#161B1A]">
                            {activeThread.followUp}
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between rounded-lg border border-[#EFEBE9] bg-[#F7F6F5] px-3 py-1.5 text-[10px] text-[#586360]">
                        <span className="inline-flex items-center gap-1.5">
                          <MessageSquare className="h-3 w-3 text-[#C86432]" />
                          Balas cepat: Jadwalkan survei lapangan
                        </span>
                        <span className="rounded bg-[#C86432] px-2 py-0.5 font-semibold text-white">
                          Kirim
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: Visual LEFT (Side-by-Side 3-Contractor Comparison Table Card) | Copy RIGHT */}
          {activeStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12"
            >
              {/* Crisp Elevated Comparison Matrix Card Matching BuildZoom Image 5 */}
              <div className="min-w-0 overflow-hidden rounded-xl border border-[#EFEBE9] bg-white shadow-[0_22px_50px_-16px_rgba(15,44,38,0.2)] lg:col-span-7">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[460px] text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-[#EFEBE9]">
                        <th className="w-28 px-4 py-3.5 font-semibold text-[#586360]">
                          Kontraktor
                        </th>
                        {previewContractors.map((c, idx) => (
                          <th
                            key={`cmp-${c.id}`}
                            className="px-3 py-3.5 align-top font-semibold text-[#161B1A]"
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF3F0] font-mono text-[10px] font-bold text-[#0F2C26]">
                                {c.antiNdobolScore}
                              </span>
                              <span className="line-clamp-2 text-[11px] leading-tight font-bold">
                                {c.name.replace('PT ', '').replace('CV ', '')}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onNavigateView('bids')}
                              className={cn(
                                'mt-2.5 rounded px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-white uppercase transition-colors',
                                idx === 0
                                  ? 'bg-[#C86432] hover:bg-[#B05326]'
                                  : 'bg-[#0F2C26] hover:bg-[#174037]',
                              )}
                            >
                              Pilih
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFEBE9]">
                      <tr>
                        <td className="px-4 py-2.5 font-semibold text-[#586360]">
                          Estimasi RAB
                        </td>
                        {previewContractors.map((c) => (
                          <td
                            key={`est-${c.id}`}
                            className="px-3 py-2.5 font-mono font-bold text-[#161B1A] tabular-nums"
                          >
                            {formatRupiahShort(c.priceMinPerM2 * 180)}{' '}
                            <button
                              type="button"
                              onClick={() => onNavigateView('bids')}
                              className="font-sans text-[10px] font-medium text-[#C86432] hover:underline"
                            >
                              Detail
                            </button>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-semibold text-[#586360]">
                          Skor Audit
                        </td>
                        {previewContractors.map((c) => (
                          <td
                            key={`sc-${c.id}`}
                            className="px-3 py-2.5 font-mono text-[#0D8A62] tabular-nums"
                          >
                            <strong>{c.antiNdobolScore}</strong> (Unggul)
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-semibold text-[#586360]">
                          Ulasan
                        </td>
                        {previewContractors.map((c) => (
                          <td key={`rv-${c.id}`} className="px-3 py-2.5">
                            <span className="inline-flex items-center gap-0.5 font-mono text-[#161B1A] tabular-nums">
                              <Star className="h-3 w-3 fill-[#C86432] text-[#C86432]" />
                              {c.rating.toFixed(1)}{' '}
                              <span className="text-[#586360]">
                                ({c.reviewCount})
                              </span>
                            </span>
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-2.5 font-semibold text-[#586360]">
                          Lokasi
                        </td>
                        {previewContractors.map((c) => (
                          <td
                            key={`loc-${c.id}`}
                            className="px-3 py-2.5 text-[#586360]"
                          >
                            {c.headquarters.split(',')[0]}
                          </td>
                        ))}
                      </tr>
                      <tr>
                        <td className="px-4 py-3 align-top font-semibold text-[#586360]">
                          Proyek Teraudit
                        </td>
                        {previewContractors.map((c) => (
                          <td key={`pr-${c.id}`} className="px-3 py-3">
                            <div className="font-mono font-semibold text-[#161B1A] tabular-nums">
                              {c.verifiedProjectsCount} proyek
                            </div>
                            <div className="mt-1.5 flex gap-1">
                              <img
                                src={c.coverImage}
                                alt=""
                                className="h-7 w-7 rounded object-cover"
                              />
                              <img
                                src={STOCK_PHOTOS.modernPatioTerrace}
                                alt=""
                                className="h-7 w-7 rounded object-cover"
                              />
                              <img
                                src={STOCK_PHOTOS.officeBuildingGlass}
                                alt=""
                                className="h-7 w-7 rounded object-cover"
                              />
                            </div>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5">
                <h3 className="text-2xl font-bold tracking-tight text-[#161B1A] sm:text-3xl">
                  Bandingkan &amp; pilih
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#586360] sm:text-base">
                  Pilih kontraktor berdasarkan angka dan bukti yang benar-benar penting
                  bagi Anda. Kami menyajikan perbandingan RAB per paket, rekam jejak
                  lapangan, dan pendampingan kurator hingga kontrak serta termin escrow
                  aktif.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onNavigateView('bids')}
                    className="rounded-lg bg-[#C86432] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
                  >
                    Buka Audit 3 Penawaran RAB
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
