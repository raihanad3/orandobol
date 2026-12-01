import { useMemo, useState } from 'react';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { CompareBar } from './components/CompareBar';
import { CompareModal } from './components/CompareModal';
import {
  ContractorDirectory,
  type SortOption,
} from './components/ContractorDirectory';
import { ContractorModal } from './components/ContractorModal';
import { Footer } from './components/Footer';
import { HeroSection, type BudgetFilterRange } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProblemSolution } from './components/ProblemSolution';
import { ProjectBriefModal } from './components/ProjectBriefModal';
import { RabCalculator } from './components/RabCalculator';
import { VerificationProcess } from './components/VerificationProcess';
import { CONTRACTORS } from './data/contractors';
import type {
  CityArea,
  Contractor,
  ProjectCategory,
  QualityTier,
} from './types/contractor';

export function App() {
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

  const [activeContractor, setActiveContractor] = useState<Contractor | null>(
    null,
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [briefPreselectedId, setBriefPreselectedId] = useState<string | null>(
    null,
  );

  const tierCounts = useMemo(
    () => ({
      all: CONTRACTORS.length,
      unggul: CONTRACTORS.filter((c) => c.qualityTier === 'unggul').length,
      cukup: CONTRACTORS.filter((c) => c.qualityTier === 'cukup').length,
      buruk: CONTRACTORS.filter((c) => c.qualityTier === 'buruk').length,
    }),
    [],
  );

  const scrollToDirectory = () => {
    const el = document.getElementById('direktori');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickSearch = (filters: {
    category: ProjectCategory | 'Semua';
    city: CityArea | 'Semua';
    budget: BudgetFilterRange;
  }) => {
    setSelectedCategory(filters.category);
    setSelectedCity(filters.city);
    setSelectedBudget(filters.budget);
    scrollToDirectory();
  };

  const handleApplyRabBudget = (params: {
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
    scrollToDirectory();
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
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        setCompareNotice(
          'Maksimal 4 kontraktor dapat dibandingkan sekaligus. Hapus salah satu untuk mengganti.',
        );
        return prev;
      }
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

  const handleFindSafeAlternatives = (cityArea: CityArea) => {
    setActiveContractor(null);
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedBudget('all');
    setOnlyLongWarranty(false);
    setOnlyAvailableNow(false);
    setSelectedCity(cityArea);
    setSelectedTier('unggul');
    setSortBy('score');
    scrollToDirectory();
  };

  const handleOpenBrief = (contractorId: string | null = null) => {
    setBriefPreselectedId(contractorId);
    setIsBriefOpen(true);
  };

  const handleOpenContractorById = (contractorId: string) => {
    const found = CONTRACTORS.find((c) => c.id === contractorId);
    if (found) setActiveContractor(found);
  };

  const filteredContractors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = CONTRACTORS.filter((c) => {
      if (selectedTier !== 'Semua' && c.qualityTier !== selectedTier) {
        return false;
      }
      if (selectedCategory !== 'Semua' && !c.specialties.includes(selectedCategory)) {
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

  const compareContractors = useMemo(
    () => CONTRACTORS.filter((c) => compareIds.includes(c.id)),
    [compareIds],
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#161B1A]">
      <Navbar
        compareCount={compareIds.length}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenBrief={() => handleOpenBrief(null)}
      />

      <main>
        <HeroSection
          onQuickSearch={handleQuickSearch}
          onInspectFeatured={() => handleOpenContractorById('pt-bengawan-karya')}
        />

        <ProblemSolution />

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
          onToggleLongWarranty={() => setOnlyLongWarranty((prev) => !prev)}
          onlyAvailableNow={onlyAvailableNow}
          onToggleAvailableNow={() => setOnlyAvailableNow((prev) => !prev)}
          onResetFilters={handleResetFilters}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onComparePresetTiers={handleComparePresetTiers}
          onSelectContractor={(contractor) => setActiveContractor(contractor)}
          compareNotice={compareNotice}
        />

        <BeforeAfterShowcase onOpenContractorById={handleOpenContractorById} />

        <RabCalculator onApplyBudgetFilter={handleApplyRabBudget} />

        <VerificationProcess onOpenBrief={() => handleOpenBrief(null)} />
      </main>

      <Footer onOpenBrief={() => handleOpenBrief(null)} />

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

      <ContractorModal
        contractor={activeContractor}
        isCompared={
          activeContractor ? compareIds.includes(activeContractor.id) : false
        }
        onClose={() => setActiveContractor(null)}
        onToggleCompare={handleToggleCompare}
        onRequestQuote={(contractor) => {
          setActiveContractor(null);
          handleOpenBrief(contractor.id);
        }}
        onFindSafeAlternatives={handleFindSafeAlternatives}
      />

      <CompareModal
        isOpen={isCompareOpen}
        contractors={compareContractors}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
        onRequestQuote={(contractor) => {
          setIsCompareOpen(false);
          handleOpenBrief(contractor.id);
        }}
      />

      <ProjectBriefModal
        isOpen={isBriefOpen}
        preselectedContractorId={briefPreselectedId}
        defaultCategory={
          selectedCategory === 'Semua' ? 'Rumah Tinggal' : selectedCategory
        }
        defaultCity={
          selectedCity === 'Semua' ? 'Kota Surakarta (Solo)' : selectedCity
        }
        onClose={() => setIsBriefOpen(false)}
      />
    </div>
  );
}

export default App;
