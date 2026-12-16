import { useState } from 'react';
import {
  Building2,
  ClipboardCheck,
  FileSearch,
  HardHat,
  MapPin,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTRACTORS } from '../data/contractors';
import type { AppView } from '../types/contractor';
import { cn } from '../utils/cn';

interface HowItWorksShowcaseProps {
  onOpenContractorById: (id: string) => void;
  onNavigateView: (view: AppView) => void;
  onOpenBrief: () => void;
}

const STEPS = [
  {
    id: 0,
    shortTitle: 'Ceritakan proyek Anda',
    icon: ClipboardCheck,
    headline: 'Kunci kebutuhan & anggaran awal tanpa tebak-tebakan',
    body: 'Isi luas lahan, lokasi di 7 kabupaten/kota Solo Raya, dan target spesifikasi material SNI lewat Studio RAB. Sistem langsung memetakan rentang biaya realistis beserta batas waspada harga pancingan.',
    ctaLabel: 'Buka Studio RAB',
    actionType: 'studio' as const,
  },
  {
    id: 1,
    shortTitle: 'Temui kurator sipil',
    icon: UserCheck,
    headline: 'Didampingi 1 kurator sipil khusus dari awal hingga serah terima',
    body: 'Setiap proyek didampingi kurator teknik Solo Raya (bukan broker). Kurator membantu merapikan gambar kerja, menyaring calon kontraktor, serta mendampingi saat survei lapangan gratis.',
    ctaLabel: 'Ajukan Konsultasi Gratis',
    actionType: 'brief' as const,
  },
  {
    id: 2,
    shortTitle: 'Tinjau kandidat terkurasi',
    icon: HardHat,
    headline: 'Tinjau kecocokan kontraktor berbasis rekam jejak fisik',
    body: 'Kami memeriksa rekam proyek PBG/IMB, akurasi RAB awal vs akhir, merek besi SNI yang dipakai di lapangan, serta testimoni pemilik proyek terdahulu sebelum merekomendasikan 3 mitra terbaik.',
    ctaLabel: 'Lihat Profil Lengkap',
    actionType: 'dossier' as const,
  },
  {
    id: 3,
    shortTitle: 'Bandingkan 3 penawaran',
    icon: FileSearch,
    headline: 'Bedah 3 penawaran RAB baris demi baris secara transparan',
    body: 'Semua proposal disetarakan dalam format 8 paket pekerjaan. Item yang sengaja dihilangkan atau spesifikasi besi yang diturunkan langsung ditandai merah sebelum Anda menandatangani kontrak.',
    ctaLabel: 'Buka Audit 3 Penawaran',
    actionType: 'bids' as const,
  },
  {
    id: 4,
    shortTitle: 'Bangun dengan escrow',
    icon: ShieldCheck,
    headline: 'Bayar hanya untuk progres yang lulus inspeksi lapangan',
    body: 'Dana Anda aman di rekening escrow dan dilepas bertahap dalam 5 termin setelah bukti foto progres & cek material SNI lulus verifikasi, ditambah dana retensi 5% selama 90 hari pasca serah terima.',
    ctaLabel: 'Coba Simulasi Escrow',
    actionType: 'workspace' as const,
  },
];

const FEATURED_PREVIEW_IDS = [
  'pt-bengawan-karya',
  'saka-solo-build',
  'lawu-griya',
];

export function HowItWorksShowcase({
  onOpenContractorById,
  onNavigateView,
  onOpenBrief,
}: HowItWorksShowcaseProps) {
  const [activeStep, setActiveStep] = useState(2); // Default to Step 3 matching BuildZoom's hero showcase!
  const [focusedContractorIdx, setFocusedContractorIdx] = useState(0);

  const previewContractors = FEATURED_PREVIEW_IDS.map(
    (id) => CONTRACTORS.find((c) => c.id === id) ?? CONTRACTORS[0],
  );
  const currentContractor =
    previewContractors[focusedContractorIdx] ?? previewContractors[0];
  const step = STEPS[activeStep];

  const handleStepCta = () => {
    if (step.actionType === 'studio') onNavigateView('studio');
    else if (step.actionType === 'bids') onNavigateView('bids');
    else if (step.actionType === 'workspace') onNavigateView('workspace');
    else if (step.actionType === 'dossier')
      onOpenContractorById(currentContractor.id);
    else onOpenBrief();
  };

  return (
    <section
      id="cara-kerja"
      className="border-b border-[#E8C5B5] bg-white"
    >
      <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-16">
        <div className="text-center">
          <h2 className="text-2xl font-normal tracking-tight text-[#161B1A] sm:text-3xl">
            Cara kerja <strong className="font-bold">OraNdobol</strong>
          </h2>
          <p className="mt-1.5 text-sm text-[#586360]">
            Klik tiap tahap untuk melihat bagaimana proyek Anda dilindungi dari awal hingga kunci diserahkan.
          </p>
        </div>

        {/* BuildZoom-style 5 Horizontal Interactive Stepper Cards */}
        <div
          className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-2.5 sm:grid-cols-5"
          role="tablist"
          aria-label="5 langkah cara kerja OraNdobol"
        >
          {STEPS.map((item) => {
            const Icon = item.icon;
            const active = item.id === activeStep;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStep(item.id)}
                className={cn(
                  'relative flex flex-col items-start rounded-xl border p-4 text-left transition-all',
                  active
                    ? 'border-[#C86432] bg-white shadow-[0_12px_28px_-12px_rgba(15,44,38,0.18)]'
                    : 'border-[#EFEBE9] bg-[#F7F6F5]/80 text-[#586360] hover:border-[#DCD5CE] hover:bg-white',
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon
                    className={cn(
                      'h-5 w-5',
                      active ? 'text-[#C86432]' : 'text-[#586360]/70',
                    )}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] font-bold text-[#586360]">
                    0{item.id + 1}
                  </span>
                </div>
                <span
                  className={cn(
                    'mt-3 text-xs leading-snug',
                    active
                      ? 'font-bold text-[#161B1A]'
                      : 'font-medium text-[#586360]',
                  )}
                >
                  {item.shortTitle}
                </span>
                {active && (
                  <motion.span
                    layoutId="bz-stepper-bar"
                    className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-[#C86432]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* BuildZoom Interactive Preview Stage */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0.75, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-10 grid max-w-5xl items-center gap-10 rounded-2xl border border-[#EFEBE9] bg-[#F7F6F5] p-6 sm:p-10 lg:grid-cols-12"
        >
          {/* Left Interactive Visual Stage (Contractor Selector + Floating Card over 2x2 Photo Grid) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              {/* Vertical Contractor Switcher Dots (BuildZoom Style) */}
              <div className="flex flex-row gap-2.5 sm:flex-col">
                {previewContractors.map((c, idx) => {
                  const selected = idx === focusedContractorIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setFocusedContractorIdx(idx)}
                      aria-label={`Pratinjau ${c.name}`}
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-extrabold transition-all',
                        selected
                          ? 'scale-105 border-[#C86432] bg-[#0F2C26] text-white shadow-sm'
                          : 'border-[#DCD5CE] bg-white text-[#586360] hover:border-[#0F2C26]',
                      )}
                    >
                      {c.antiNdobolScore}
                    </button>
                  );
                })}
              </div>

              {/* Overlapping Floating Contractor Mini-Card + 2x2 Photo Mosaic */}
              <div className="relative flex w-full flex-col items-stretch sm:flex-row sm:items-center">
                <div className="z-10 w-full rounded-xl border border-[#E6E2D8] bg-white p-4 shadow-[0_18px_36px_-14px_rgba(15,44,38,0.2)] sm:w-60 sm:shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF3F0] font-mono text-xs font-extrabold text-[#0D8A62]">
                      {currentContractor.antiNdobolScore}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-extrabold text-[#161B1A]">
                        {currentContractor.name}
                      </div>
                      <div className="text-[11px] font-semibold text-[#C86432]">
                        Skor Anti-Ndobol {currentContractor.antiNdobolScore}/100
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-1.5 border-t border-[#EFEBE9] pt-3 text-[11px] text-[#586360]">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#0F2C26]" />
                      <span>{currentContractor.specialties[0]}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
                      <span className="truncate">{currentContractor.cityArea}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Scale className="h-3.5 w-3.5 text-[#0D8A62]" />
                      <span>
                        {currentContractor.verifiedProjectsCount} Proyek Teraudit · RAB{' '}
                        {currentContractor.rabAccuracyPct.toFixed(1).replace('.', ',')}%
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenContractorById(currentContractor.id)}
                    className="mt-4 w-full rounded-lg bg-[#0F2C26] py-2 text-xs font-semibold text-white transition-colors hover:bg-[#174037]"
                  >
                    Lihat Dossier Profil
                  </button>
                </div>

                {/* 2x2 Real Solo Raya Project Grid Behind/Beside */}
                <div className="mt-3 grid flex-1 grid-cols-2 gap-2 sm:mt-0 sm:-ml-5">
                  <img
                    src="/images/hero-tropical-house.jpg"
                    alt="Rumah Tropis Solo"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  <img
                    src="/images/project-cafe.jpg"
                    alt="Kafe Solo Baru"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  <img
                    src="/images/project-minimalist-home.jpg"
                    alt="Rumah Minimalis Manahan"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                  <img
                    src="/images/project-ruko-office.jpg"
                    alt="Ruko & Kantor Adi Sucipto"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-bold tracking-wider text-[#C86432] uppercase">
              Tahap 0{step.id + 1} dari 05
            </span>
            <h3 className="mt-2 text-2xl font-bold leading-snug text-[#161B1A]">
              {step.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#586360]">
              {step.body}
            </p>
            <button
              type="button"
              onClick={handleStepCta}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C86432] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
            >
              <span>{step.ctaLabel}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
