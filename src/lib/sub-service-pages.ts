import type { SubServicePage } from "@/types";
import { cctvSubServices } from "./sub-services/cctv-installation";
import { acMaintenanceSubServices } from "./sub-services/ac-maintenance-repair";
import { acDuctCleaningSubServices } from "./sub-services/ac-duct-cleaning";
import { acCleaningSubServices } from "./sub-services/ac-cleaning";
import { acInstallationSubServices } from "./sub-services/ac-installation";
import { plumbingSubServices } from "./sub-services/plumbing";
import { leakDetectionSubServices } from "./sub-services/leak-detection";
import { drainCleaningSubServices } from "./sub-services/drain-cleaning";
import { electricalSubServices } from "./sub-services/electrical";
import { waterHeaterSubServices } from "./sub-services/water-heater";
import { waterproofingSubServices } from "./sub-services/waterproofing";
import { tilingSubServices } from "./sub-services/tiling";
import { gypsumSubServices } from "./sub-services/gypsum-false-ceiling";
import { renovationSubServices } from "./sub-services/renovation-fit-out";
import { deepCleaningSubServices } from "./sub-services/deep-cleaning";
import { sofaCarpetCleaningSubServices } from "./sub-services/sofa-carpet-cleaning";
import { pestControlSubServices } from "./sub-services/pest-control";
import { applianceRepairSubServices } from "./sub-services/appliance-repair";
import { locksmithSubServices } from "./sub-services/locksmith";
import { curtainsBlindsSubServices } from "./sub-services/curtains-blinds";
import { aluminiumGlassSubServices } from "./sub-services/aluminium-glass";
import { carpentrySubServices } from "./sub-services/carpentry";
import { furnitureAssemblySubServices } from "./sub-services/furniture-assembly";
import { handymanSubServices } from "./sub-services/handyman";
import { waterTankCleaningSubServices } from "./sub-services/water-tank-cleaning";
import { swimmingPoolSubServices } from "./sub-services/swimming-pool-maintenance";
import { villaMaintenanceSubServices } from "./sub-services/villa-maintenance";
import { apartmentMaintenanceSubServices } from "./sub-services/apartment-maintenance";
import { commercialMaintenanceSubServices } from "./sub-services/commercial-maintenance";
import { moveInMoveOutSubServices } from "./sub-services/move-in-move-out-maintenance";
import { holidayHomeSubServices } from "./sub-services/holiday-home-maintenance";
import { emergencyMaintenanceSubServices } from "./sub-services/emergency-maintenance";
import { paintingSubServices } from "./sub-services/painting";
import { wallPaintingSubServices } from "./sub-services/wall-painting";
import { apartmentPaintingSubServices } from "./sub-services/apartment-painting";
import { villaPaintingSubServices } from "./sub-services/villa-painting";
import { studioPaintingSubServices } from "./sub-services/studio-painting";
import { moveOutPaintingSubServices } from "./sub-services/move-out-painting";
import { officePaintingSubServices } from "./sub-services/office-painting";
import { commercialPaintingSubServices } from "./sub-services/commercial-painting";
import { sprayPaintingSubServices } from "./sub-services/spray-painting";
import { industrialPaintingSubServices } from "./sub-services/industrial-painting";
import { exteriorPaintingSubServices } from "./sub-services/exterior-painting";
import { doorPaintingSubServices } from "./sub-services/door-painting";

// Dedicated pages for "Explore More" cards, served at /services/<parent>/<slug>.
export const subServicePages: SubServicePage[] = [
  ...cctvSubServices,
  ...acMaintenanceSubServices,
  ...acDuctCleaningSubServices,
  ...acCleaningSubServices,
  ...acInstallationSubServices,
  ...plumbingSubServices,
  ...leakDetectionSubServices,
  ...drainCleaningSubServices,
  ...electricalSubServices,
  ...waterHeaterSubServices,
  ...waterproofingSubServices,
  ...tilingSubServices,
  ...gypsumSubServices,
  ...renovationSubServices,
  ...deepCleaningSubServices,
  ...sofaCarpetCleaningSubServices,
  ...pestControlSubServices,
  ...applianceRepairSubServices,
  ...locksmithSubServices,
  ...curtainsBlindsSubServices,
  ...aluminiumGlassSubServices,
  ...carpentrySubServices,
  ...furnitureAssemblySubServices,
  ...handymanSubServices,
  ...waterTankCleaningSubServices,
  ...swimmingPoolSubServices,
  ...villaMaintenanceSubServices,
  ...apartmentMaintenanceSubServices,
  ...commercialMaintenanceSubServices,
  ...moveInMoveOutSubServices,
  ...holidayHomeSubServices,
  ...emergencyMaintenanceSubServices,
  ...paintingSubServices,
  ...wallPaintingSubServices,
  ...apartmentPaintingSubServices,
  ...villaPaintingSubServices,
  ...studioPaintingSubServices,
  ...moveOutPaintingSubServices,
  ...officePaintingSubServices,
  ...commercialPaintingSubServices,
  ...sprayPaintingSubServices,
  ...industrialPaintingSubServices,
  ...exteriorPaintingSubServices,
  ...doorPaintingSubServices,
];

export function getSubServicePage(parent: string, slug: string): SubServicePage | undefined {
  return subServicePages.find((page) => page.parent === parent && page.slug === slug);
}

export function getSubServicePagesFor(parent: string): SubServicePage[] {
  return subServicePages.filter((page) => page.parent === parent);
}

// Cards whose topic already has its own standalone page link there instead of
// getting a duplicate sub-service page. Values are service slugs, or an
// absolute path when they start with "/".
const existingPages: Record<string, Record<string, string>> = {
  "ac-maintenance-repair": { "AC Duct Cleaning": "ac-duct-cleaning", "Split AC Installation": "ac-installation" },
  "ac-cleaning": { "Ducted & Central AC Cleaning": "ac-duct-cleaning" },
  plumbing: { "Leak Detection & Repair": "leak-detection", "Drain Unblocking": "drain-cleaning" },
  carpentry: { "Furniture Assembly": "furniture-assembly" },
  handyman: { "Furniture Assembly": "furniture-assembly" },
  painting: {
    "Interior Wall Painting": "wall-painting",
    "Exterior & Villa Painting": "exterior-painting",
    "Move-Out & Apartment Painting": "move-out-painting",
    "Boundary Wall Painting": "exterior-painting",
    "Door & Frame Painting": "door-painting",
  },
  "villa-painting": { "Exterior Villa Painting": "exterior-painting", "Boundary Wall Painting": "exterior-painting" },
  "property-maintenance": {
    "Villa Maintenance": "villa-maintenance",
    "Apartment Maintenance": "apartment-maintenance",
    "Commercial Maintenance": "commercial-maintenance",
    "Maintenance Contracts": "/maintenance-contracts",
  },
  "villa-maintenance": {
    "Villa Painting & Touch-Ups": "villa-painting",
    "Move-In / Move-Out Villa Checks": "move-in-move-out-maintenance",
  },
  "apartment-maintenance": { "Tenant Handover Checks": "move-in-move-out-maintenance" },
  "move-in-move-out-maintenance": { "Move-Out Painting": "move-out-painting" },
  "emergency-maintenance": {
    "Burst Pipes & Leaks": "leak-detection",
    "Electrical Faults": "electrical",
    "AC Breakdowns": "ac-maintenance-repair",
  },
};

// Where a card's title should link: a standalone service page, its own
// sub-service page, or nothing yet (undefined) while that page is not written.
export function getSubServiceHref(parent: string, cardTitle: string): string | undefined {
  const existing = existingPages[parent]?.[cardTitle];
  if (existing) return existing.startsWith("/") ? existing : `/services/${existing}`;
  const page = subServicePages.find((p) => p.parent === parent && p.cardTitle === cardTitle);
  return page ? `/services/${page.parent}/${page.slug}` : undefined;
}
