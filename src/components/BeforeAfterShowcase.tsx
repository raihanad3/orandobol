import { useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  MapPin,
  Quote,
} from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/contractors';
import { formatRabDelta, formatRupiahShort } from '../utils/format';

interface BeforeAfterShowcaseProps {
  onOpenContractorById: (contractorId: string) => void;
}

export function BeforeAfterShowcase({
  onOpenContractorById,
}: BeforeAfterShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeCase = BEFORE_AFTER_CASES[activeIndex];
  const delta = formatRabDelta(activeCase.rabInitial, activeCase.rabActual);

  const updatePositionFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, Math.round(rawPct)));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section
      id="portofolio-terbukti"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2D8] bg-white px-3 py-1 text-xs font-bold text-[#0F2C26]">
            <ClipboardCheck className="h-3.5 w-3.5 text-[#C86432]" />
            Bukti Bangunan Terverifikasi
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#161B1A] sm:text-4xl">
            Bukan Sekadar Render 3D:{' '}
            <span className="font-serif font-normal italic text-[#C86432]">
              Bukti Lapangan &amp; Hasil Jadi
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#586360] sm:text-base">
            Geser pembanding di bawah untuk melihat transisi dari tahap struktur kasar
            (saat inspeksi material berlangsung) hingga serah terima bangunan jadi.
          </p>
        </div>

        {/* Project Switcher Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilih proyek bukti">
          {BEFORE_AFTER_CASES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(52);
                }}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition-all ${
                  active
                    ? 'border-[#0F2C26] bg-[#0F2C26] text-white shadow-xs'
                    : 'border-[#E6E2D8] bg-white text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]'
                }`}
              >
                <div className="text-[10px] font-medium opacity-80">{item.category}</div>
                <div>{item.projectTitle}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Showcase */}
      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
        {/* Interactive Slider Column */}
        <div className="flex flex-col rounded-3xl border border-[#E6E2D8] bg-white p-3.5 shadow-xs lg:col-span-7">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-2xl bg-[#161B1A] select-none touch-none"
          >
            {/* Base Layer: AFTER (Completed Verified Building) */}
            <img
              src={activeCase.afterImage}
              alt={`${activeCase.projectTitle} setelah selesai`}
              className="pointer-events-none h-full w-full object-cover"
              draggable={false}
            />

            {/* Clipped Layer: BEFORE (Field Audit Construction Stage) */}
            <img
              src={activeCase.beforeImage}
              alt={`${activeCase.projectTitle} saat audit konstruksi lapangan`}
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />

            {/* Divider Line & Handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C86432] text-white shadow-lg">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
            </div>

            {/* Top Left / Right State Labels */}
            <div className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#161B1A]/85 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
              Progres Konstruksi (Audit Lapangan)
            </div>
            <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#0D8A62]/92 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
              Hasil Akhir Terverifikasi
            </div>
          </div>

          {/* Captions + Accessible Keyboard Range Control */}
          <div className="mt-3 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-[#586360]">
              <span className="font-semibold text-[#161B1A]">Kiri:</span>{' '}
              {activeCase.beforeCaption}
            </div>
            <div className="text-xs text-[#586360] sm:text-right">
              <span className="font-semibold text-[#0D8A62]">Kanan:</span>{' '}
              {activeCase.afterCaption}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#F8F7F4] px-3.5 py-2">
            <span className="text-[11px] font-bold text-[#586360]">Geser Perbandingan</span>
            <input
              type="range"
              min={6}
              max={94}
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Geser pembanding foto konstruksi dan hasil akhir"
              className="orandobol-range flex-1"
            />
            <span className="font-mono text-xs font-bold text-[#0F2C26]">
              {sliderPos}%
            </span>
          </div>
        </div>

        {/* Audit Report Panel */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#E6E2D8] bg-white p-6 shadow-xs lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E2D8] pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#0D8A62] uppercase">
                  Laporan Audit Fisik · {activeCase.auditId}
                </span>
                <h3 className="mt-0.5 text-xl font-extrabold text-[#161B1A]">
                  {activeCase.projectTitle}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#586360]">
                  <MapPin className="h-3.5 w-3.5 text-[#C86432]" />
                  <span>
                    {activeCase.location} · {activeCase.areaM2} m² · Selesai{' '}
                    {activeCase.yearCompleted}
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF3F0] px-2.5 py-1 text-[11px] font-bold text-[#0D8A62]">
                <BadgeCheck className="h-3.5 w-3.5" />
                Tervalidasi
              </span>
            </div>

            {/* RAB & Timeline Comparison Grid */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4] p-3">
                <div className="text-[11px] font-semibold text-[#586360]">
                  RAB Awal Kontrak
                </div>
                <div className="mt-0.5 font-mono text-base font-bold text-[#161B1A]">
                  {formatRupiahShort(activeCase.rabInitial)}
                </div>
              </div>
              <div className="rounded-2xl border border-[#0D8A62]/25 bg-[#EAF3F0]/60 p-3">
                <div className="text-[11px] font-semibold text-[#0F2C26]">
                  Realisasi Akhir
                </div>
                <div className="mt-0.5 font-mono text-base font-bold text-[#0D8A62]">
                  {formatRupiahShort(activeCase.rabActual)}
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8F7F4] px-3.5 py-2 text-xs">
              <span className="font-semibold text-[#586360]">
                Deviasi Anggaran:{' '}
                <strong className="font-mono text-[#0D8A62]">{delta.label}</strong>
              </span>
              <span className="font-semibold text-[#586360]">
                Durasi:{' '}
                <strong className="font-mono text-[#0F2C26]">
                  {activeCase.actualMonths} / {activeCase.targetMonths} bln
                </strong>
              </span>
            </div>

            {/* Verified Materials */}
            <div className="mt-5">
              <div className="text-xs font-bold tracking-wider text-[#586360] uppercase">
                Pemeriksaan Material Terpasang
              </div>
              <ul className="mt-2.5 space-y-2">
                {activeCase.materialAudits.map((mat) => (
                  <li
                    key={mat.component}
                    className="flex items-start gap-2 rounded-xl border border-[#E6E2D8]/80 px-3 py-2 text-xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                    <div>
                      <span className="font-bold text-[#161B1A]">{mat.component}:</span>{' '}
                      <span className="text-[#586360]">{mat.spec}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Quote */}
            <div className="mt-5 rounded-2xl border border-[#E6E2D8] bg-[#FDF1EB]/55 p-3.5">
              <div className="flex items-start gap-2">
                <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#C86432]" />
                <div>
                  <p className="text-xs leading-relaxed font-medium text-[#161B1A] italic">
                    &ldquo;{activeCase.clientQuote}&rdquo;
                  </p>
                  <p className="mt-1 text-[11px] font-bold text-[#586360]">
                    — {activeCase.clientName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6E2D8] pt-4">
            <div className="text-[11px] text-[#586360]">
              Kurator: <strong className="text-[#161B1A]">{activeCase.inspectorName}</strong>
            </div>
            <button
              type="button"
              onClick={() => onOpenContractorById(activeCase.contractorId)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#0F2C26] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#174037]"
            >
              <span>Profil Kontraktor</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
