/**
 * Verified local + external Pexels architectural, interior renovation, and
 * construction-site photography used across Solo Raya showcases and dossiers.
 */

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const STOCK_PHOTOS = {
  // Local signature Solo Raya assets
  localTropicalHome: '/images/hero-tropical-house.jpg',
  localMinimalistHome: '/images/project-minimalist-home.jpg',
  localCafe: '/images/project-cafe.jpg',
  localRuko: '/images/project-ruko-office.jpg',
  localKostVilla: '/images/project-kost-villa.jpg',
  localConstruction: '/images/project-construction-before.jpg',

  // External Pexels: Modern Residential Houses
  modernHouseMinimalist: pexels(8134820),
  modernHouseGreenery: pexels(29162607),
  modernHouseGlassYard: pexels(9976121),
  modernHouseWhiteBalcony: pexels(28243803),
  modernHouseTwoStorey: pexels(1115804),

  // External Pexels: Tropical Villas, Courtyards & Kost
  tropicalVillaGarden: pexels(19977288),
  modernVillaSerene: pexels(34188582),
  tropicalLuxuryHome: pexels(34277690),
  modernPatioTerrace: pexels(13600515),

  // External Pexels: Cafes, Restaurants & Commercial Buildings
  modernCafeWarm: pexels(5699667),
  modernCafeInterior: pexels(40005496),
  commercialFacadeUrban: pexels(12955940),
  commercialStorefrontCity: pexels(8228650),
  officeBuildingGlass: pexels(19335806),

  // External Pexels: Home Renovations & Interiors
  renovatedOpenKitchenLiving: pexels(39383479),
  renovatedKitchenWood: pexels(37357024),
  renovatedHomeLighting: pexels(35493881),

  // External Pexels: Active Construction Sites & Remodeling (Before / Audit)
  constructionHousesScaffold: pexels(5506079),
  constructionConcreteFrame: pexels(7108782),
  constructionRenovationTools: pexels(28885512),
} as const;
