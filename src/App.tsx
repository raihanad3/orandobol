import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Tooltip } from 'radix-ui';
import { Toaster, toast } from 'sonner';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import {
  ContractorDirectory,
  type SortOption,
} from './components/ContractorDirectory';
import { DiscoverContractorsShowcase } from './components/DiscoverContractorsShowcase';
import { Footer } from './components/Footer';
import {
  FourPillarsStrip,
  HeroSection,
  type BudgetFilterRange,
} from './components/HeroSection';
import { HowItWorksShowcase } from './components/HowItWorksShowcase';
import { Navbar } from './components/Navbar';
import { ProblemSolution } from './components/ProblemSolution';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { ProjectGuidesSection } from './components/ProjectGuidesSection';
import { SoloRayaAreaMap } from './components/SoloRayaAreaMap';
import { VerificationProcess } from './components/VerificationProcess';

const ContractorDossierView = lazy(() =>
  import('./components/ContractorDossierView').then((m) => ({
    default: m.ContractorDossierView,
  })),
);
const RenovationStudio = lazy(() =>
  import('./components/RenovationStudio').then((m) => ({
    default: m.RenovationStudio,
  })),
);
const BidLevelingView = lazy(() =>
  import('./components/BidLevelingView').then((m) => ({
    default: m.BidLevelingView,
  })),
);
const ProjectWorkspaceView = lazy(() =>
  import('./components/ProjectWorkspaceView').then((m) => ({
    default: m.ProjectWorkspaceView,
  })),
);
import { CONTRACTORS } from './data/contractors';
import { WORKSPACE_PROJECT_META } from './data/workspaceDemo';
import type {
  AppView,
  CityArea,
  ProjectCategory,
  QualityTier,
  StudioScopeConfig,
} from './types/contractor';

const VALID_VIEWS: AppView[] = [
  'discover',
  'directory',
  'studio',
  'bids',
  'workspace',
];

function parseHashState(): { view: AppView; contractorId: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw.startsWith('contractor/')) {
    const id = raw.slice('contractor/'.length);
    if (CONTRACTORS.some((c) => c.id === id)) {
      return { view: 'directory', contractorId: id };
    }
  }
  if (VALID_VIEWS.includes(raw as AppView)) {
    return { view: raw as AppView, contractorId: null };
  }
  return { view: 'discover', contractorId: null };
}

export function App() {
  const initialRoute = useMemo(() => parseHashState(), []);
  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [activeContractorId, setActiveContractorId] = useState<string | null>(
    initialRoute.contractorId,
  );
  const [bidSubTab, setBidSubTab] = useState<'audit-rab' | 'profil'>('audit-rab');

  // Directory Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<QualityTier | 'Semua'>('Semua');
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | 'Semua'
  >('Semua');
  const [selectedCity, setSelectedCity] = useState<CityArea | 'Semua'>('Semua');
  const [selectedBudget, setSelectedBudget] =
    useState<BudgetFilterRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('score');
  const [onlyLongWarranty, setOnlyLongWarranty] = useState(false);
  const [onlyAvailableNow, setOnlyAvailableNow] = useState(false);

  // Studio RAB State
  const [studioConfig, setStudioConfig] = useState<StudioScopeConfig>({
    category: 'Rumah Tinggal',
    city: 'Kota Surakarta (Solo)',
    areaM2: 160,
    floors: 2,
    stylePreset: 'tropis-jawa',
    specs: {
      struktur: 'menengah',
      dinding: 'menengah',
      lantai: 'menengah',
      kusenSanitair: 'menengah',
    },
  });

  // Comparison & Brief Modal State
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [briefPreselectedId, setBriefPreselectedId] = useState<string | null>(
    null,
  );
  const [briefStudioSummary, setBriefStudioSummary] = useState<string | null>(
    null,
  );

  // Active Workspace Contractor
  const [workspaceContractorId, setWorkspaceContractorId] = useState<string>(
    WORKSPACE_PROJECT_META.defaultContractorId,
  );

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setActiveView(next.view);
      setActiveContractorId(next.contractorId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToView = (view: AppView, opts?: { keepScroll?: boolean }) => {
    setActiveView(view);
    setActiveContractorId(null);
    if (window.location.hash !== `#${view}`) {
      window.history.pushState(null, '', `#${view}`);
    }
    if (!opts?.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openContractorDossier = (contractorId: string) => {
    if (!CONTRACTORS.some((c) => c.id === contractorId)) return;
    setActiveView('directory');
    setActiveContractorId(contractorId);
    window.history.pushState(null, '', `#contractor/${contractorId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeContractorDossier = () => {
    setActiveContractorId(null);
    setActiveView('directory');
    window.history.pushState(null, '', '#directory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const tierCounts = useMemo(
    () => ({
      all: CONTRACTORS.length,
      unggul: CONTRACTORS.filter((c) => c.qualityTier === 'unggul').length,
      cukup: CONTRACTORS.filter((c) => c.qualityTier === 'cukup').length,
      buruk: CONTRACTORS.filter((c) => c.qualityTier === 'buruk').length,
    }),
    [],
  );

  const handleQuickSearch = (filters: {
    category: ProjectCategory | 'Semua';
    city: CityArea | 'Semua';
    budget: BudgetFilterRange;
    query?: string;
  }) => {
    setSelectedCategory(filters.category);
    setSelectedCity(filters.city);
    setSelectedBudget(filters.budget);
    setSearchQuery(filters.query ?? '');
    navigateToView('directory');
  };

  const handleFilterByMapCity = (city: CityArea) => {
    setSelectedCity(city);
    setSelectedTier('Semua');
    toast.info(`Direktori disaring untuk ${city}`);
    navigateToView('directory');
  };

  const handleOpenFullDirectory = (category?: ProjectCategory) => {
    setSelectedCategory(category ?? 'Semua');
    navigateToView('directory');
  };

  const handleOpenStudioWithPreset = (preset?: {
    category?: ProjectCategory;
    city?: CityArea;
  }) => {
    if (preset?.category || preset?.city) {
      setStudioConfig((prev) => ({
        ...prev,
        category: preset.category ?? prev.category,
        city: preset.city ?? prev.city,
      }));
    }
    navigateToView('studio');
  };

  const handleApplyStudioBudget = (params: {
    category: ProjectCategory;
    city: CityArea;
    avgTotal: number;
  }) => {
    setSelectedCategory(params.category);
    setSelectedCity(params.city);
    if (params.avgTotal < 600_000_000) {
      setSelectedBudget('under600');
    } else if (params.avgTotal <= 1_200_000_000) {
      setSelectedBudget('600to1200');
    } else {
      setSelectedBudget('over1200');
    }
    navigateToView('directory');
    toast.success(`Menampilkan kontraktor cocok di ${params.city}`);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTier('Semua');
    setSelectedCategory('Semua');
    setSelectedCity('Semua');
    setSelectedBudget('all');
    setOnlyLongWarranty(false);
    setOnlyAvailableNow(false);
  };

  const handleToggleCompare = (id: string) => {
    setCompareNotice(null);
    const target = CONTRACTORS.find((c) => c.id === id);
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        if (target) toast.info(`${target.name} dihapus dari perbandingan.`);
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        const msg =
          'Maksimal 4 kontraktor dapat dibandingkan sekaligus. Hapus salah satu untuk mengganti.';
        setCompareNotice(msg);
        toast.warning(msg);
        return prev;
      }
      if (target) toast.success(`${target.name} ditambahkan ke perbandingan.`);
      return [...prev, id];
    });
  };

  const handleComparePresetTiers = () => {
    setCompareNotice(null);
    setCompareIds([
      'pt-bengawan-karya',
      'kartasura-bangun',
      'borongan-cepat-baki',
    ]);
    setIsCompareOpen(true);
  };

  const handleLoadPresetInBidTab = () => {
    setCompareIds([
      'pt-bengawan-karya',
      'kartasura-bangun',
      'borongan-cepat-baki',
    ]);
    toast.success('3 kontraktor pembanding (Unggul, B Aja, Risiko) dimuat.');
  };

  const handleFindSafeAlternatives = (cityArea: CityArea) => {
    setActiveContractorId(null);
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedBudget('all');
    setOnlyLongWarranty(false);
    setOnlyAvailableNow(false);
    setSelectedCity(cityArea);
    setSelectedTier('unggul');
    setSortBy('score');
    navigateToView('directory');
    toast.success(`Menampilkan kontraktor Unggul aman di ${cityArea}`);
  };

  const handleOpenBrief = (
    contractorId: string | null = null,
    scopeSummary: string | null = null,
  ) => {
    setBriefPreselectedId(contractorId);
    setBriefStudioSummary(scopeSummary);
    setIsBriefOpen(true);
  };

  const handleAwardToWorkspace = (contractorId: string) => {
    const picked = CONTRACTORS.find((c) => c.id === contractorId);
    setWorkspaceContractorId(contractorId);
    navigateToView('workspace');
    if (picked) {
      toast.success(`Masuk ke Workspace Escrow bersama ${picked.name}`, {
        description: 'Simulasikan verifikasi termin 3 & persetujuan addendum.',
      });
    }
  };

  const filteredContractors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CONTRACTORS.filter((c) => {
      if (selectedTier !== 'Semua' && c.qualityTier !== selectedTier) {
        return false;
      }
      if (
        selectedCategory !== 'Semua' &&
        !c.specialties.includes(selectedCategory)
      ) {
        return false;
      }
      if (selectedCity !== 'Semua' && c.cityArea !== selectedCity) {
        return false;
      }
      if (onlyLongWarranty && c.warrantyYears < 5) {
        return false;
      }
      if (onlyAvailableNow && !c.availableThisMonth) {
        return false;
      }
      if (selectedBudget === 'under600' && c.priceMinPerM2 > 4_850_000) {
        return false;
      }
      if (selectedBudget === '600to1200' && c.priceMinPerM2 > 5_600_000) {
        return false;
      }
      if (selectedBudget === 'over1200' && c.priceMaxPerM2 < 6_000_000) {
        return false;
      }
      if (q) {
        const haystack = [
          c.name,
          c.headquarters,
          c.cityArea,
          c.tagline,
          c.auditNote,
          c.verificationId,
          ...c.specialties,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'score') return b.antiNdobolScore - a.antiNdobolScore;
      if (sortBy === 'score_asc') return a.antiNdobolScore - b.antiNdobolScore;
      if (sortBy === 'rab') return b.rabAccuracyPct - a.rabAccuracyPct;
      if (sortBy === 'ontime') return b.onTimePct - a.onTimePct;
      return a.priceMinPerM2 - b.priceMinPerM2;
    });
  }, [
    searchQuery,
    selectedTier,
    selectedCategory,
    selectedCity,
    selectedBudget,
    onlyLongWarranty,
    onlyAvailableNow,
    sortBy,
  ]);

  const activeContractor = useMemo(
    () =>
      activeContractorId
        ? (CONTRACTORS.find((c) => c.id === activeContractorId) ?? null)
        : null,
    [activeContractorId],
  );

  const compareContractors = useMemo(
    () => CONTRACTORS.filter((c) => compareIds.includes(c.id)),
    [compareIds],
  );

  return (
    <MotionConfig reducedMotion="never">
      <Tooltip.Provider delayDuration={180}>
        <div className="min-h-screen bg-[#F7F6F5] text-[#161B1A]">
          <Navbar
            activeView={activeView}
            onNavigate={(view) => {
              if (view === 'bids') setBidSubTab('audit-rab');
              navigateToView(view);
            }}
            compareCount={compareIds.length}
            onOpenCompare={() => setIsCompareOpen(true)}
            onOpenBrief={() => handleOpenBrief(null, null)}
          />

          <main>
            <Suspense
              fallback={
                <div className="mx-auto max-w-7xl px-4 py-20 text-center text-sm font-semibold text-[#586360]">
                  Memuat workspace OraNdobol...
                </div>
              }
            >
              {activeContractor && (
                <ContractorDossierView
                  contractor={activeContractor}
                  isCompared={compareIds.includes(activeContractor.id)}
                  onBack={closeContractorDossier}
                  onToggleCompare={handleToggleCompare}
                  onRequestQuote={(contractor) =>
                    handleOpenBrief(contractor.id, null)
                  }
                  onFindSafeAlternatives={handleFindSafeAlternatives}
                />
              )}

              {activeView === 'discover' && !activeContractor && (
                <>
                  <HeroSection
                    onQuickSearch={handleQuickSearch}
                    onOpenStudio={handleOpenStudioWithPreset}
                  />

                  <HowItWorksShowcase
                    onOpenContractorById={openContractorDossier}
                    onNavigateView={(view) => {
                      if (view === 'bids') setBidSubTab('audit-rab');
                      navigateToView(view);
                    }}
                    onOpenBrief={() => handleOpenBrief(null, null)}
                  />

                  <FourPillarsStrip
                    onNavigateView={(view) => {
                      if (view === 'bids') setBidSubTab('audit-rab');
                      navigateToView(view);
                    }}
                  />

                  <BeforeAfterShowcase
                    onOpenContractorById={openContractorDossier}
                  />

                  <DiscoverContractorsShowcase
                    onSelectContractor={(contractor) =>
                      openContractorDossier(contractor.id)
                    }
                    onOpenFullDirectory={handleOpenFullDirectory}
                  />

                  <SoloRayaAreaMap
                    selectedCity={selectedCity}
                    onFilterByCity={handleFilterByMapCity}
                    onOpenContractorById={openContractorDossier}
                  />

                  <ProjectGuidesSection
                    onNavigateView={(view) => {
                      if (view === 'bids') setBidSubTab('audit-rab');
                      navigateToView(view);
                    }}
                  />

                  <ProblemSolution
                    onOpenBrief={() => handleOpenBrief(null, null)}
                    onNavigateView={(view) => {
                      if (view === 'bids') setBidSubTab('audit-rab');
                      navigateToView(view);
                    }}
                  />

                  <VerificationProcess
                    onOpenBrief={() => handleOpenBrief(null, null)}
                    onOpenStudio={handleOpenStudioWithPreset}
                    onNavigateView={(view) => {
                      if (view === 'bids') setBidSubTab('audit-rab');
                      navigateToView(view);
                    }}
                  />
                </>
              )}

              {activeView === 'directory' && !activeContractor && (
                <ContractorDirectory
                  contractors={filteredContractors}
                  tierCounts={tierCounts}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  selectedTier={selectedTier}
                  onTierChange={setSelectedTier}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedCity={selectedCity}
                  onCityChange={setSelectedCity}
                  selectedBudget={selectedBudget}
                  onBudgetChange={setSelectedBudget}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  onlyLongWarranty={onlyLongWarranty}
                  onToggleLongWarranty={() =>
                    setOnlyLongWarranty((prev) => !prev)
                  }
                  onlyAvailableNow={onlyAvailableNow}
                  onToggleAvailableNow={() =>
                    setOnlyAvailableNow((prev) => !prev)
                  }
                  onResetFilters={handleResetFilters}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onComparePresetTiers={handleComparePresetTiers}
                  onOpenBidLeveling={() => {
                    setBidSubTab('audit-rab');
                    navigateToView('bids');
                  }}
                  onSelectContractor={(contractor) =>
                    openContractorDossier(contractor.id)
                  }
                  compareNotice={compareNotice}
                />
              )}

              {activeView === 'studio' && (
                <RenovationStudio
                  config={studioConfig}
                  onChangeConfig={setStudioConfig}
                  onApplyBudgetFilter={handleApplyStudioBudget}
                  onSubmitScopeToBrief={(summaryText) => {
                    handleOpenBrief(null, summaryText);
                  }}
                  onGoToBidLeveling={() => {
                    setBidSubTab('audit-rab');
                    navigateToView('bids');
                  }}
                />
              )}

              {activeView === 'bids' && (
                <BidLevelingView
                  key={bidSubTab}
                  initialSubTab={bidSubTab}
                  compareContractors={compareContractors}
                  onRemoveCompare={(id) =>
                    setCompareIds((prev) => prev.filter((item) => item !== id))
                  }
                  onLoadPresetCompare={handleLoadPresetInBidTab}
                  onSelectContractorDossier={openContractorDossier}
                  onRequestQuote={(contractor) =>
                    handleOpenBrief(contractor.id, null)
                  }
                  onAwardToWorkspace={handleAwardToWorkspace}
                />
              )}

              {activeView === 'workspace' && (
                <ProjectWorkspaceView
                  contractorId={workspaceContractorId}
                  onOpenContractorDossier={openContractorDossier}
                />
              )}
            </Suspense>
          </main>

          {!activeContractor && (
            <Footer
              onNavigate={(view) => navigateToView(view)}
              onOpenBrief={() => handleOpenBrief(null, null)}
              onSelectCityArea={handleFilterByMapCity}
            />
          )}

          {!activeContractor && (
            <CompareBar
              contractors={compareContractors}
              onRemove={(id) =>
                setCompareIds((prev) => prev.filter((item) => item !== id))
              }
              onClear={() => {
                setCompareIds([]);
                setCompareNotice(null);
              }}
              onOpenCompare={() => setIsCompareOpen(true)}
            />
          )}

          <CompareModal
            isOpen={isCompareOpen}
            contractors={compareContractors}
            onClose={() => setIsCompareOpen(false)}
            onRemove={(id) =>
              setCompareIds((prev) => prev.filter((item) => item !== id))
            }
            onRequestQuote={(contractor) => {
              setIsCompareOpen(false);
              handleOpenBrief(contractor.id, null);
            }}
          />

          <ProjectBriefModal
            isOpen={isBriefOpen}
            preselectedContractorId={briefPreselectedId}
            defaultCategory={
              activeView === 'studio'
                ? studioConfig.category
                : selectedCategory === 'Semua'
                  ? 'Rumah Tinggal'
                  : selectedCategory
            }
            defaultCity={
              activeView === 'studio'
                ? studioConfig.city
                : selectedCity === 'Semua'
                  ? 'Kota Surakarta (Solo)'
                  : selectedCity
            }
            defaultAreaM2={activeView === 'studio' ? studioConfig.areaM2 : 150}
            studioScopeSummary={briefStudioSummary}
            onClose={() => setIsBriefOpen(false)}
          />

          <Toaster
            position="bottom-right"
            richColors
            toastOptions={{
              style: {
                fontFamily: 'Plus Jakarta Sans, sans-serif',
              },
            }}
          />
        </div>
      </Tooltip.Provider>
    </MotionConfig>
  );
}

export default App;
