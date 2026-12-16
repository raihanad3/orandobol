import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  ShieldAlert,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CONTRACTORS, SOLO_RAYA_AREAS } from '../data/contractors';
import { CONTRACTOR_FORENSICS, getSoloRayaAreaStats } from '../data/forensics';
import type {
  CityArea,
  ProjectCategory,
  QualityTier,
} from '../types/contractor';
import { cn } from '../utils/cn';
import { formatRabDelta, formatRupiahShort } from '../utils/format';

interface SoloRayaAreaMapProps {
  selectedCity: CityArea | 'Semua';
  onFilterByCity: (city: CityArea) => void;
  onOpenContractorById: (contractorId: string) => void;
}

interface MapProjectPin {
  id: string;
  contractorId: string;
  contractorName: string;
  contractorScore: number;
  qualityTier: QualityTier;
  projectTitle: string;
  location: string;
  cityArea: CityArea;
  category: ProjectCategory;
  image: string;
  areaM2: number;
  rabInitial: number;
  rabActual: number;
  actualMonths: number;
  permitNo: string;
  lat: number;
  lng: number;
}

const SOLO_CENTER: [number, number] = [-7.5755, 110.8243];

/**
 * Real-world GPS coordinates for Solo Raya neighborhoods and regencies.
 */
function resolveSoloRayaCoords(
  location: string,
  cityArea: CityArea,
  indexSeed: number,
): [number, number] {
  const loc = location.toLowerCase();
  let base: [number, number];

  if (loc.includes('banyuanyar')) base = [-7.5378, 110.8165];
  else if (loc.includes('jebres') || loc.includes('uns') || loc.includes('kentingan'))
    base = [-7.5596, 110.8562];
  else if (loc.includes('manahan') || loc.includes('sumber'))
    base = [-7.5542, 110.8065];
  else if (loc.includes('laweyan') || loc.includes('slamet riyadi') || loc.includes('purwosari'))
    base = [-7.5698, 110.7945];
  else if (loc.includes('mojosongo')) base = [-7.539, 110.8442];
  else if (loc.includes('solo baru') || loc.includes('grogol'))
    base = [-7.6038, 110.8124];
  else if (loc.includes('kartasura')) base = [-7.5582, 110.7426];
  else if (loc.includes('baki')) base = [-7.6065, 110.7798];
  else if (loc.includes('colomadu')) base = [-7.5325, 110.7618];
  else if (loc.includes('palur') || loc.includes('jaten'))
    base = [-7.5682, 110.878];
  else if (loc.includes('tawangmangu')) base = [-7.6648, 111.1275];
  else if (loc.includes('ngemplak') || loc.includes('bandara'))
    base = [-7.5152, 110.7685];
  else if (loc.includes('delanggu')) base = [-7.6248, 110.6975];
  else if (loc.includes('masaran')) base = [-7.4765, 110.931];
  else if (loc.includes('selogiri')) base = [-7.772, 110.8745];
  else {
    switch (cityArea) {
      case 'Kota Surakarta (Solo)':
        base = [-7.5685, 110.8245];
        break;
      case 'Kab. Sukoharjo':
        base = [-7.652, 110.832];
        break;
      case 'Kab. Karanganyar':
        base = [-7.5956, 110.9465];
        break;
      case 'Kab. Boyolali':
        base = [-7.5295, 110.618];
        break;
      case 'Kab. Klaten':
        base = [-7.701, 110.615];
        break;
      case 'Kab. Sragen':
        base = [-7.428, 111.018];
        break;
      case 'Kab. Wonogiri':
        base = [-7.808, 110.922];
        break;
    }
  }

  // Deterministic subtle offset so pins in the same kecamatan stay distinct
  const angle = (indexSeed * 137.5 * Math.PI) / 180;
  const radius = 0.0065 + (indexSeed % 3) * 0.0035;
  return [
    Number((base[0] + Math.sin(angle) * radius).toFixed(5)),
    Number((base[1] + Math.cos(angle) * radius).toFixed(5)),
  ];
}

function buildAllSoloRayaMapPins(): MapProjectPin[] {
  const pins: MapProjectPin[] = [];
  let idx = 0;

  for (const contractor of CONTRACTORS) {
    const forensics = CONTRACTOR_FORENSICS[contractor.id];
    contractor.projects.forEach((proj, pIdx) => {
      const [lat, lng] = resolveSoloRayaCoords(
        proj.location,
        contractor.cityArea,
        idx,
      );
      const permit = forensics?.permits[pIdx] ?? forensics?.permits[0];
      pins.push({
        id: `${contractor.id}-${proj.id}`,
        contractorId: contractor.id,
        contractorName: contractor.name,
        contractorScore: contractor.antiNdobolScore,
        qualityTier: contractor.qualityTier,
        projectTitle: proj.name,
        location: proj.location,
        cityArea: contractor.cityArea,
        category: proj.category,
        image: proj.image,
        areaM2: proj.areaM2,
        rabInitial: proj.rabInitial,
        rabActual: proj.rabActual,
        actualMonths: proj.actualMonths,
        permitNo: permit?.permitNo ?? contractor.verificationId,
        lat,
        lng,
      });
      idx += 1;
    });
  }

  return pins;
}

const ITEMS_PER_PAGE = 6;

const CATEGORY_OPTIONS: Array<ProjectCategory | 'Semua'> = [
  'Semua',
  'Rumah Tinggal',
  'Kafe & Resto',
  'Ruko & Kantor',
  'Kos & Villa',
  'Renovasi',
];

export function SoloRayaAreaMap({
  selectedCity,
  onFilterByCity,
  onOpenContractorById,
}: SoloRayaAreaMapProps) {
  const allPins = useMemo(() => buildAllSoloRayaMapPins(), []);
  const areaStats = useMemo(() => getSoloRayaAreaStats(), []);

  const [isExpanded, setIsExpanded] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [mapCityFilter, setMapCityFilter] = useState<CityArea | 'Semua'>(
    selectedCity,
  );
  const [mapCategoryFilter, setMapCategoryFilter] = useState<
    ProjectCategory | 'Semua'
  >('Semua');
  const [mapTierFilter, setMapTierFilter] = useState<QualityTier | 'Semua'>(
    'Semua',
  );
  const [page, setPage] = useState(1);
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredPins = useMemo(() => {
    return allPins.filter((pin) => {
      if (mapCityFilter !== 'Semua' && pin.cityArea !== mapCityFilter) {
        return false;
      }
      if (mapCategoryFilter !== 'Semua' && pin.category !== mapCategoryFilter) {
        return false;
      }
      if (mapTierFilter !== 'Semua' && pin.qualityTier !== mapTierFilter) {
        return false;
      }
      return true;
    });
  }, [allPins, mapCityFilter, mapCategoryFilter, mapTierFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredPins.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedPins = useMemo(
    () =>
      filteredPins.slice(
        (safePage - 1) * ITEMS_PER_PAGE,
        safePage * ITEMS_PER_PAGE,
      ),
    [filteredPins, safePage],
  );

  // Featured 5 cards below map (prioritizing verified top projects across Solo Raya)
  const previewCards = useMemo(() => {
    const preferred = allPins.filter((p) => p.qualityTier === 'unggul');
    const source = preferred.length >= 5 ? preferred : allPins;
    return source.slice(0, 5);
  }, [allPins]);

  const selectedPin = useMemo(
    () => allPins.find((p) => p.id === activePinId) ?? null,
    [allPins, activePinId],
  );

  // Initialize Leaflet monochrome map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || leafletMapRef.current) return;

    const map = L.map(container, {
      center: SOLO_CENTER,
      zoom: 11,
      minZoom: 10,
      maxZoom: 16,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    L.control.attribution({ prefix: false }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      keepBuffer: 6,
      updateWhenIdle: false,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    leafletMapRef.current = map;
    markersLayerRef.current = layerGroup;

    return () => {
      map.remove();
      leafletMapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Re-measure Leaflet map smoothly whenever expanded/collapsed state toggles
  useEffect(() => {
    const map = leafletMapRef.current;
    if (!map) return;

    if (isExpanded) {
      map.scrollWheelZoom.enable();
    } else {
      map.scrollWheelZoom.disable();
    }

    const t1 = window.setTimeout(() => map.invalidateSize({ animate: false }), 120);
    const t2 = window.setTimeout(() => map.invalidateSize({ animate: false }), 340);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isExpanded]);

  // Render crisp Block-style terracotta dot markers whenever pins or active/hover state changes
  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = leafletMapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    for (const pin of filteredPins) {
      const isSelected = pin.id === activePinId;
      const isHovered = pin.id === hoveredPinId;
      const isRisk = pin.qualityTier === 'buruk';

      const size = isSelected ? 18 : isHovered ? 16 : 13;
      const fill = isRisk ? '#C23B3B' : '#C86432';
      const ring = isSelected
        ? '0 0 0 4px rgba(15, 44, 38, 0.25), 0 4px 12px rgba(15, 44, 38, 0.35)'
        : isHovered
          ? '0 0 0 4px rgba(200, 100, 50, 0.28)'
          : '0 2px 6px rgba(15, 44, 38, 0.22)';

      const icon = L.divIcon({
        className: 'orandobol-pin-marker',
        html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${fill};border:2px solid #FFFFFF;box-shadow:${ring};transition:transform 180ms ease;transform:${isSelected || isHovered ? 'scale(1.12)' : 'scale(1)'};"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
      });

      const marker = L.marker([pin.lat, pin.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : isHovered ? 400 : 100,
      });

      marker.on('click', () => {
        setActivePinId(pin.id);
        map.panTo([pin.lat, pin.lng], { animate: true, duration: 0.55 });
      });

      marker.addTo(layer);
    }
  }, [filteredPins, activePinId, hoveredPinId]);

  const handleFocusPin = (pin: MapProjectPin, expandIfNeeded = false) => {
    setActivePinId(pin.id);
    if (expandIfNeeded && !isExpanded) {
      setIsExpanded(true);
    }
    const map = leafletMapRef.current;
    if (map) {
      window.setTimeout(
        () => {
          map.setView([pin.lat, pin.lng], Math.max(map.getZoom(), 12), {
            animate: true,
            duration: 0.55,
          });
        },
        expandIfNeeded && !isExpanded ? 360 : 0,
      );
    }
  };

  const handleZoom = (delta: 1 | -1) => {
    const map = leafletMapRef.current;
    if (!map) return;
    if (delta > 0) map.zoomIn();
    else map.zoomOut();
  };

  const activeRegionAvg = useMemo(() => {
    if (mapCityFilter === 'Semua') {
      const avg = Math.round(
        areaStats.reduce((sum, s) => sum + s.fairAvgPerM2, 0) / areaStats.length,
      );
      return { label: 'Rata-rata Solo Raya', value: avg };
    }
    const found = areaStats.find((a) => a.city === mapCityFilter);
    return {
      label: found?.shortName ?? mapCityFilter,
      value: found?.fairAvgPerM2 ?? 5_100_000,
    };
  }, [areaStats, mapCityFilter]);

  return (
    <section
      id="peta-solo-raya"
      className="border-b border-[#E8C5B5] bg-white"
    >
      <div className="block-rail-frame px-4 py-14 sm:px-9 sm:py-20">
        {/* Clean Editorial Header Matching Block's "See contractors and costs near you" */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#C86432] uppercase">
              Peta Proyek &amp; Biaya Realisasi Solo Raya
            </span>
            <h2 className="mt-2 text-2xl font-normal tracking-tight text-[#161B1A] sm:text-4xl">
              Lihat kontraktor dan biaya proyek{' '}
              <strong className="font-bold">di sekitar Anda</strong>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-lg border border-[#DCD5CE] bg-[#F7F6F5] px-3 py-1.5 text-[#586360]">
              Indeks {activeRegionAvg.label}:{' '}
              <strong className="font-mono font-bold text-[#0F2C26] tabular-nums">
                {formatRupiahShort(activeRegionAvg.value)}/m²
              </strong>
            </span>
            <span className="rounded-lg bg-[#FDF1EB] px-3 py-1.5 font-mono font-bold text-[#C86432] tabular-nums">
              {filteredPins.length} Proyek Teraudit
            </span>
          </div>
        </div>

        {/* Interactive Monochrome Map Stage (Isolated Stacking Context So Leaflet Never Overlaps Sticky Header) */}
        <div className="relative isolate z-0 mt-7 overflow-hidden rounded-xl border border-[#DCD5CE] bg-[#ECEAE7]">
          <div
            className={cn(
              'orandobol-mono-map w-full transition-[height] duration-300 ease-out',
              isExpanded ? 'h-[560px] sm:h-[640px]' : 'h-[340px] sm:h-[390px]',
            )}
          >
            {/* Keep static className on Leaflet-owned node so React never strips leaflet-container */}
            <div
              ref={mapContainerRef}
              className="h-full w-full"
              aria-label="Peta interaktif proyek dan kontraktor Solo Raya"
            />
          </div>

          {/* Top/Center Floating Action Pill ("View More Projects" <-> "Exit Map") */}
          <div
            className={cn(
              'pointer-events-none absolute inset-x-0 z-[440] flex justify-center transition-all duration-300',
              isExpanded ? 'top-4' : 'top-1/2 -translate-y-1/2',
            )}
          >
            <button
              type="button"
              onClick={() => {
                setIsExpanded((prev) => !prev);
                if (isExpanded) {
                  setFilterOpen(false);
                }
              }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#C86432] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_14px_30px_-8px_rgba(200,100,50,0.6)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#B05326]"
            >
              {isExpanded ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tutup Peta</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lihat Lebih Banyak Proyek</span>
                </>
              )}
            </button>
          </div>

          {/* Custom Block-Style Dark Charcoal Zoom Controls (Top Right) */}
          {isExpanded && (
            <div className="absolute top-4 right-4 z-[440] flex flex-col overflow-hidden rounded-lg bg-[#161B1A] text-white shadow-lg">
              <button
                type="button"
                onClick={() => handleZoom(1)}
                aria-label="Perbesar peta"
                className="flex h-9 w-9 items-center justify-center border-b border-white/15 transition-colors hover:bg-[#0F2C26]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleZoom(-1)}
                aria-label="Perkecil peta"
                className="flex h-9 w-9 items-center justify-center transition-colors hover:bg-[#0F2C26]"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Block-Style Floating Left Project List & Filter Overlay (Expanded Desktop) */}
          {isExpanded && (
            <aside className="hidden sm:absolute sm:top-4 sm:bottom-4 sm:left-4 sm:z-[450] sm:flex sm:w-[325px] sm:flex-col sm:overflow-hidden sm:rounded-xl sm:border sm:border-[#DCD5CE] sm:bg-white sm:shadow-[0_24px_48px_-16px_rgba(15,44,38,0.28)]">
              {/* Top Dark Filter Header */}
              <button
                type="button"
                onClick={() => setFilterOpen((prev) => !prev)}
                aria-expanded={filterOpen}
                className="flex w-full shrink-0 items-center justify-center gap-2 bg-[#161B1A] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0F2C26]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {filterOpen ? 'Sembunyikan Filter' : 'Filter Wilayah & Tipe'}
                </span>
              </button>

              {/* Expandable Inline Filters */}
              {filterOpen && (
                <div className="shrink-0 space-y-2.5 border-b border-[#EFEBE9] bg-[#F7F6F5] p-3.5 text-xs">
                  <select
                    value={mapCityFilter}
                    onChange={(e) => {
                      setMapCityFilter(e.target.value as CityArea | 'Semua');
                      setPage(1);
                    }}
                    aria-label="Filter wilayah Solo Raya di peta"
                    className="w-full rounded-lg border border-[#DCD5CE] bg-white px-2.5 py-2 text-xs font-medium text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                  >
                    <option value="Semua">Semua Wilayah Solo Raya</option>
                    {SOLO_RAYA_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={mapCategoryFilter}
                      onChange={(e) => {
                        setMapCategoryFilter(
                          e.target.value as ProjectCategory | 'Semua',
                        );
                        setPage(1);
                      }}
                      aria-label="Filter kategori proyek di peta"
                      className="w-full rounded-lg border border-[#DCD5CE] bg-white px-2.5 py-1.5 text-xs text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat === 'Semua' ? 'Semua Tipe' : cat}
                        </option>
                      ))}
                    </select>

                    <select
                      value={mapTierFilter}
                      onChange={(e) => {
                        setMapTierFilter(
                          e.target.value as QualityTier | 'Semua',
                        );
                        setPage(1);
                      }}
                      aria-label="Filter status audit di peta"
                      className="w-full rounded-lg border border-[#DCD5CE] bg-white px-2.5 py-1.5 text-xs text-[#161B1A] focus:border-[#0F2C26] focus:outline-none"
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="unggul">Unggul</option>
                      <option value="cukup">Cukup / B Aja</option>
                      <option value="buruk">Risiko Ndobol</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Scrollable Project Rows Matching Block Image 3 */}
              <div className="flex-1 divide-y divide-[#EFEBE9] overflow-y-auto">
                {paginatedPins.length > 0 ? (
                  paginatedPins.map((pin) => {
                    const active = pin.id === activePinId;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onMouseEnter={() => setHoveredPinId(pin.id)}
                        onMouseLeave={() => setHoveredPinId(null)}
                        onClick={() => handleFocusPin(pin)}
                        className={cn(
                          'flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors',
                          active ? 'bg-[#FDF1EB]/70' : 'hover:bg-[#F7F6F5]',
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="line-clamp-2 text-xs leading-snug font-semibold text-[#161B1A]">
                            {pin.projectTitle}
                          </div>
                          <div className="mt-1 truncate text-[11px] text-[#586360]">
                            {pin.location}
                          </div>
                          <div className="mt-1.5 flex items-center gap-2.5 font-mono text-[11px] tabular-nums">
                            <span className="font-bold text-[#0F2C26]">
                              {formatRupiahShort(pin.rabActual)}
                            </span>
                            <span className="text-[#586360]">
                              {pin.actualMonths} bln
                            </span>
                            <span
                              className={cn(
                                'h-1.5 w-1.5 rounded-full',
                                pin.qualityTier === 'buruk'
                                  ? 'bg-[#C23B3B]'
                                  : pin.qualityTier === 'cukup'
                                    ? 'bg-[#D97706]'
                                    : 'bg-[#0D8A62]',
                              )}
                            />
                          </div>
                        </div>
                        <img
                          src={pin.image}
                          alt={pin.projectTitle}
                          loading="lazy"
                          className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        />
                      </button>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-[#586360]">
                    Tidak ada proyek yang cocok dengan filter ini.
                  </div>
                )}
              </div>

              {/* Bottom Pagination Matching Block Image 3 */}
              <div className="flex shrink-0 items-center justify-center gap-1 border-t border-[#EFEBE9] bg-white px-3 py-2.5">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors',
                        safePage === num
                          ? 'bg-[#EFEBE9] text-[#161B1A]'
                          : 'text-[#586360] hover:bg-[#F7F6F5]',
                      )}
                    >
                      {num}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  onClick={() => setPage((p) => (p >= totalPages ? 1 : p + 1))}
                  aria-label="Halaman berikutnya"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#586360] hover:bg-[#F7F6F5]"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          )}

          {/* Selected Pin Floating Inspector Card (Bottom Right Over Map) */}
          {selectedPin && (
            <div className="absolute right-3 bottom-3 left-3 z-[460] rounded-xl border border-[#DCD5CE] bg-white p-3.5 shadow-[0_20px_44px_-14px_rgba(15,44,38,0.28)] sm:right-4 sm:bottom-4 sm:left-auto sm:w-[320px]">
              <div className="flex items-start gap-3">
                <img
                  src={selectedPin.image}
                  alt={selectedPin.projectTitle}
                  className="h-16 w-16 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase',
                        selectedPin.qualityTier === 'buruk'
                          ? 'text-[#C23B3B]'
                          : 'text-[#0D8A62]',
                      )}
                    >
                      {selectedPin.qualityTier === 'buruk' ? (
                        <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                      )}
                      Skor {selectedPin.contractorScore}/100
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePinId(null)}
                      aria-label="Tutup pratinjau proyek"
                      className="rounded p-0.5 text-[#586360] hover:bg-[#EFEBE9]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-0.5 truncate text-xs font-bold text-[#161B1A]">
                    {selectedPin.projectTitle}
                  </div>
                  <div className="truncate text-[11px] text-[#586360]">
                    {selectedPin.contractorName} · {selectedPin.location}
                  </div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <strong className="text-[#0F2C26]">
                      {formatRupiahShort(selectedPin.rabActual)}
                    </strong>
                    <span className="text-[#0D8A62]">
                      {
                        formatRabDelta(
                          selectedPin.rabInitial,
                          selectedPin.rabActual,
                        ).label
                      }
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-[#EFEBE9] pt-2.5">
                <button
                  type="button"
                  onClick={() => onOpenContractorById(selectedPin.contractorId)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F2C26] px-3 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#174037]"
                >
                  <span>Buka Dossier Kontraktor</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onFilterByCity(selectedPin.cityArea)}
                  className="rounded-lg border border-[#DCD5CE] px-2.5 py-2 text-[11px] font-semibold text-[#161B1A] hover:border-[#0F2C26]"
                >
                  Area Ini
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Compact Project List When Expanded (No Overlap on 375px Viewports) */}
        {isExpanded && (
          <div className="mt-4 overflow-hidden rounded-xl border border-[#DCD5CE] bg-white sm:hidden">
            <div className="flex items-center justify-between bg-[#161B1A] px-4 py-2.5 text-xs font-semibold text-white">
              <span>Daftar Proyek Solo Raya ({filteredPins.length})</span>
              <select
                value={mapCityFilter}
                onChange={(e) => {
                  setMapCityFilter(e.target.value as CityArea | 'Semua');
                  setPage(1);
                }}
                aria-label="Filter wilayah Solo Raya"
                className="rounded bg-white/15 px-2 py-1 text-[11px] text-white focus:outline-none"
              >
                <option value="Semua" className="text-[#161B1A]">
                  Semua Wilayah
                </option>
                {SOLO_RAYA_AREAS.map((area) => (
                  <option key={area} value={area} className="text-[#161B1A]">
                    {area}
                  </option>
                ))}
              </select>
            </div>
            <div className="divide-y divide-[#EFEBE9]">
              {paginatedPins.slice(0, 4).map((pin) => (
                <button
                  key={`mob-${pin.id}`}
                  type="button"
                  onClick={() => handleFocusPin(pin)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[#161B1A]">
                      {pin.projectTitle}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#586360]">
                      {formatRupiahShort(pin.rabActual)} · {pin.actualMonths} bln
                    </div>
                  </div>
                  <img
                    src={pin.image}
                    alt={pin.projectTitle}
                    className="h-11 w-11 shrink-0 rounded-lg object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Block Renovation Signature 5-Card Horizontal Project Strip Directly Below Map */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {previewCards.map((pin) => {
            const isActive = pin.id === activePinId || pin.id === hoveredPinId;
            return (
              <button
                key={`card-${pin.id}`}
                type="button"
                onMouseEnter={() => setHoveredPinId(pin.id)}
                onMouseLeave={() => setHoveredPinId(null)}
                onClick={() => handleFocusPin(pin, false)}
                className={cn(
                  'group flex flex-col overflow-hidden rounded-xl border bg-white text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(15,44,38,0.18)]',
                  isActive
                    ? 'border-[#C86432] shadow-sm'
                    : 'border-[#DCD5CE]/90',
                )}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFEBE9]">
                  <img
                    src={pin.image}
                    alt={pin.projectTitle}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2.5 p-3.5">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[#161B1A]">
                      {pin.projectTitle}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-[#586360]">
                      {pin.location.split(',')[0]} ·{' '}
                      <span className="font-mono font-semibold text-[#0F2C26] tabular-nums">
                        {formatRupiahShort(pin.rabActual)}
                      </span>
                    </div>
                  </div>

                  {/* Circular Score Pill that smoothly turns into Block's Orange Arrow Circle on Hover */}
                  <span
                    className={cn(
                      'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200',
                      isActive
                        ? 'bg-[#C86432] text-white'
                        : 'bg-[#0F2C26] text-white group-hover:bg-[#C86432]',
                    )}
                  >
                    <span
                      className={cn(
                        'font-mono text-xs font-bold tabular-nums transition-opacity duration-200',
                        isActive
                          ? 'opacity-0'
                          : 'opacity-100 group-hover:opacity-0',
                      )}
                    >
                      {pin.contractorScore}
                    </span>
                    <ArrowRight
                      className={cn(
                        'absolute h-4 w-4 transition-opacity duration-200',
                        isActive
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100',
                      )}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
