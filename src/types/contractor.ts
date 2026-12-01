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
