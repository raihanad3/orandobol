export type AppView = 'discover' | 'directory' | 'studio' | 'bids' | 'workspace';

export type ProjectCategory =
  | 'Rumah Tinggal'
  | 'Kafe & Resto'
  | 'Ruko & Kantor'
  | 'Kos & Villa'
  | 'Renovasi';

export type CityArea =
  | 'Kota Surakarta (Solo)'
  | 'Kab. Sukoharjo'
  | 'Kab. Karanganyar'
  | 'Kab. Boyolali'
  | 'Kab. Klaten'
  | 'Kab. Sragen'
  | 'Kab. Wonogiri';

export type QualityTier = 'unggul' | 'cukup' | 'buruk';

export interface MaterialCheck {
  component: string;
  spec: string;
  verified: boolean;
  note?: string;
}

export interface VerifiedProject {
  id: string;
  name: string;
  category: ProjectCategory;
  location: string;
  areaM2: number;
  floors: number;
  yearCompleted: number;
  image: string;
  rabInitial: number;
  rabActual: number;
  rabDeltaNote: string;
  targetMonths: number;
  actualMonths: number;
  materials: MaterialCheck[];
  auditSummary: string;
}

export interface ClientReview {
  id: string;
  clientName: string;
  clientRole: string;
  projectName: string;
  verifiedDate: string;
  overallRating: number;
  ratings: {
    transparansiRab: number;
    ketepatanWaktu: number;
    kesesuaianMaterial: number;
    kerapianFinishing: number;
  };
  comment: string;
}

export interface LegalVerification {
  label: string;
  detail: string;
  verifiedAt: string;
  passed: boolean;
}

export interface ScoreBreakdown {
  transparansiRab: number;
  ketepatanWaktu: number;
  kualitasMaterial: number;
  kerapianFinishing: number;
  komunikasiLapangan: number;
}

export interface Contractor {
  id: string;
  name: string;
  legalEntity: 'PT' | 'CV' | 'UD' | 'Studio Design & Build' | 'Borongan Perorangan';
  qualityTier: QualityTier;
  auditNote: string;
  tagline: string;
  cityArea: CityArea;
  headquarters: string;
  verificationId: string;
  verifiedSince: string;
  lastAuditDate: string;
  coverImage: string;
  specialties: ProjectCategory[];
  antiNdobolScore: number;
  scoreBreakdown: ScoreBreakdown;
  rabAccuracyPct: number;
  onTimePct: number;
  verifiedProjectsCount: number;
  rating: number;
  reviewCount: number;
  priceMinPerM2: number;
  priceMaxPerM2: number;
  warrantyYears: number;
  availableThisMonth: boolean;
  yearsActive: number;
  teamSize: number;
  disputeCount: number;
  responseTimeText: string;
  summary: string;
  projects: VerifiedProject[];
  reviews: ClientReview[];
  legalChecks: LegalVerification[];
}

export interface PermitRecord {
  permitNo: string;
  projectName: string;
  district: string;
  category: ProjectCategory;
  year: number;
  valuationIdr: number;
  rabDeltaLabel: string;
  status: 'Selesai Teraudit' | 'Dalam Retensi' | 'Catatan Sengketa';
}

export interface SpkCheckPoint {
  id: string;
  title: string;
  detail: string;
  passed: boolean;
}

export interface ContractorForensics {
  contractorId: string;
  percentileRank: number;
  topPercentLabel: string;
  yearlyActivity: Array<{ year: string; projects: number }>;
  valuationBuckets: Array<{ label: string; count: number }>;
  spkPassedCount: number;
  spkChecks: SpkCheckPoint[];
  permits: PermitRecord[];
}

export interface BeforeAfterCase {
  id: string;
  contractorId: string;
  contractorName: string;
  projectTitle: string;
  category: ProjectCategory;
  location: string;
  areaM2: number;
  yearCompleted: number;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  rabInitial: number;
  rabActual: number;
  targetMonths: number;
  actualMonths: number;
  auditId: string;
  inspectorName: string;
  materialAudits: MaterialCheck[];
  clientQuote: string;
  clientName: string;
}

export interface VerificationStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  evidenceTags: string[];
}

export type RabTier = 'ekonomis' | 'menengah' | 'premium';

export type ArchitectureStyleId =
  | 'tropis-jawa'
  | 'minimalis-fungsional'
  | 'komersial-hangat';

export interface StudioMaterialSpecs {
  struktur: RabTier;
  dinding: RabTier;
  lantai: RabTier;
  kusenSanitair: RabTier;
}

export interface StudioScopeConfig {
  category: ProjectCategory;
  city: CityArea;
  areaM2: number;
  floors: 1 | 2 | 3;
  stylePreset: ArchitectureStyleId;
  specs: StudioMaterialSpecs;
}

export interface RabCalculatorInput {
  category: ProjectCategory;
  areaM2: number;
  floors: 1 | 2 | 3;
  tier: RabTier;
  city: CityArea;
}

export interface RabBreakdownItem {
  label: string;
  percentage: number;
  amount: number;
  color: string;
}

export interface EscrowMilestone {
  stage: string;
  title: string;
  percentage: number;
  amount: number;
  releaseCondition: string;
}

export interface RabEstimateResult {
  minTotal: number;
  maxTotal: number;
  avgTotal: number;
  minPerM2: number;
  maxPerM2: number;
  avgPerM2: number;
  redFlagThreshold: number;
  estimatedMonthsMin: number;
  estimatedMonthsMax: number;
  breakdown: RabBreakdownItem[];
  milestones: EscrowMilestone[];
  retentionAmount: number;
}

export type BidItemFlag = 'sesuai' | 'waspada' | 'celah_hilang' | 'downgrade';

export interface BidLineQuote {
  contractorId: string;
  amount: number | null;
  specSummary: string;
  flag: BidItemFlag;
  curatorNote?: string;
  estimatedHiddenCost: number;
}

export interface BidLevelingRow {
  id: string;
  workPackage: string;
  description: string;
  benchmarkMin: number;
  benchmarkMax: number;
  quotes: Record<string, BidLineQuote>;
}

export interface BidProposalMeta {
  contractorId: string;
  durationMonths: number;
  warrantyLabel: string;
  paymentTermsLabel: string;
  curatorSummary: string;
  recommended: boolean;
  blocked: boolean;
}

export interface WorkspaceMilestone {
  id: string;
  stage: string;
  title: string;
  percentage: number;
  amount: number;
  status: 'released' | 'awaiting_approval' | 'disputed' | 'locked';
  targetDate: string;
  releasedDate?: string;
  inspectorName: string;
  evidencePhoto: string;
  evidenceCaption: string;
  materialChecks: Array<{ label: string; spec: string; passed: boolean }>;
}

export interface ChangeOrderRequest {
  id: string;
  code: string;
  title: string;
  requestedBy: string;
  reason: string;
  requestedAmount: number;
  fairMarketRange: string;
  curatorNote: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface PunchListItem {
  id: string;
  area: string;
  item: string;
  standard: string;
  checked: boolean;
}
