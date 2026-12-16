import type { BidLevelingRow, BidProposalMeta } from '../types/contractor';

export const BID_SCENARIO_CONTEXT = {
  title: 'Rumah Tropis 2 Lantai — 160 m²',
  location: 'Colomadu, Kab. Karanganyar (Solo Raya)',
  specTarget: 'Standar SNI Menengah (Besi Ulir Ø13, Granit 60×60, Aluminium YKK, TOTO)',
  fairMarketMin: 790_000_000,
  fairMarketMax: 910_000_000,
  redFlagThreshold: 648_000_000,
  curatorName: 'Ir. Bagus Pradipta (Kurator Sipil OraNdobol)',
  curatorHeadline:
    'Penawaran Rp 576 Jt terlihat paling murah di permukaan, tetapi menghilangkan 3 paket krusial dan menurunkan diameter besi struktur. Setelah celah dihitung, biaya riilnya membengkak ke Rp 815 Jt tanpa garansi.',
};

export const BID_PROPOSALS_META: BidProposalMeta[] = [
  {
    contractorId: 'pt-bengawan-karya',
    durationMonths: 6.5,
    warrantyLabel: 'Garansi Struktur 6 Thn + Retensi 90 Hari',
    paymentTermsLabel: '5 Termin Escrow OraNdobol',
    curatorSummary:
      'Semua 8 paket pekerjaan tercantum lengkap dengan merek SNI tertulis. Risiko biaya tambah nyaris nol.',
    recommended: true,
    blocked: false,
  },
  {
    contractorId: 'kartasura-bangun',
    durationMonths: 7.5,
    warrantyLabel: 'Garansi 2 Thn (Retensi opsional)',
    paymentTermsLabel: '4 Termin (DP 30%)',
    curatorSummary:
      'Harga struktur cukup wajar, namun waterproofing dak dan drainase belum masuk RAB. Wajib diklarifikasi sebelum teken SPK.',
    recommended: false,
    blocked: false,
  },
  {
    contractorId: 'borongan-cepat-baki',
    durationMonths: 5.5,
    warrantyLabel: 'Tanpa Garansi Tertulis (0 Thn)',
    paymentTermsLabel: 'Minta DP Tunai 45% di Awal',
    curatorSummary:
      'Terdeteksi pola "harga pancingan": 3 item penting sengaja dihilangkan dan besi struktur diturunkan ke Ø10 banci.',
    recommended: false,
    blocked: true,
  },
];

export const BID_LEVELING_ROWS: BidLevelingRow[] = [
  {
    id: 'pkg-1',
    workPackage: '1. Persiapan, Ukur & Pondasi Footplate',
    description: 'Pembersihan lahan, bouwplank, galian, dan pondasi cakar ayam 2 lantai.',
    benchmarkMin: 98_000_000,
    benchmarkMax: 118_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 108_000_000,
        specSummary: 'Footplate 100×100cm, Beton K-250 Ready Mix, Besi KS Ø13',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 102_000_000,
        specSummary: 'Footplate 90×90cm, Beton Site Mix 1:2:3',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 76_000_000,
        specSummary: 'Batu kali + cakar ayam mini 60×60cm (tidak layak 2 lantai)',
        flag: 'downgrade',
        curatorNote: 'Dimensi footplate di bawah standar aman 2 lantai; rawan penurunan tanah.',
        estimatedHiddenCost: 34_000_000,
      },
    },
  },
  {
    id: 'pkg-2',
    workPackage: '2. Struktur Kolom, Balok & Dak Lantai 2',
    description: 'Pembesian tulangan utama, bekisting, dan pengecoran plat dak.',
    benchmarkMin: 185_000_000,
    benchmarkMax: 215_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 198_000_000,
        specSummary: 'Besi Ulir KS Ø13 SNI, Sengkang Ø8 jarak 15cm, Cor K-250',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 189_000_000,
        specSummary: 'Besi Polos SNI Ø12, Cor Site Mix + Vibrator',
        flag: 'waspada',
        curatorNote: 'Disarankan naikkan ke besi ulir Ø13 untuk bentang ruang keluarga 4,5m.',
        estimatedHiddenCost: 11_000_000,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 129_000_000,
        specSummary: 'Besi "setara Ø12" tanpa merek (audit terdahulu: Ø10 banci)',
        flag: 'downgrade',
        curatorNote: 'Selisih 31% di bawah wajar; indikasi kuat pemakaian besi non-SNI.',
        estimatedHiddenCost: 58_000_000,
      },
    },
  },
  {
    id: 'pkg-3',
    workPackage: '3. Dinding Hebel, Plester & Acian',
    description: 'Pasangan dinding bata ringan 10cm, mortar perekat, plester & acian.',
    benchmarkMin: 110_000_000,
    benchmarkMax: 132_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 118_000_000,
        specSummary: 'Hebel Blesscon 10cm, Semen Gresik PCC + MU-200',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 112_000_000,
        specSummary: 'Hebel lokal 10cm, Semen Tiga Roda',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 94_000_000,
        specSummary: 'Hebel 7,5cm grade B + semen curah tanpa acian luar',
        flag: 'downgrade',
        curatorNote: 'Dinding 7,5cm tipis dan tidak mencakup acian dinding samping.',
        estimatedHiddenCost: 22_000_000,
      },
    },
  },
  {
    id: 'pkg-4',
    workPackage: '4. Rangka Atap, Genteng & Waterproofing Dak',
    description: 'Baja ringan SNI 0.75mm, genteng keramik/beton, talang & waterproofing 3 lapis.',
    benchmarkMin: 86_000_000,
    benchmarkMax: 105_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 94_000_000,
        specSummary: 'Bluescope Zacs 0.75mm, Genteng Kanmuri, Sika Waterproofing + tes rendam',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 76_000_000,
        specSummary: 'Baja ringan 0.75mm + Genteng Beton (waterproofing tidak masuk)',
        flag: 'celah_hilang',
        curatorNote: 'Item waterproofing dak & talang beton belum tercantum di RAB.',
        estimatedHiddenCost: 19_000_000,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 64_000_000,
        specSummary: 'Baja ringan 0.65mm, spandek tipis, tanpa waterproofing',
        flag: 'downgrade',
        curatorNote: 'Baja ringan di bawah tebal 0.75mm dan berisiko bocor saat musim hujan.',
        estimatedHiddenCost: 28_000_000,
      },
    },
  },
  {
    id: 'pkg-5',
    workPackage: '5. Instalasi MEP (Listrik, Air Bersih & Septictank)',
    description: 'Kabel NYM SNI, panel MCB per zona, pipa PPR/PVC AW, bio-septictank.',
    benchmarkMin: 78_000_000,
    benchmarkMax: 95_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 86_000_000,
        specSummary: 'Kabel Supreme NYM, Schneider MCB, Rucika AW + Bio-Septictank 2m³',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 81_000_000,
        specSummary: 'Kabel Eterna, Broco, Rucika D/AW, Septictank konvensional',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: null,
        specSummary: 'Tidak tercantum ("ditagih terpisah saat lapangan")',
        flag: 'celah_hilang',
        curatorNote: 'Celah klasik biaya siluman! Paket MEP & septictank sengaja dikosongkan.',
        estimatedHiddenCost: 52_000_000,
      },
    },
  },
  {
    id: 'pkg-6',
    workPackage: '6. Lantai Granit, Kusen Aluminium & Sanitair',
    description: 'Pemasangan granit tile 60×60, kusen pintu/jendela, dan perlengkapan kamar mandi.',
    benchmarkMin: 130_000_000,
    benchmarkMax: 158_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 142_000_000,
        specSummary: 'Roman Granit 60×60, Kusen YKK 4", Sanitair TOTO Eco-Washer',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 134_000_000,
        specSummary: 'Granit lokal 60×60, Alexindo 4", American Standard',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 125_000_000,
        specSummary: 'Keramik 40×40 standar, aluminium 3", sanitair tanpa merek',
        flag: 'waspada',
        curatorNote: 'Jauh di bawah target spesifikasi granit & TOTO yang diminta pemilik.',
        estimatedHiddenCost: 18_000_000,
      },
    },
  },
  {
    id: 'pkg-7',
    workPackage: '7. Pengecatan Interior/Eksterior & Plafon Gypsum',
    description: 'Plafon hollow galvalum + gypsum 9mm, cat dasar alkali & cat tahan cuaca.',
    benchmarkMin: 68_000_000,
    benchmarkMax: 84_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 74_000_000,
        specSummary: 'Jayaboard 9mm, Dulux Weathershield (luar) + Catylac (dalam)',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: 72_000_000,
        specSummary: 'Gypsum Aplus, Nippon Weatherbond + Vinilex',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: 88_000_000,
        specSummary: 'Cat kiloan non-weatherproof (margin ditaruh di pos finishing)',
        flag: 'waspada',
        curatorNote: 'Tanpa cat sealer alkali; dinding mudah mengapur dalam < 1 tahun.',
        estimatedHiddenCost: 0,
      },
    },
  },
  {
    id: 'pkg-8',
    workPackage: '8. Drainase Keliling, Carport & Pembersihan Puing',
    description: 'Saluran air hujan, rabat carport, pembersihan akhir, & dokumen as-built.',
    benchmarkMin: 24_000_000,
    benchmarkMax: 36_000_000,
    quotes: {
      'pt-bengawan-karya': {
        contractorId: 'pt-bengawan-karya',
        amount: 28_000_000,
        specSummary: 'Termasuk drainase, buang puing 4 rit, & gambar as-built lengkap',
        flag: 'sesuai',
        estimatedHiddenCost: 0,
      },
      'kartasura-bangun': {
        contractorId: 'kartasura-bangun',
        amount: null,
        specSummary: 'Tidak masuk RAB ("ditanggung pemilik proyek")',
        flag: 'celah_hilang',
        curatorNote: 'Perlu cadangan Rp 30 Jt di luar RAB jika item ini tidak dimasukkan.',
        estimatedHiddenCost: 30_000_000,
      },
      'borongan-cepat-baki': {
        contractorId: 'borongan-cepat-baki',
        amount: null,
        specSummary: 'Tidak masuk RAB + sisa puing tidak dibersihkan',
        flag: 'celah_hilang',
        curatorNote: 'Memicu tagihan mendadak jelang serah terima kunci.',
        estimatedHiddenCost: 27_000_000,
      },
    },
  },
];

export interface ComputedBidSummary {
  contractorId: string;
  quotedTotal: number;
  hiddenCostRisk: number;
  estimatedRealTotal: number;
  missingItemsCount: number;
  downgradeFlagsCount: number;
}

export function computeBidSummaries(): Record<string, ComputedBidSummary> {
  const result: Record<string, ComputedBidSummary> = {};

  for (const meta of BID_PROPOSALS_META) {
    let quotedTotal = 0;
    let hiddenCostRisk = 0;
    let missingItemsCount = 0;
    let downgradeFlagsCount = 0;

    for (const row of BID_LEVELING_ROWS) {
      const q = row.quotes[meta.contractorId];
      if (!q) continue;
      if (q.amount !== null) quotedTotal += q.amount;
      hiddenCostRisk += q.estimatedHiddenCost;
      if (q.flag === 'celah_hilang') missingItemsCount += 1;
      if (q.flag === 'downgrade') downgradeFlagsCount += 1;
    }

    result[meta.contractorId] = {
      contractorId: meta.contractorId,
      quotedTotal,
      hiddenCostRisk,
      estimatedRealTotal: quotedTotal + hiddenCostRisk,
      missingItemsCount,
      downgradeFlagsCount,
    };
  }

  return result;
}
