import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Layers,
  Lock,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Slider } from 'radix-ui';
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from 'recharts';
import { SOLO_RAYA_AREAS } from '../data/contractors';
import type {
  ArchitectureStyleId,
  CityArea,
  ProjectCategory,
  RabTier,
  StudioMaterialSpecs,
  StudioScopeConfig,
} from '../types/contractor';
import { cn } from '../utils/cn';
import {
  calculateStudioEstimate,
  formatRupiah,
  formatRupiahShort,
} from '../utils/format';
import { InfoTooltip } from './ui/InfoTooltip';

interface RenovationStudioProps {
  config: StudioScopeConfig;
  onChangeConfig: (next: StudioScopeConfig) => void;
  onApplyBudgetFilter: (params: {
    category: ProjectCategory;
    city: CityArea;
    avgTotal: number;
  }) => void;
  onSubmitScopeToBrief: (summaryText: string, avgTotal: number) => void;
  onGoToBidLeveling: () => void;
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

const STYLE_PRESETS: Array<{
  id: ArchitectureStyleId;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
}> = [
  {
    id: 'tropis-jawa',
    title: 'Tropis Jawa Modern',
    subtitle: 'Bukaan lebar, overstek teduh, aksen kayu & batu alam hangat',
    image: '/images/hero-tropical-house.jpg',
    badge: '+5% Detail Fasad',
  },
  {
    id: 'minimalis-fungsional',
    title: 'Minimalis Fungsional',
    subtitle: 'Garis bersih, efisiensi struktur, perawatan jangka panjang mudah',
    image: '/images/project-minimalist-home.jpg',
    badge: 'Basis Efisien',
  },
  {
    id: 'komersial-hangat',
    title: 'Komersial & Kafe Hangat',
    subtitle: 'Ekspos bata/acian, utilitas MEP kapasitas tinggi, pencahayaan aksen',
    image: '/images/project-cafe.jpg',
    badge: '+8% MEP & Finishing',
  },
];

const MATERIAL_GROUPS: Array<{
  key: keyof StudioMaterialSpecs;
  title: string;
  options: Record<RabTier, { label: string; spec: string }>;
}> = [
  {
    key: 'struktur',
    title: 'Struktur Besi & Pondasi',
    options: {
      ekonomis: { label: 'Ekonomis SNI', spec: 'Besi SNI Ø10-12, beton K-225' },
      menengah: { label: 'Menengah', spec: 'Krakatau Steel Ø13 ulir, Ready Mix K-250' },
      premium: { label: 'Premium', spec: 'Krakatau Steel Ø16 ulir, K-300 + uji lab' },
    },
  },
  {
    key: 'dinding',
    title: 'Dinding, Atap & Waterproofing',
    options: {
      ekonomis: { label: 'Ekonomis SNI', spec: 'Hebel 10cm, baja ringan 0.75mm' },
      menengah: { label: 'Menengah', spec: 'Blesscon + Bluescope Zacs + Sika dak' },
      premium: { label: 'Premium', spec: 'Bata merah ekspose, genteng keramik, 3-lapis' },
    },
  },
  {
    key: 'lantai',
    title: 'Lantai & Plafon',
    options: {
      ekonomis: { label: 'Ekonomis SNI', spec: 'Keramik 60×60 + gypsum standar' },
      menengah: { label: 'Menengah', spec: 'Roman Granit 60×60 + Jayaboard 9mm' },
      premium: { label: 'Premium', spec: 'Slab granit 80×80 / parket kayu + drop ceiling' },
    },
  },
  {
    key: 'kusenSanitair',
    title: 'Kusen, Pintu & Sanitair',
    options: {
      ekonomis: { label: 'Ekonomis SNI', spec: 'Aluminium 3", sanitair SNI standar' },
      menengah: { label: 'Menengah', spec: 'Aluminium YKK 4", sanitair TOTO Eco' },
      premium: { label: 'Premium', spec: 'Kayu jati oven, kaca tempered, TOTO Premium' },
    },
  },
];

const TIER_KEYS: RabTier[] = ['ekonomis', 'menengah', 'premium'];

export function RenovationStudio({
  config,
  onChangeConfig,
  onApplyBudgetFilter,
  onSubmitScopeToBrief,
  onGoToBidLeveling,
}: RenovationStudioProps) {
  const [externalQuoteMillions, setExternalQuoteMillions] = useState<string>('');

  const estimate = useMemo(() => calculateStudioEstimate(config), [config]);
  const activeStyle =
    STYLE_PRESETS.find((s) => s.id === config.stylePreset) ?? STYLE_PRESETS[0];

  const externalQuoteValue = Number(externalQuoteMillions) * 1_000_000;
  const hasExternalQuote =
    externalQuoteMillions.trim() !== '' &&
    !Number.isNaN(externalQuoteValue) &&
    externalQuoteValue > 0;

  const quoteVerdict = useMemo(() => {
    if (!hasExternalQuote) return null;
    if (externalQuoteValue < estimate.redFlagThreshold) {
      return {
        tone: 'danger' as const,
        title: 'RED FLAG: Indikasi Harga Pancingan ("Ndobol")',
        desc: `Penawaran ${formatRupiahShort(externalQuoteValue)} berada jauh di bawah batas aman SNI (${formatRupiahShort(estimate.redFlagThreshold)}). Risiko sangat tinggi terjadi downgrade besi/semen atau tagihan biaya siluman di tengah jalan.`,
      };
    }
    if (externalQuoteValue < estimate.minTotal) {
      return {
        tone: 'warn' as const,
        title: 'Mepet Batas Bawah: Wajib Audit Item RAB',
        desc: `Penawaran ${formatRupiahShort(externalQuoteValue)} sedikit di bawah kisaran wajar. Periksa item yang mungkin sengaja dikeluarkan (waterproofing, MEP, buang puing).`,
      };
    }
    if (externalQuoteValue <= estimate.maxTotal) {
      return {
        tone: 'good' as const,
        title: 'Masuk Rentang Wajar SNI Solo Raya',
        desc: `Penawaran ${formatRupiahShort(externalQuoteValue)} realistis untuk spesifikasi yang Anda pilih. Pastikan kontrak memuat merek material tertulis dan retensi 5%.`,
      };
    }
    return {
      tone: 'high' as const,
      title: 'Di Atas Rata-Rata Pasar Solo Raya',
      desc: `Penawaran ${formatRupiahShort(externalQuoteValue)} lebih tinggi dari estimasi wajar (${formatRupiahShort(estimate.maxTotal)}). Minta rincian volume dan bandingkan dengan 2 kontraktor lain.`,
    };
  }, [externalQuoteValue, hasExternalQuote, estimate]);

  const updateSpec = (key: keyof StudioMaterialSpecs, level: RabTier) => {
    onChangeConfig({
      ...config,
      specs: { ...config.specs, [key]: level },
    });
  };

  const buildSummaryText = () =>
    `Scope Studio RAB: ${config.category} ${config.areaM2} m² (${config.floors} Lantai) di ${config.city}, gaya ${activeStyle.title}. Material: Struktur ${config.specs.struktur}, Dinding ${config.specs.dinding}, Lantai ${config.specs.lantai}, Kusen/Sanitair ${config.specs.kusenSanitair}. Estimasi wajar: ${formatRupiahShort(estimate.minTotal)} – ${formatRupiahShort(estimate.maxTotal)}.`;

  const structureAndMaterialEst = Math.round(estimate.avgTotal * 0.62);
  const laborAndMgmtEst = Math.round(estimate.avgTotal * 0.33);
  const retentionEst = Math.round(estimate.avgTotal * 0.05);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="bg-[#F7F6F5]"
    >
      {/* Top Architectural Header Strip */}
      <section className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
                Studio RAB &amp; Spesifikasi SNI · Solo Raya 2026
              </span>
              <h1 className="mt-2 text-3xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
                Hitung anggaran wajar{' '}
                <strong className="font-bold">sebelum meminta penawaran</strong>
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#586360]">
                Atur luas bangunan, gaya arsitektur, dan 4 komponen material di kiri
                untuk melihat kisaran biaya pasar Solo Raya secara langsung. Gunakan
                hasilnya sebagai patokan saat menilai penawaran dari luar.
              </p>
            </div>

            <button
              type="button"
              onClick={onGoToBidLeveling}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#DCD5CE] px-4 py-2.5 text-xs font-semibold text-[#161B1A] transition-colors hover:bg-[#CDC3B9] lg:self-auto"
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>Bandingkan 3 Penawaran RAB</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Block-Style Sticky Split Studio */}
      <section className="border-b border-[#E8C5B5]">
        <div className="block-rail-frame px-4 py-10 sm:px-9 sm:py-12">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Warm Stone #EFEBE9 Step Cards (7 cols) */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              {/* Step 1: Project Scope & Location */}
              <div className="rounded-2xl border border-[#DCD5CE]/80 bg-[#EFEBE9] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#161B1A]">
                    1. Parameter Bangunan &amp; Wilayah Solo Raya
                  </h2>
                  <span className="rounded-md bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-[#0F2C26]">
                    Indeks Lokal 2026
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {CATEGORY_OPTIONS.map((item) => {
                    const active = config.category === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => onChangeConfig({ ...config, category: item.value })}
                        className={cn(
                          'rounded-lg border p-3 text-left transition-all',
                          active
                            ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                            : 'border-[#DCD5CE] bg-white text-[#161B1A] hover:border-[#0F2C26]',
                        )}
                      >
                        <div className="text-xs font-bold">{item.label}</div>
                        <div
                          className={cn(
                            'mt-0.5 text-[11px]',
                            active ? 'text-[#EAF3F0]/80' : 'text-[#586360]',
                          )}
                        >
                          {item.hint}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Precision Area Slider */}
                <div className="mt-6 rounded-xl border border-[#DCD5CE] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold tracking-wider text-[#586360] uppercase">
                      Luas Bangunan Rencana
                    </label>
                    <span className="rounded-md bg-[#0F2C26] px-2.5 py-1 font-mono text-sm font-extrabold text-white tabular-nums">
                      {config.areaM2} m²
                    </span>
                  </div>

                  <div className="mt-4 px-1">
                    <Slider.Root
                      value={[config.areaM2]}
                      min={36}
                      max={500}
                      step={5}
                      onValueChange={(vals) => {
                        const nextArea = vals[0];
                        if (typeof nextArea === 'number') {
                          onChangeConfig({ ...config, areaM2: nextArea });
                        }
                      }}
                      aria-label="Luas bangunan dalam meter persegi"
                      className="relative flex h-6 w-full touch-none items-center select-none"
                    >
                      <Slider.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-[#EFEBE9]">
                        <Slider.Range className="absolute h-full bg-[#C86432]" />
                      </Slider.Track>
                      <Slider.Thumb className="block h-5 w-5 rounded-full border-2 border-white bg-[#C86432] shadow-md transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-[#0F2C26] focus-visible:outline-none" />
                    </Slider.Root>
                  </div>
                  <div className="mt-1 flex justify-between font-mono text-[11px] text-[#586360]">
                    <span>36 m²</span>
                    <span>160 m²</span>
                    <span>320 m²</span>
                    <span>500 m²</span>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                      Jumlah Lantai
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {([1, 2, 3] as const).map((fl) => (
                        <button
                          key={fl}
                          type="button"
                          onClick={() => onChangeConfig({ ...config, floors: fl })}
                          className={cn(
                            'rounded-lg border py-2.5 font-mono text-xs font-bold transition-colors',
                            config.floors === fl
                              ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                              : 'border-[#DCD5CE] bg-white text-[#161B1A] hover:border-[#0F2C26]',
                          )}
                        >
                          {fl} Lt
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="block">
                    <span className="block text-[11px] font-bold tracking-wider text-[#586360] uppercase">
                      Kabupaten / Kota Solo Raya
                    </span>
                    <select
                      value={config.city}
                      onChange={(e) =>
                        onChangeConfig({ ...config, city: e.target.value as CityArea })
                      }
                      className="mt-2 w-full cursor-pointer rounded-lg border border-[#DCD5CE] bg-white px-3.5 py-2.5 text-xs font-bold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                    >
                      {SOLO_RAYA_AREAS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              {/* Step 2: 3-Up Architectural Look Selector (Swaps Live Sticky Render on Right) */}
              <div className="rounded-2xl border border-[#DCD5CE]/80 bg-[#EFEBE9] p-6">
                <h2 className="text-base font-bold text-[#161B1A]">
                  2. Pilih Arah Gaya Arsitektur
                </h2>
                <p className="mt-1 text-xs text-[#586360]">
                  Klik salah satu gaya untuk memperbarui pratinjau ruang dan estimasi
                  fasad di sebelah kanan.
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {STYLE_PRESETS.map((preset) => {
                    const active = config.stylePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, stylePreset: preset.id })
                        }
                        className={cn(
                          'group overflow-hidden rounded-xl border bg-white text-left transition-all',
                          active
                            ? 'border-[#C86432] ring-1 ring-[#C86432]'
                            : 'border-[#DCD5CE] hover:border-[#0F2C26]',
                        )}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#161B1A]">
                          <img
                            src={preset.image}
                            alt={preset.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-3">
                          <span className="font-mono text-[10px] font-bold text-[#C86432] uppercase">
                            {preset.badge}
                          </span>
                          <div className="mt-0.5 text-xs font-bold text-[#161B1A]">
                            {preset.title}
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[#586360]">
                            {preset.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Granular 4-Part Material Specification Selector */}
              <div className="rounded-2xl border border-[#DCD5CE]/80 bg-[#EFEBE9] p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#161B1A]">
                  <Layers className="h-4 w-4 text-[#C86432]" aria-hidden="true" />
                  <span>3. Kunci Kelas Material SNI per Komponen</span>
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#586360]">
                  Saran kurator: jaga besi tulangan dan pondasi minimal di kelas Menengah,
                  lalu sesuaikan lantai atau sanitair mengikuti batas anggaran Anda.
                </p>

                <div className="mt-4 space-y-3">
                  {MATERIAL_GROUPS.map((group) => {
                    const currentLevel = config.specs[group.key];
                    return (
                      <div
                        key={group.key}
                        className="rounded-xl border border-[#DCD5CE] bg-white p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#161B1A]">
                            {group.title}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#0D8A62]">
                            {group.options[currentLevel].spec}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2">
                          {TIER_KEYS.map((tierKey) => {
                            const active = currentLevel === tierKey;
                            return (
                              <button
                                key={tierKey}
                                type="button"
                                onClick={() => updateSpec(group.key, tierKey)}
                                className={cn(
                                  'rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-all',
                                  active
                                    ? 'border-[#0F2C26] bg-[#0F2C26] text-white'
                                    : 'border-[#DCD5CE] bg-[#F7F6F5] text-[#586360] hover:border-[#0F2C26] hover:text-[#161B1A]',
                                )}
                              >
                                {group.options[tierKey].label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Interactive External Quote "Ndobol" Detector */}
              <div className="rounded-2xl border border-[#DCD5CE]/80 bg-white p-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-[#C23B3B]" />
                    <h2 className="text-base font-bold text-[#161B1A]">
                      4. Detektor Harga Pancingan (&ldquo;Ndobol&rdquo;)
                    </h2>
                  </div>
                  <InfoTooltip
                    label="Penjelasan ambang batas 82% SNI"
                    content="Penawaran kontraktor lebih dari 18% di bawah batas minimum SNI Solo Raya secara historis berujung pada penyusutan diameter besi, semen curah, atau biaya tambah mendadak."
                  />
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#586360]">
                  Batas waspada SNI untuk proyek Anda saat ini adalah{' '}
                  <strong className="font-mono text-[#C23B3B] tabular-nums">
                    {formatRupiahShort(estimate.redFlagThreshold)}
                  </strong>
                  . Punya penawaran dari luar? Uji nominalnya di sini:
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <div className="relative min-w-[200px] flex-1">
                    <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-xs font-bold text-[#586360]">
                      Rp
                    </span>
                    <input
                      type="number"
                      min={50}
                      max={10000}
                      value={externalQuoteMillions}
                      onChange={(e) => setExternalQuoteMillions(e.target.value)}
                      placeholder={String(
                        Math.round(estimate.redFlagThreshold / 1_000_000) - 40,
                      )}
                      aria-label="Masukkan nominal penawaran luar dalam juta rupiah"
                      className="w-full rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] py-2.5 pr-12 pl-9 font-mono text-xs font-bold text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                    />
                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[11px] font-bold text-[#586360]">
                      Juta
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExternalQuoteMillions(
                        String(
                          Math.max(
                            100,
                            Math.round(estimate.redFlagThreshold / 1_000_000) - 45,
                          ),
                        ),
                      )
                    }
                    className="shrink-0 rounded-lg border border-[#C23B3B]/35 bg-[#FDF2F2] px-4 py-2.5 text-xs font-semibold text-[#C23B3B] hover:bg-[#fee2e2]"
                  >
                    Coba Contoh Harga Miring
                  </button>
                </div>

                {quoteVerdict && (
                  <div
                    className={cn(
                      'mt-3 rounded-xl border p-4 text-xs leading-relaxed',
                      quoteVerdict.tone === 'danger'
                        ? 'border-[#C23B3B]/35 bg-[#FDF2F2] text-[#991B1B]'
                        : quoteVerdict.tone === 'warn'
                          ? 'border-[#D97706]/35 bg-[#FFFBEB] text-[#92400E]'
                          : quoteVerdict.tone === 'good'
                            ? 'border-[#0D8A62]/30 bg-[#EAF3F0] text-[#0F2C26]'
                            : 'border-[#DCD5CE] bg-[#F7F6F5] text-[#161B1A]',
                    )}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      {quoteVerdict.tone === 'danger' ? (
                        <ShieldAlert className="h-4 w-4 shrink-0 text-[#C23B3B]" />
                      ) : (
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D8A62]" />
                      )}
                      <span>{quoteVerdict.title}</span>
                    </div>
                    <p className="mt-1">{quoteVerdict.desc}</p>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Block Live Sticky Architectural Stage + Floating White Budget Overlay Card (5 cols) */}
            <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#DCD5CE] bg-white shadow-[0_20px_48px_-22px_rgba(15,44,38,0.2)]">
                {/* Live Swapping Square/Landscape Architectural Visual */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#161B1A]">
                  <motion.img
                    key={activeStyle.image}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    src={activeStyle.image}
                    alt={`Pratinjau ${activeStyle.title}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161B1A]/75 to-transparent" />
                  <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between text-white">
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4A27E] uppercase">
                        Pratinjau Gaya Terpilih
                      </div>
                      <div className="text-sm font-bold">{activeStyle.title}</div>
                    </div>
                    <span className="rounded-md bg-white/15 px-2.5 py-1 font-mono text-[11px] font-bold backdrop-blur-xs">
                      {config.areaM2} m² · {config.floors} Lt
                    </span>
                  </div>
                </div>

                {/* Block's Floating-Style Crisp White Budget Breakdown Card */}
                <div className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFEBE9] pb-4">
                    <div>
                      <div className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#586360] uppercase">
                        Estimasi Wajar SNI ({config.city})
                      </div>
                      <div className="mt-1 font-mono text-2xl font-extrabold tracking-tight text-[#161B1A] tabular-nums">
                        {formatRupiahShort(estimate.minTotal)} –{' '}
                        {formatRupiahShort(estimate.maxTotal)}
                      </div>
                    </div>
                    <span className="rounded-md bg-[#EFEBE9] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0F2C26]">
                      {estimate.estimatedMonthsMin}–{estimate.estimatedMonthsMax} Bln
                    </span>
                  </div>

                  {/* Clean Line-Item Budget Breakdown (Exact Block Visualizer Style) */}
                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <dt className="text-[#586360]">Struktur &amp; Material SNI (62%)</dt>
                      <dd className="font-mono font-bold text-[#161B1A] tabular-nums">
                        {formatRupiahShort(structureAndMaterialEst)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#586360]">Upah, MEP &amp; Manajemen (33%)</dt>
                      <dd className="font-mono font-bold text-[#161B1A] tabular-nums">
                        {formatRupiahShort(laborAndMgmtEst)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[#586360]">Dana Retensi Escrow 90 Hari (5%)</dt>
                      <dd className="font-mono font-bold text-[#0D8A62] tabular-nums">
                        {formatRupiahShort(retentionEst)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#EFEBE9] pt-2.5">
                      <dt className="font-bold text-[#161B1A]">
                        Rata-Rata ({formatRupiahShort(estimate.avgPerM2)}/m²)
                      </dt>
                      <dd className="font-mono text-sm font-extrabold text-[#C86432] tabular-nums">
                        {formatRupiah(estimate.avgTotal)}
                      </dd>
                    </div>
                  </dl>

                  {/* Primary & Secondary Actions */}
                  <div className="mt-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        onSubmitScopeToBrief(buildSummaryText(), estimate.avgTotal)
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C86432] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#B05326]"
                    >
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      <span>Kunci Scope &amp; Minta 3 Penawaran RAB</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onApplyBudgetFilter({
                          category: config.category,
                          city: config.city,
                          avgTotal: estimate.avgTotal,
                        })
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] px-4 py-2.5 text-xs font-semibold text-[#161B1A] transition-colors hover:border-[#0F2C26] hover:bg-white"
                    >
                      <span>Lihat Kontraktor di {config.city}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom 2-Column Analytical Band: Recharts Cost Allocation + 5-Termin Escrow Schedule */}
      <section className="border-b border-[#E8C5B5] bg-white">
        <div className="block-rail-frame px-4 py-12 sm:px-9">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Recharts Donut Cost Allocation */}
            <div className="min-w-0 overflow-hidden rounded-xl border border-[#DCD5CE] bg-[#F7F6F5] p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-[#161B1A]">
                <span>Komposisi Alokasi Biaya Wajar</span>
                <span className="font-mono text-xs text-[#0F2C26] tabular-nums">
                  {formatRupiahShort(estimate.avgTotal)}
                </span>
              </div>

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-12">
                <div className="h-44 min-w-0 sm:col-span-5">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={estimate.breakdown}
                        dataKey="amount"
                        nameKey="label"
                        innerRadius={40}
                        outerRadius={68}
                        paddingAngle={2}
                        stroke="none"
                      >
                        {estimate.breakdown.map((entry) => (
                          <Cell key={entry.label} fill={entry.color} />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: '#0F2C26',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#F8F7F4',
                          fontSize: '12px',
                        }}
                        formatter={(val) => formatRupiahShort(Number(val))}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="min-w-0 space-y-2 sm:col-span-7">
                  {estimate.breakdown.map((item) => (
                    <div
                      key={item.label}
                      className="flex min-w-0 items-center justify-between gap-2 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2 font-medium text-[#161B1A]">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-xs"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-bold text-[#0F2C26] tabular-nums">
                        {item.percentage}% · {formatRupiahShort(item.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Protected 5-Termin Escrow Schedule Preview */}
            <div className="min-w-0 rounded-xl border border-[#DCD5CE] bg-[#EFEBE9]/70 p-5 sm:p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F2C26]">
                  <Lock className="h-4 w-4 text-[#0D8A62]" aria-hidden="true" />
                  <span>Skema 5 Termin Escrow + Retensi 90 Hari</span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#586360]">
                  100% Progres
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {estimate.milestones.map((ms) => (
                  <div
                    key={ms.stage}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#DCD5CE] bg-white px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0D8A62]" />
                      <span className="truncate font-medium text-[#161B1A]">
                        <strong className="text-[#0F2C26]">{ms.stage}</strong> (
                        {ms.percentage}%) · {ms.title}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono font-bold text-[#161B1A] tabular-nums">
                      {formatRupiahShort(ms.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
