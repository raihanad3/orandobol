import type {
  ArchitectureStyleId,
  CityArea,
  ProjectCategory,
  RabCalculatorInput,
  RabEstimateResult,
  RabTier,
  StudioScopeConfig,
} from '../types/contractor';

/**
 * Format numeric IDR value into standard Indonesian Rupiah string (e.g. Rp 845.000.000).
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Format numeric IDR value into compact editorial notation (e.g. Rp 845 Jt, Rp 1,42 M).
 */
export function formatRupiahShort(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000_000) {
    const val = (abs / 1_000_000_000).toFixed(2).replace('.', ',');
    return `${sign}Rp ${val} M`;
  }
  if (abs >= 1_000_000) {
    const rounded = Math.round(abs / 1_000_000);
    return `${sign}Rp ${rounded.toLocaleString('id-ID')} Jt`;
  }
  return formatRupiah(amount);
}

/**
 * Format percentage variance between initial and actual RAB (e.g. "+0,8%", "+36,0% (Bengkak Parah)").
 */
export function formatRabDelta(initial: number, actual: number): {
  pct: number;
  label: string;
  tone: 'positive' | 'neutral' | 'warn' | 'danger';
} {
  const pct = ((actual - initial) / initial) * 100;
  const absFormatted = Math.abs(pct).toFixed(1).replace('.', ',');
  if (Math.abs(pct) < 0.05) {
    return { pct: 0, label: '0,0% (Presisi)', tone: 'positive' };
  }
  if (pct < 0) {
    return { pct, label: `-${absFormatted}% (Lebih Hemat)`, tone: 'positive' };
  }
  if (pct <= 2.5) {
    return { pct, label: `+${absFormatted}% (Dalam Toleransi)`, tone: 'neutral' };
  }
  if (pct <= 15) {
    return { pct, label: `+${absFormatted}% (Melebihi RAB)`, tone: 'warn' };
  }
  return { pct, label: `+${absFormatted}% (Bengkak Parah)`, tone: 'danger' };
}

const BASE_PER_M2_BY_TIER: Record<RabTier, { min: number; max: number }> = {
  ekonomis: { min: 3_600_000, max: 4_250_000 },
  menengah: { min: 4_600_000, max: 5_600_000 },
  premium: { min: 6_300_000, max: 7_900_000 },
};

const CATEGORY_MULTIPLIER: Record<ProjectCategory, number> = {
  'Rumah Tinggal': 1.0,
  'Kafe & Resto': 1.12,
  'Ruko & Kantor': 1.08,
  'Kos & Villa': 1.06,
  Renovasi: 0.94,
};

const CITY_MULTIPLIER: Record<CityArea, number> = {
  'Kota Surakarta (Solo)': 1.04,
  'Kab. Sukoharjo': 1.03,
  'Kab. Karanganyar': 1.01,
  'Kab. Boyolali': 0.98,
  'Kab. Klaten': 0.97,
  'Kab. Sragen': 0.94,
  'Kab. Wonogiri': 0.93,
};

const FLOOR_MULTIPLIER: Record<1 | 2 | 3, number> = {
  1: 1.0,
  2: 1.07,
  3: 1.14,
};

const STYLE_MULTIPLIER: Record<ArchitectureStyleId, number> = {
  'tropis-jawa': 1.05,
  'minimalis-fungsional': 1.0,
  'komersial-hangat': 1.08,
};

const TIER_WEIGHT_SCORE: Record<RabTier, number> = {
  ekonomis: 0,
  menengah: 1,
  premium: 2,
};

function buildEstimateFromPerM2(
  minPerM2: number,
  maxPerM2: number,
  areaM2: number,
  floors: 1 | 2 | 3,
): RabEstimateResult {
  const avgPerM2 = Math.round((minPerM2 + maxPerM2) / 2);
  const minTotal = minPerM2 * areaM2;
  const maxTotal = maxPerM2 * areaM2;
  const avgTotal = avgPerM2 * areaM2;

  // Quotes >18% below minimum realistic SNI cost indicate high risk of spec downgrade or hidden fees
  const redFlagThreshold = Math.round(minTotal * 0.82);

  const baseMonths = areaM2 / 34 + (floors - 1) * 1.4;
  const estimatedMonthsMin = Math.max(3, Math.round(baseMonths));
  const estimatedMonthsMax = estimatedMonthsMin + 2;

  const breakdown = [
    {
      label: 'Struktur & Pondasi SNI',
      percentage: 34,
      amount: Math.round(avgTotal * 0.34),
      color: '#0F2C26',
    },
    {
      label: 'Arsitektur & Finishing',
      percentage: 30,
      amount: Math.round(avgTotal * 0.3),
      color: '#C86432',
    },
    {
      label: 'MEP (Listrik & Plumbing)',
      percentage: 14,
      amount: Math.round(avgTotal * 0.14),
      color: '#0D8A62',
    },
    {
      label: 'Upah Tukang & Mandor',
      percentage: 14,
      amount: Math.round(avgTotal * 0.14),
      color: '#586360',
    },
    {
      label: 'Manajemen & Garansi',
      percentage: 8,
      amount: Math.round(avgTotal * 0.08),
      color: '#D4A373',
    },
  ];

  const retentionAmount = Math.round(avgTotal * 0.05);

  const milestones = [
    {
      stage: 'Termin 1',
      title: 'Persiapan Lahan, Bouwplank & Pondasi',
      percentage: 20,
      amount: Math.round(avgTotal * 0.2),
      releaseCondition: 'Setelah kontrak RAB terkunci & foto ukur lapangan disetujui.',
    },
    {
      stage: 'Termin 2',
      title: 'Pekerjaan Struktur Kolom, Balok & Dak',
      percentage: 25,
      amount: Math.round(avgTotal * 0.25),
      releaseCondition: 'Lolos inspeksi diameter besi SNI & mutu cor oleh kurator.',
    },
    {
      stage: 'Termin 3',
      title: 'Dinding Bata, Atap & Instalasi MEP Kasar',
      percentage: 25,
      amount: Math.round(avgTotal * 0.25),
      releaseCondition: 'Uji tekan pipa air bersih & jalur kabel NYM selesai.',
    },
    {
      stage: 'Termin 4',
      title: 'Acian, Lantai, Kusen & Finishing Cat',
      percentage: 25,
      amount: Math.round(avgTotal * 0.25),
      releaseCondition: 'Berita Acara Serah Terima (BAST-1) bersama pemilik proyek.',
    },
    {
      stage: 'Retensi',
      title: 'Masa Pemeliharaan & Uji Kebocoran (90 Hari)',
      percentage: 5,
      amount: retentionAmount,
      releaseCondition: 'Cair setelah 90 hari bangunan ditempati tanpa cacat minor.',
    },
  ];

  return {
    minTotal,
    maxTotal,
    avgTotal,
    minPerM2,
    maxPerM2,
    avgPerM2,
    redFlagThreshold,
    estimatedMonthsMin,
    estimatedMonthsMax,
    breakdown,
    milestones,
    retentionAmount,
  };
}

/**
 * Compute realistic Solo Raya construction RAB estimate from simple tier input.
 */
export function calculateRabEstimate(input: RabCalculatorInput): RabEstimateResult {
  const tierBase = BASE_PER_M2_BY_TIER[input.tier];
  const multiplier =
    CATEGORY_MULTIPLIER[input.category] *
    CITY_MULTIPLIER[input.city] *
    FLOOR_MULTIPLIER[input.floors];

  const minPerM2 = Math.round((tierBase.min * multiplier) / 50_000) * 50_000;
  const maxPerM2 = Math.round((tierBase.max * multiplier) / 50_000) * 50_000;

  return buildEstimateFromPerM2(minPerM2, maxPerM2, input.areaM2, input.floors);
}

/**
 * Compute granular Block Renovation Studio RAB estimate incorporating
 * architectural style and 4 independent material specification levels.
 */
export function calculateStudioEstimate(config: StudioScopeConfig): RabEstimateResult {
  const weightedTierIndex =
    TIER_WEIGHT_SCORE[config.specs.struktur] * 0.34 +
    TIER_WEIGHT_SCORE[config.specs.dinding] * 0.22 +
    TIER_WEIGHT_SCORE[config.specs.lantai] * 0.24 +
    TIER_WEIGHT_SCORE[config.specs.kusenSanitair] * 0.2;

  // Interpolate smoothly between ekonomis (0), menengah (1), and premium (2)
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const baseMin =
    weightedTierIndex <= 1
      ? lerp(
          BASE_PER_M2_BY_TIER.ekonomis.min,
          BASE_PER_M2_BY_TIER.menengah.min,
          weightedTierIndex,
        )
      : lerp(
          BASE_PER_M2_BY_TIER.menengah.min,
          BASE_PER_M2_BY_TIER.premium.min,
          weightedTierIndex - 1,
        );

  const baseMax =
    weightedTierIndex <= 1
      ? lerp(
          BASE_PER_M2_BY_TIER.ekonomis.max,
          BASE_PER_M2_BY_TIER.menengah.max,
          weightedTierIndex,
        )
      : lerp(
          BASE_PER_M2_BY_TIER.menengah.max,
          BASE_PER_M2_BY_TIER.premium.max,
          weightedTierIndex - 1,
        );

  const multiplier =
    CATEGORY_MULTIPLIER[config.category] *
    CITY_MULTIPLIER[config.city] *
    FLOOR_MULTIPLIER[config.floors] *
    STYLE_MULTIPLIER[config.stylePreset];

  const minPerM2 = Math.round((baseMin * multiplier) / 50_000) * 50_000;
  const maxPerM2 = Math.round((baseMax * multiplier) / 50_000) * 50_000;

  return buildEstimateFromPerM2(minPerM2, maxPerM2, config.areaM2, config.floors);
}
