import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Layers,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type { CityArea, ProjectCategory, RabTier } from '../types/contractor';
import {
  calculateRabEstimate,
  formatRupiah,
  formatRupiahShort,
} from '../utils/format';

interface RabCalculatorProps {
  onApplyBudgetFilter: (params: {
    category: ProjectCategory;
    city: CityArea;
    avgTotal: number;
  }) => void;
}

const CATEGORY_OPTIONS: Array<{
  value: ProjectCategory;
  label: string;
  hint: string;
}> = [
  { value: 'Rumah Tinggal', label: 'Rumah Tinggal', hint: 'Hunian keluarga' },
  { value: 'Kafe & Resto', label: 'Kafe & Resto', hint: 'Komersial F&B' },
  { value: 'Ruko & Kantor', label: 'Ruko & Kantor', hint: 'Ruang kerja & niaga' },
  { value: 'Kos & Villa', label: 'Kos & Villa', hint: 'Properti sewa' },
  { value: 'Renovasi', label: 'Renovasi Total', hint: 'Perbaikan & tingkat' },
];

const TIER_OPTIONS: Array<{
  value: RabTier;
  title: string;
  specSummary: string;
}> = [
  {
    value: 'ekonomis',
    title: 'Ekonomis SNI',
    specSummary: 'Hebel SNI, keramik 60x60, baja ringan 0.75mm, cat standar',
  },
  {
    value: 'menengah',
    title: 'Menengah Nyaman',
    specSummary: 'Granit tile, kusen aluminium YKK, besi Ø13 ulir, sanitair TOTO',
  },
  {
    value: 'premium',
    title: 'Premium Arsitektural',
    specSummary: 'Batu alam, kayu jati oven, kaca tempered, waterproofing multi-lapis',
  },
];

export function RabCalculator({ onApplyBudgetFilter }: RabCalculatorProps) {
  const [category, setCategory] = useState<ProjectCategory>('Rumah Tinggal');
  const [areaM2, setAreaM2] = useState<number>(150);
  const [floors, setFloors] = useState<1 | 2 | 3>(2);
  const [tier, setTier] = useState<RabTier>('menengah');
  const [city, setCity] = useState<CityArea>('Kota Surakarta (Solo)');

  const estimate = useMemo(
    () =>
      calculateRabEstimate({
        category,
        areaM2,
        floors,
        tier,
        city,
      }),
    [category, areaM2, floors, tier, city],
  );

  return (
    <section
      id="kalkulator-rab"
      className="border-y border-[#E6E2D8] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C86432]/30 bg-[#FDF1EB] px-3 py-1 text-xs font-bold text-[#C86432]">
            <Calculator className="h-3.5 w-3.5" />
            Kalkulator RAB Solo Raya &amp; Detektor Harga &ldquo;Ndobol&rdquo;
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#161B1A] sm:text-4xl">
            Hitung Anggaran Realistis Solo Raya Sebelum{' '}
            <span className="font-serif font-normal italic text-[#C86432]">
              Terjebak Janji Murah
            </span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#586360] sm:text-base">
            Simulasikan biaya pembangunan berstandar SNI di 7 kabupaten/kota Solo Raya.
            Bandingkan dengan penawaran di luar sana agar terhindar dari jebakan harga
            pancingan yang berujung pembengkakan atau pengurangan spek material.
          </p>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left: Interactive Inputs */}
          <div className="space-y-6 rounded-3xl border border-[#E6E2D8] bg-[#F8F7F4] p-6 lg:col-span-5">
            {/* Building Category */}
            <div>
              <span className="block text-xs font-bold tracking-wider text-[#586360] uppercase">
                1. Jenis Proyek
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {CATEGORY_OPTIONS.map((item) => {
                  const active = category === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setCategory(item.value)}
                      className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                        active
                          ? 'border-[#0F2C26] bg-[#0F2C26] text-white shadow-xs'
                          : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]/50'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          active ? 'text-[#EAF3F0]/80' : 'text-[#586360]'
                        }`}
                      >
                        {item.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wider text-[#586360] uppercase">
                  2. Luas Bangunan
                </span>
                <span className="rounded-lg bg-[#0F2C26] px-2.5 py-1 font-mono text-sm font-bold text-white">
                  {areaM2} m²
                </span>
              </div>
              <input
                type="range"
                min={36}
                max={500}
                step={5}
                value={areaM2}
                onChange={(e) => setAreaM2(Number(e.target.value))}
                aria-label="Luas bangunan dalam meter persegi"
                className="orandobol-range mt-3 w-full"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[#586360]">
                <span>36 m²</span>
                <span>250 m²</span>
                <span>500 m²</span>
              </div>
            </div>

            {/* Floors & City */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="block text-xs font-bold tracking-wider text-[#586360] uppercase">
                  3. Jumlah Lantai
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setFloors(fl)}
                      className={`cursor-pointer rounded-xl border py-2.5 font-mono text-xs font-bold transition-colors ${
                        floors === fl
                          ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                          : 'border-[#E6E2D8] bg-white text-[#161B1A] hover:border-[#0F2C26]'
                      }`}
                    >
                      {fl} Lt
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider text-[#586360] uppercase">
                  4. Wilayah Solo Raya
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value as CityArea)}
                  className="mt-2 w-full cursor-pointer rounded-xl border border-[#E6E2D8] bg-white px-3 py-2.5 text-xs font-bold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                >
                  {SOLO_RAYA_AREAS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quality Tier */}
            <div>
              <span className="block text-xs font-bold tracking-wider text-[#586360] uppercase">
                5. Kelas Material &amp; Finishing
              </span>
              <div className="mt-2.5 space-y-2">
                {TIER_OPTIONS.map((t) => {
                  const active = tier === t.value;
                  return (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setTier(t.value)}
                      className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#C86432] bg-white shadow-xs ring-1 ring-[#C86432]/30'
                          : 'border-[#E6E2D8] bg-white/75 hover:border-[#0F2C26]/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-extrabold text-[#161B1A]">
                          <Layers className="h-3.5 w-3.5 text-[#C86432]" />
                          <span>{t.title}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#586360]">
                          {t.specSummary}
                        </p>
                      </div>
                      <div
                        className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 ${
                          active
                            ? 'border-[#C86432] bg-[#C86432]'
                            : 'border-[#E6E2D8] bg-white'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Calculation Outputs */}
          <div className="flex flex-col justify-between space-y-5 rounded-3xl border border-[#E6E2D8] bg-white p-6 shadow-xs lg:col-span-7">
            <div>
              {/* Primary Estimate Banner */}
              <div className="bg-blueprint-dark rounded-2xl p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wider text-[#EAF3F0]/80 uppercase">
                    Estimasi Anggaran Realistis ({areaM2} m² · {floors} Lantai)
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#6EE7B7]">
                    Estimasi Durasi {estimate.estimatedMonthsMin}–
                    {estimate.estimatedMonthsMax} Bulan
                  </span>
                </div>

                <div className="mt-2 font-mono text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {formatRupiahShort(estimate.minTotal)} –{' '}
                  {formatRupiahShort(estimate.maxTotal)}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#EAF3F0]/85">
                  <span>
                    Rata-rata wajar:{' '}
                    <strong className="font-mono text-white">
                      {formatRupiah(estimate.avgTotal)}
                    </strong>
                  </span>
                  <span>
                    ({formatRupiahShort(estimate.minPerM2)} –{' '}
                    {formatRupiahShort(estimate.maxPerM2)}/m²)
                  </span>
                </div>
              </div>

              {/* Red-Flag Warning Box */}
              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#C23B3B]/25 bg-[#FDF2F2] p-4">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#C23B3B]" />
                <div className="text-xs leading-relaxed">
                  <div className="font-bold text-[#C23B3B]">
                    Waspada Penawaran &ldquo;Ndobol&rdquo; di Bawah{' '}
                    <span className="font-mono underline">
                      {formatRupiahShort(estimate.redFlagThreshold)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[#161B1A]/85">
                    Penawaran kontraktor lebih dari 18% di bawah batas minimum SNI Solo Raya
                    sangat berisiko berujung pada besi banci, pengurangan semen, atau tagihan
                    tambahan mendadak di tengah pembangunan.
                  </p>
                </div>
              </div>

              {/* Stacked Visual Cost Breakdown */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-bold text-[#161B1A]">
                  <span>Komposisi Alokasi Biaya Wajar</span>
                  <span className="font-mono text-[#586360]">
                    Basis: {formatRupiahShort(estimate.avgTotal)}
                  </span>
                </div>
                <div className="mt-2.5 flex h-4 w-full overflow-hidden rounded-full bg-[#F8F7F4]">
                  {estimate.breakdown.map((item) => (
                    <div
                      key={item.label}
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                      title={`${item.label}: ${item.percentage}% (${formatRupiahShort(
                        item.amount,
                      )})`}
                      className="h-full transition-all duration-300"
                    />
                  ))}
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {estimate.breakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl border border-[#E6E2D8] px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-semibold text-[#161B1A]">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-mono font-bold text-[#0F2C26]">
                        {item.percentage}% · {formatRupiahShort(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5-Stage Protected Escrow Milestones */}
              <div className="mt-5 rounded-2xl border border-[#E6E2D8] bg-[#F8F7F4] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2C26]">
                    <Lock className="h-3.5 w-3.5 text-[#0D8A62]" />
                    <span>Skema Termin Terproteksi (5 Tahap + Retensi 90 Hari)</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D8A62]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Cair sesuai bukti progres
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {estimate.milestones.map((ms) => (
                    <div
                      key={ms.stage}
                      className="flex flex-col justify-between gap-1 rounded-xl bg-white px-3.5 py-2.5 text-xs sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                        <div>
                          <span className="font-bold text-[#0F2C26]">
                            {ms.stage} ({ms.percentage}%):
                          </span>{' '}
                          <span className="font-semibold text-[#161B1A]">
                            {ms.title}
                          </span>
                          <div className="text-[11px] text-[#586360]">
                            {ms.releaseCondition}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 font-mono text-xs font-extrabold text-[#161B1A] sm:text-right">
                        {formatRupiahShort(ms.amount)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-[#E6E2D8] pt-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#586360]">
                Cocokkan langsung estimasi{' '}
                <strong className="font-mono text-[#161B1A]">
                  {formatRupiahShort(estimate.avgTotal)}
                </strong>{' '}
                dengan kontraktor di {city}.
              </p>
              <button
                type="button"
                onClick={() =>
                  onApplyBudgetFilter({
                    category,
                    city,
                    avgTotal: estimate.avgTotal,
                  })
                }
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C86432] px-5 py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B05326]"
              >
                <span>Filter Kontraktor Sesuai Budget Ini</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
