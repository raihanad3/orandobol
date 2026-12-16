import type {
  CityArea,
  Contractor,
  ContractorForensics,
  PermitRecord,
  SpkCheckPoint,
} from '../types/contractor';
import { CONTRACTORS, SOLO_RAYA_AREAS } from './contractors';

const BASE_SPK_ITEMS: Array<Omit<SpkCheckPoint, 'passed'>> = [
  {
    id: 'spk-1',
    title: 'RAB Itemized Terkunci + Merek Material SNI',
    detail: 'Mencantumkan diameter besi, tipe semen, merek pipa, dan volume terukur per item.',
  },
  {
    id: 'spk-2',
    title: 'Jadwal Termin Berbasis Bobot Progres Fisik',
    detail: 'Pencairan dana mengikuti capaian foto progres, bukan berdasarkan tanggal kalender.',
  },
  {
    id: 'spk-3',
    title: 'Klausul Addendum Tertulis Anti Biaya Siluman',
    detail: 'Pekerjaan tambah/kurang wajib disetujui pemilik secara tertulis sebelum dikerjakan.',
  },
  {
    id: 'spk-4',
    title: 'Klausul Retensi Pemeliharaan 5% (90 Hari)',
    detail: 'Dana jaminan ditahan selama 90 hari pasca serah terima untuk garansi kebocoran & retak rambut.',
  },
  {
    id: 'spk-5',
    title: 'Penalti Keterlambatan Jadwal (Denda Harian)',
    detail: 'Aturan denda progresif jika serah terima meleset tanpa alasan force majeure.',
  },
  {
    id: 'spk-6',
    title: 'Garansi Struktur Tertulis & Berita Acara BAST',
    detail: 'Jaminan struktur tertulis ditandatangani di atas materai disertai gambar as-built.',
  },
  {
    id: 'spk-7',
    title: 'Kepatuhan K3 Lapangan & Izin Lingkungan/PBG',
    detail: 'Kelengkapan APD dasar tukang, pengamanan material, dan pendampingan dokumen PBG.',
  },
];

const AREA_CODE: Record<CityArea, string> = {
  'Kota Surakarta (Solo)': '3372',
  'Kab. Sukoharjo': '3311',
  'Kab. Karanganyar': '3313',
  'Kab. Boyolali': '3309',
  'Kab. Klaten': '3310',
  'Kab. Sragen': '3314',
  'Kab. Wonogiri': '3312',
};

const EXTRA_DISTRICTS: Record<CityArea, string[]> = {
  'Kota Surakarta (Solo)': ['Laweyan', 'Banjarsari', 'Jebres', 'Serengan'],
  'Kab. Sukoharjo': ['Solo Baru (Grogol)', 'Kartasura', 'Baki', 'Mojolaban'],
  'Kab. Karanganyar': ['Colomadu', 'Jaten / Palur', 'Tasikmadu', 'Tawangmangu'],
  'Kab. Boyolali': ['Ngemplak', 'Mojosongo', 'Sawit', 'Banyudono'],
  'Kab. Klaten': ['Klaten Tengah', 'Delanggu', 'Jogonalan', 'Prambanan'],
  'Kab. Sragen': ['Sragen Kota', 'Masaran', 'Karangmalang', 'Gemolong'],
  'Kab. Wonogiri': ['Selogiri', 'Wonogiri Kota', 'Ngadirojo', 'Baturetno'],
};

function buildSpkChecks(tier: Contractor['qualityTier'], spkPassed: number): SpkCheckPoint[] {
  return BASE_SPK_ITEMS.map((item, idx) => ({
    ...item,
    passed: tier === 'unggul' ? true : idx < spkPassed,
  }));
}

function buildContractorForensics(
  contractor: Contractor,
  sortedScoresDesc: number[],
): ContractorForensics {
  const rankIndex = sortedScoresDesc.indexOf(contractor.antiNdobolScore);
  const total = sortedScoresDesc.length;
  const percentileRank = Math.max(
    5,
    Math.min(98, Math.round(((total - rankIndex - 0.5) / total) * 100)),
  );
  const topPct = Math.max(5, 100 - percentileRank + 2);
  const topPercentLabel =
    contractor.qualityTier === 'unggul'
      ? `Top ${topPct}% Solo Raya`
      : contractor.qualityTier === 'cukup'
        ? `Persentil ke-${percentileRank}`
        : `Terbawah (Persentil ${percentileRank})`;

  const totalProj = contractor.verifiedProjectsCount;
  const y2026 = Math.max(1, Math.round(totalProj * 0.34));
  const y2025 = Math.max(1, Math.round(totalProj * 0.38));
  const y2024 = Math.max(1, totalProj - y2026 - y2025);

  const yearlyActivity = [
    { year: '2024', projects: y2024 },
    { year: '2025', projects: y2025 },
    { year: '2026', projects: y2026 },
  ];

  const valuationBuckets =
    contractor.qualityTier === 'unggul'
      ? [
          { label: '< Rp 500 Jt', count: Math.max(1, Math.round(totalProj * 0.2)) },
          { label: 'Rp 500 Jt – 1 M', count: Math.max(2, Math.round(totalProj * 0.45)) },
          { label: '> Rp 1 Miliar', count: Math.max(2, Math.round(totalProj * 0.35)) },
        ]
      : contractor.qualityTier === 'cukup'
        ? [
            { label: '< Rp 500 Jt', count: Math.max(2, Math.round(totalProj * 0.5)) },
            { label: 'Rp 500 Jt – 1 M', count: Math.max(1, Math.round(totalProj * 0.4)) },
            { label: '> Rp 1 Miliar', count: Math.max(0, Math.round(totalProj * 0.1)) },
          ]
        : [
            { label: '< Rp 500 Jt', count: Math.max(2, Math.round(totalProj * 0.7)) },
            { label: 'Rp 500 Jt – 1 M', count: Math.max(1, Math.round(totalProj * 0.3)) },
            { label: '> Rp 1 Miliar', count: 0 },
          ];

  const spkPassedCount =
    contractor.qualityTier === 'unggul'
      ? 7
      : contractor.qualityTier === 'cukup'
        ? 4
        : 1;

  const code = AREA_CODE[contractor.cityArea];
  const districts = EXTRA_DISTRICTS[contractor.cityArea];

  const primaryPermits: PermitRecord[] = contractor.projects.map((p, idx) => {
    const pct = ((p.rabActual - p.rabInitial) / p.rabInitial) * 100;
    const sign = pct > 0 ? '+' : '';
    const status: PermitRecord['status'] =
      contractor.qualityTier === 'buruk'
        ? 'Catatan Sengketa'
        : idx === 0 && p.yearCompleted === 2026 && contractor.qualityTier === 'unggul'
          ? 'Dalam Retensi'
          : 'Selesai Teraudit';

    return {
      permitNo: `PBG-${code}-${p.yearCompleted}-${String(214 + idx * 73 + totalProj * 5).padStart(4, '0')}`,
      projectName: p.name,
      district: p.location,
      category: p.category,
      year: p.yearCompleted,
      valuationIdr: p.rabActual,
      rabDeltaLabel: `${sign}${pct.toFixed(1).replace('.', ',')}%`,
      status,
    };
  });

  // Add 1-2 historical audited records to give BuildZoom-style permit table richness
  const extraPermits: PermitRecord[] = [
    {
      permitNo: `PBG-${code}-2025-${String(410 + totalProj * 9).padStart(4, '0')}`,
      projectName:
        contractor.specialties[0] === 'Kafe & Resto'
          ? `Renovasi Ruang Komersial ${districts[1]}`
          : `Hunian Keluarga 2 Lantai ${districts[1]}`,
      district: `${districts[1]}, ${contractor.cityArea}`,
      category: contractor.specialties[0] ?? 'Rumah Tinggal',
      year: 2025,
      valuationIdr: Math.round(((contractor.priceMinPerM2 + contractor.priceMaxPerM2) / 2) * 145),
      rabDeltaLabel:
        contractor.qualityTier === 'unggul'
          ? '+0,8%'
          : contractor.qualityTier === 'cukup'
            ? '+9,4%'
            : '+31,2%',
      status:
        contractor.qualityTier === 'buruk' ? 'Catatan Sengketa' : 'Selesai Teraudit',
    },
    {
      permitNo: `PBG-${code}-2024-${String(128 + totalProj * 7).padStart(4, '0')}`,
      projectName: `Renovasi & Perluasan ${districts[2]}`,
      district: `${districts[2]}, ${contractor.cityArea}`,
      category: contractor.specialties[1] ?? 'Renovasi',
      year: 2024,
      valuationIdr: Math.round(((contractor.priceMinPerM2 + contractor.priceMaxPerM2) / 2) * 110),
      rabDeltaLabel:
        contractor.qualityTier === 'unggul'
          ? '-0,4%'
          : contractor.qualityTier === 'cukup'
            ? '+11,2%'
            : '+27,5%',
      status:
        contractor.qualityTier === 'buruk' ? 'Catatan Sengketa' : 'Selesai Teraudit',
    },
  ];

  return {
    contractorId: contractor.id,
    percentileRank,
    topPercentLabel,
    yearlyActivity,
    valuationBuckets,
    spkPassedCount,
    spkChecks: buildSpkChecks(contractor.qualityTier, spkPassedCount),
    permits: [...primaryPermits, ...extraPermits],
  };
}

const SORTED_SCORES_DESC = [...CONTRACTORS]
  .map((c) => c.antiNdobolScore)
  .sort((a, b) => b - a);

export const CONTRACTOR_FORENSICS: Record<string, ContractorForensics> = Object.fromEntries(
  CONTRACTORS.map((c) => [c.id, buildContractorForensics(c, SORTED_SCORES_DESC)]),
);

export interface AreaMapStat {
  city: CityArea;
  shortName: string;
  totalContractors: number;
  unggulCount: number;
  cukupCount: number;
  burukCount: number;
  auditedProjectsTotal: number;
  fairAvgPerM2: number;
  featuredProjects: Array<{
    contractorId: string;
    contractorName: string;
    projectName: string;
    permitNo: string;
    valuationIdr: number;
    qualityTier: Contractor['qualityTier'];
  }>;
}

const SHORT_AREA_LABELS: Record<CityArea, string> = {
  'Kota Surakarta (Solo)': 'Surakarta',
  'Kab. Sukoharjo': 'Sukoharjo',
  'Kab. Karanganyar': 'Karanganyar',
  'Kab. Boyolali': 'Boyolali',
  'Kab. Klaten': 'Klaten',
  'Kab. Sragen': 'Sragen',
  'Kab. Wonogiri': 'Wonogiri',
};

export function getSoloRayaAreaStats(contractors: Contractor[] = CONTRACTORS): AreaMapStat[] {
  return SOLO_RAYA_AREAS.map((city) => {
    const inCity = contractors.filter((c) => c.cityArea === city);
    const safeContractors = inCity.filter((c) => c.qualityTier !== 'buruk');
    const fairPool = safeContractors.length > 0 ? safeContractors : inCity;

    const fairAvgPerM2 =
      fairPool.length > 0
        ? Math.round(
            fairPool.reduce((acc, c) => acc + (c.priceMinPerM2 + c.priceMaxPerM2) / 2, 0) /
              fairPool.length /
              50_000,
          ) * 50_000
        : 4_850_000;

    const featuredProjects = inCity.slice(0, 3).map((c) => {
      const f = CONTRACTOR_FORENSICS[c.id];
      const topPermit = f?.permits[0];
      return {
        contractorId: c.id,
        contractorName: c.name,
        projectName: topPermit?.projectName ?? c.projects[0]?.name ?? c.name,
        permitNo: topPermit?.permitNo ?? c.verificationId,
        valuationIdr: topPermit?.valuationIdr ?? c.projects[0]?.rabActual ?? 650_000_000,
        qualityTier: c.qualityTier,
      };
    });

    return {
      city,
      shortName: SHORT_AREA_LABELS[city],
      totalContractors: inCity.length,
      unggulCount: inCity.filter((c) => c.qualityTier === 'unggul').length,
      cukupCount: inCity.filter((c) => c.qualityTier === 'cukup').length,
      burukCount: inCity.filter((c) => c.qualityTier === 'buruk').length,
      auditedProjectsTotal: inCity.reduce((sum, c) => sum + c.verifiedProjectsCount, 0),
      fairAvgPerM2,
      featuredProjects,
    };
  });
}
