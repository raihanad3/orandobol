import type {
  ChangeOrderRequest,
  PunchListItem,
  WorkspaceMilestone,
} from '../types/contractor';
import { STOCK_PHOTOS } from './stockPhotos';

export const WORKSPACE_PROJECT_META = {
  projectCode: 'OND-PRJ-2026-0881',
  projectName: 'Rumah Tropis 2 Lantai Banyuanyar (190 m²)',
  location: 'Banyuanyar, Banjarsari, Kota Surakarta',
  defaultContractorId: 'pt-bengawan-karya',
  lockedContractValue: 1_010_000_000,
  startDate: '12 Mei 2026',
  targetHandover: '15 Des 2026',
  curator: {
    name: 'Ir. Bagus Pradipta, S.T.',
    role: 'Kurator Sipil Solo Raya',
    phone: 'Tersedia via Chat & Kunjungan Lapangan Mingguan',
    lastVisit: '14 Des 2026 · Inspeksi Tahap 3 Selesai',
  },
};

export const INITIAL_WORKSPACE_MILESTONES: WorkspaceMilestone[] = [
  {
    id: 'ms-1',
    stage: 'Termin 1',
    title: 'Persiapan Lahan, Bouwplank & Pondasi Footplate',
    percentage: 20,
    amount: 202_000_000,
    status: 'released',
    targetDate: '10 Jun 2026',
    releasedDate: '08 Jun 2026',
    inspectorName: 'Ir. Bagus Pradipta, S.T.',
    evidencePhoto: STOCK_PHOTOS.localConstruction,
    evidenceCaption: 'Kedalaman galian 1,6m sesuai gambar kerja & besi cakar ayam KS Ø13 terpasang.',
    materialChecks: [
      { label: 'Besi Footplate', spec: 'Krakatau Steel SNI Ø13 Ulir', passed: true },
      { label: 'Beton Pondasi', spec: 'Ready Mix K-250 (Slump 10cm)', passed: true },
    ],
  },
  {
    id: 'ms-2',
    stage: 'Termin 2',
    title: 'Struktur Kolom, Balok & Cor Plat Dak Lantai 2',
    percentage: 25,
    amount: 252_500_000,
    status: 'released',
    targetDate: '18 Agu 2026',
    releasedDate: '16 Agu 2026',
    inspectorName: 'Ir. Bagus Pradipta, S.T.',
    evidencePhoto: STOCK_PHOTOS.constructionConcreteFrame,
    evidenceCaption: 'Lolos uji kuat tekan beton silinder 28 hari dan ketebalan plat dak 12cm merata.',
    materialChecks: [
      { label: 'Tulangan Kolom', spec: 'Krakatau Steel Ø13 Ulir (8 batang)', passed: true },
      { label: 'Sengkang Struktur', spec: 'Ø8 SNI jarak tumpuan 10cm', passed: true },
      { label: 'Semen Struktur', spec: 'Semen Gresik PCC 40kg', passed: true },
    ],
  },
  {
    id: 'ms-3',
    stage: 'Termin 3',
    title: 'Dinding Hebel, Rangka Atap & Instalasi MEP Kasar',
    percentage: 25,
    amount: 252_500_000,
    status: 'awaiting_approval',
    targetDate: '20 Okt 2026',
    inspectorName: 'Ir. Bagus Pradipta, S.T.',
    evidencePhoto: STOCK_PHOTOS.constructionRenovationTools,
    evidenceCaption:
      'Pemasangan dinding hebel 10cm, rangka baja ringan 0.75mm, jalur kabel NYM Supreme, dan uji tekan pipa air bersih 4 bar selama 12 jam (0 penurunan tekanan).',
    materialChecks: [
      { label: 'Bata Ringan', spec: 'Blesscon 10cm + Mortar MU-380', passed: true },
      { label: 'Rangka Atap', spec: 'Bluescope Zacs 0.75mm (Cek mikrometer)', passed: true },
      { label: 'Kabel Listrik', spec: 'Supreme NYM 3×2.5mm dalam conduit', passed: true },
      { label: 'Uji Tekan Pipa', spec: 'Rucika Green PPR PN-16 · 4 Bar (Lulus)', passed: true },
    ],
  },
  {
    id: 'ms-4',
    stage: 'Termin 4',
    title: 'Plester Acian, Lantai Granit, Kusen & Serah Terima Kunci',
    percentage: 25,
    amount: 252_500_000,
    status: 'locked',
    targetDate: '15 Des 2026',
    inspectorName: 'Ir. Bagus Pradipta, S.T.',
    evidencePhoto: STOCK_PHOTOS.modernPatioTerrace,
    evidenceCaption: 'Menunggu penyelesaian finishing akhir dan penandatanganan BAST-1.',
    materialChecks: [
      { label: 'Granit Lantai', spec: 'Roman Granit 60×60 (Target)', passed: true },
      { label: 'Cat Eksterior', spec: 'Dulux Weathershield Pro (Target)', passed: true },
    ],
  },
  {
    id: 'ms-5',
    stage: 'Retensi 90 Hari',
    title: 'Dana Jaminan Pemeliharaan & Uji Hujan (5%)',
    percentage: 5,
    amount: 50_500_000,
    status: 'locked',
    targetDate: '15 Mar 2027',
    inspectorName: 'Ir. Bagus Pradipta, S.T.',
    evidencePhoto: STOCK_PHOTOS.localTropicalHome,
    evidenceCaption: 'Dana 5% ditahan otomatis selama 90 hari setelah serah terima kunci.',
    materialChecks: [
      { label: 'Uji Genangan Dak & KM', spec: '48 Jam tanpa rembes plafon', passed: true },
      { label: 'Garansi Struktur', spec: 'Sertifikat Garansi 6 Tahun aktif', passed: true },
    ],
  },
];

export const INITIAL_CHANGE_ORDERS: ChangeOrderRequest[] = [
  {
    id: 'co-01',
    code: 'ADD-01',
    title: 'Tambah Kanopi Baja Hollow & Atap Alderon Area Jemur Belakang (12 m²)',
    requestedBy: 'Permintaan Pemilik Proyek (Bapak Hendra)',
    reason:
      'Pemilik meminta penambahan area jemur tertutup di halaman belakang di luar gambar kerja awal.',
    requestedAmount: 7_000_000,
    fairMarketRange: 'Rp 6,5 Jt – Rp 7,8 Jt (Harga Wajar Solo Raya)',
    curatorNote:
      'Kurator telah memverifikasi volume besi hollow galvanis 4×6 (1,6mm) dan Alderon RS. Harga Rp 583 rb/m² masih dalam batas wajar tanpa mark-up berlebihan.',
    status: 'pending',
  },
];

export const INITIAL_PUNCH_LIST: PunchListItem[] = [
  {
    id: 'pl-1',
    area: 'Kamar Mandi Lt. 2',
    item: 'Tes genangan waterproofing lantai 48 jam',
    standard: 'Nol rembes pada plafon ruang makan Lt. 1',
    checked: true,
  },
  {
    id: 'pl-2',
    area: 'Panel Listrik Utama',
    item: 'Pengujian ELCB anti-setrum & pelabelan grup MCB',
    standard: 'Trip < 30ms saat uji tombol test',
    checked: true,
  },
  {
    id: 'pl-3',
    area: 'Fasad & Dinding Samping',
    item: 'Cek keretakan rambut acian & kerapian sealant kusen',
    standard: 'Permukaan rata tanpa celah air hujan',
    checked: false,
  },
  {
    id: 'pl-4',
    area: 'Atap & Talang Air',
    item: 'Uji aliran air hujan & kebersihan gutter talang',
    standard: 'Tidak ada genangan balik di dak beton',
    checked: false,
  },
  {
    id: 'pl-5',
    area: 'Dokumen Serah Terima',
    item: 'Penyerahan gambar As-Built jalur pipa/kabel & sertifikat garansi 6 thn',
    standard: 'Tersimpan digital di arsip proyek OraNdobol',
    checked: false,
  },
];
