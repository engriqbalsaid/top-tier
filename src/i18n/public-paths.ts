// Standalone public URLs. Every sub-service page has its own one-level URL
// under /services/ built from its keyword (/services/split-ac-cleaning-dubai)
// instead of sitting under its parent service
// (/services/ac-cleaning-dubai/split-ac-cleaning). The app still routes by
// "parent/slug" internally; src/i18n/slugs.ts maps between the two and
// src/proxy.ts 301s the old URLs. Arabic pages get the same treatment with
// their Arabic slug (/ar/<arabic slug>/خدمات).
//
// Keys are "parent/slug" (or a bare service slug to rename a service URL).
// Values are the English URL segment and must end in "-dubai".
// Changing a value later changes a live URL: add a redirect for the old one.
// `npm run i18n:check` reports sub-service pages missing from this list.
// Kept dependency-free: next.config.ts and src/proxy.ts import it.

export const publicServiceSlugs: Record<string, string> = {
  // Services with a keyword URL of their own
  "water-heater": "water-heater-repair-dubai",
  "commercial-painting": "commercial-wall-painting-dubai",
  "wall-painting": "interior-wall-painting-dubai",

  "cctv-installation/home-cctv-installation": "home-cctv-installation-dubai",
  "cctv-installation/shop-and-office-cctv": "shop-office-cctv-installation-dubai",
  "cctv-installation/cctv-cabling-and-power": "cctv-cabling-power-installation-dubai",
  "cctv-installation/cctv-repair": "cctv-camera-repair-dubai",

  "ac-maintenance-repair/ac-gas-refilling": "ac-gas-refilling-dubai",
  "ac-maintenance-repair/central-ac-system-repair": "central-ac-system-repair-dubai",

  "ac-duct-cleaning/duct-cleaning-process": "ac-duct-cleaning-process-dubai",
  "ac-duct-cleaning/ac-diffuser-and-grille-cleaning": "ac-diffuser-grille-cleaning-dubai",
  "ac-duct-cleaning/ducted-and-central-ac-systems": "ducted-central-ac-duct-cleaning-dubai",
  "ac-duct-cleaning/ac-filter-and-drain-check": "ac-filter-drain-check-dubai",
  "ac-duct-cleaning/villa-duct-cleaning": "villa-ac-duct-cleaning-dubai",

  "ac-cleaning/split-ac-cleaning": "split-ac-cleaning-dubai",
  "ac-cleaning/outdoor-ac-unit-cleaning": "outdoor-ac-unit-cleaning-dubai",
  "ac-cleaning/ac-drain-line-clearing": "ac-drain-line-clearing-dubai",

  "ac-installation/new-split-ac-installation": "split-ac-installation-dubai",
  "ac-installation/ac-replacement": "ac-replacement-dubai",
  "ac-installation/outdoor-unit-mounting": "outdoor-ac-unit-mounting-dubai",
  "ac-installation/ac-pipework-and-electrical": "ac-pipework-electrical-connection-dubai",

  "plumbing/bathroom-fittings-installation": "bathroom-fittings-installation-dubai",
  "plumbing/water-pressure-correction": "water-pressure-correction-dubai",

  "leak-detection/hidden-pipe-leaks": "hidden-pipe-leak-detection-dubai",
  "leak-detection/bathroom-leak-investigation": "bathroom-leak-investigation-dubai",
  "leak-detection/roof-and-balcony-leaks": "roof-balcony-leak-detection-dubai",
  "leak-detection/ceiling-leak-tracing": "ceiling-leak-tracing-dubai",

  "drain-cleaning/kitchen-sink-unblocking": "kitchen-sink-unblocking-dubai",
  "drain-cleaning/bathroom-and-shower-drains": "bathroom-shower-drain-cleaning-dubai",
  "drain-cleaning/floor-drain-cleaning": "floor-drain-cleaning-dubai",
  "drain-cleaning/drain-pipe-repairs": "drain-pipe-repair-dubai",

  "electrical/distribution-board-repair": "distribution-board-repair-dubai",
  "electrical/socket-and-switch-replacement": "socket-switch-replacement-dubai",
  "electrical/panel-wiring-and-circuit-repair": "panel-wiring-circuit-repair-dubai",
  "electrical/home-rewiring": "home-rewiring-dubai",

  "water-heater/water-heater-installation": "water-heater-installation-dubai",
  "water-heater/thermostat-and-element-replacement": "water-heater-thermostat-and-element-replacement-dubai",
  "water-heater/descaling-and-maintenance": "water-heater-descaling-and-maintenance-dubai",

  "waterproofing/roof-waterproofing": "roof-waterproofing-dubai",
  "waterproofing/bathroom-and-wet-area-waterproofing": "bathroom-wet-area-waterproofing-dubai",
  "waterproofing/balcony-and-terrace-waterproofing": "balcony-terrace-waterproofing-dubai",
  "waterproofing/crack-repair-and-sealing": "crack-repair-sealing-dubai",

  "tiling/floor-tile-installation": "floor-tile-installation-dubai",
  "tiling/wall-tiling": "wall-tiling-dubai",
  "tiling/grouting-and-re-grouting": "tile-grouting-regrouting-dubai",
  "tiling/tile-replacement-and-repair": "tile-replacement-repair-dubai",

  "gypsum-false-ceiling/false-ceiling-design-and-installation": "false-ceiling-design-installation-dubai",
  "gypsum-false-ceiling/gypsum-partitions": "gypsum-partition-walls-dubai",
  "gypsum-false-ceiling/cove-and-recessed-lighting": "cove-recessed-ceiling-lighting-dubai",
  "gypsum-false-ceiling/ceiling-repair-after-leaks": "ceiling-repair-after-water-leaks-dubai",

  "renovation-fit-out/partitions-and-layout-changes": "partitions-layout-changes-dubai",
  "renovation-fit-out/workstation-and-fit-out-installation": "workstation-office-fit-out-dubai",
  "renovation-fit-out/flooring-and-finishing": "flooring-finishing-dubai",
  "renovation-fit-out/reception-and-lounge-areas": "reception-lounge-fit-out-dubai",

  "deep-cleaning/kitchen-deep-cleaning": "kitchen-deep-cleaning-dubai",
  "deep-cleaning/bathroom-deep-cleaning": "bathroom-deep-cleaning-dubai",
  "deep-cleaning/move-in-move-out-cleaning": "move-in-move-out-cleaning-dubai",
  "deep-cleaning/post-renovation-cleaning": "post-renovation-cleaning-dubai",

  "sofa-carpet-cleaning/sofa-cleaning": "sofa-cleaning-dubai",
  "sofa-carpet-cleaning/carpet-rug-cleaning": "carpet-rug-cleaning-dubai",
  "sofa-carpet-cleaning/mattress-cleaning": "mattress-cleaning-dubai",
  "sofa-carpet-cleaning/stain-odour-treatment": "stain-odour-treatment-dubai",

  "pest-control/cockroach-ant-control": "cockroach-ant-control-dubai",
  "pest-control/bed-bug-treatment": "bed-bug-treatment-dubai",
  "pest-control/rodent-control": "rodent-control-dubai",
  "pest-control/office-commercial-pest-control": "office-commercial-pest-control-dubai",

  "appliance-repair/washing-machine-repair": "washing-machine-repair-dubai",
  "appliance-repair/dishwasher-repair": "dishwasher-repair-dubai",
  "appliance-repair/fridge-freezer-repair": "fridge-freezer-repair-dubai",
  "appliance-repair/oven-cooker-repair": "oven-cooker-repair-dubai",

  "locksmith/lock-repair": "lock-repair-dubai",
  "locksmith/lock-replacement": "lock-replacement-dubai",
  "locksmith/lock-change-after-moving-in": "lock-change-after-moving-in-dubai",
  "locksmith/handles-latches-hinges": "door-handles-latches-hinges-dubai",

  "curtains-blinds/curtain-track-rod-fitting": "curtain-track-rod-fitting-dubai",
  "curtains-blinds/blinds-installation": "blinds-installation-dubai",
  "curtains-blinds/curtain-hanging": "curtain-hanging-dubai",
  "curtains-blinds/remove-refit-curtains-blinds": "curtain-blind-remove-refit-dubai",

  "aluminium-glass/sliding-door-window-repair": "sliding-door-window-repair-dubai",
  "aluminium-glass/glass-replacement": "glass-replacement-dubai",
  "aluminium-glass/shower-screens-mirrors": "shower-screens-mirrors-dubai",
  "aluminium-glass/glass-partitions": "glass-partitions-dubai",

  "carpentry/door-repair-adjustment": "door-repair-adjustment-dubai",
  "carpentry/cabinet-wardrobe-repair": "cabinet-wardrobe-repair-dubai",
  "carpentry/custom-shelving-partitions": "custom-shelving-partitions-dubai",

  "furniture-assembly/beds-wardrobes-assembly": "bed-wardrobe-assembly-dubai",
  "furniture-assembly/desks-office-furniture-assembly": "desk-office-furniture-assembly-dubai",
  "furniture-assembly/shelving-tv-unit-assembly": "shelving-tv-unit-assembly-dubai",
  "furniture-assembly/furniture-wall-fixing": "furniture-wall-fixing-dubai",

  "handyman/door-fittings-repair": "door-fittings-repair-dubai",
  "handyman/small-plumbing-fixes": "small-plumbing-fixes-dubai",
  "handyman/sockets-lights": "sockets-and-lights-dubai",

  "water-tank-cleaning/rooftop-tank-cleaning": "rooftop-water-tank-cleaning-dubai",
  "water-tank-cleaning/ground-underground-tank-cleaning": "underground-water-tank-cleaning-dubai",
  "water-tank-cleaning/villa-water-tank-cleaning": "villa-water-tank-cleaning-dubai",
  "water-tank-cleaning/tank-lid-fitting-repairs": "water-tank-lid-fitting-repair-dubai",

  "swimming-pool-maintenance/pool-cleaning": "pool-cleaning-dubai",
  "swimming-pool-maintenance/water-testing-balancing": "pool-water-testing-balancing-dubai",
  "swimming-pool-maintenance/pump-filter-maintenance": "pool-pump-filter-maintenance-dubai",
  "swimming-pool-maintenance/regular-villa-pool-care": "villa-pool-care-dubai",

  "villa-maintenance/villa-ac-electrical-checks": "villa-ac-electrical-checks-dubai",
  "villa-maintenance/villa-exterior-upkeep": "villa-exterior-upkeep-dubai",

  "apartment-maintenance/apartment-ac-servicing": "apartment-ac-servicing-dubai",
  "apartment-maintenance/apartment-plumbing-electrical": "apartment-plumbing-electrical-dubai",
  "apartment-maintenance/remote-owner-coordination": "remote-owner-maintenance-coordination-dubai",

  "commercial-maintenance/office-ac-electrical-maintenance": "office-ac-electrical-maintenance-dubai",
  "commercial-maintenance/workspace-it-equipment-care": "workspace-it-equipment-care-dubai",
  "commercial-maintenance/out-of-hours-scheduled-work": "out-of-hours-maintenance-dubai",
  "commercial-maintenance/multi-floor-coordination": "multi-floor-maintenance-coordination-dubai",

  "move-in-move-out-maintenance/refresh-touch-ups": "move-in-move-out-touch-ups-dubai",
  "move-in-move-out-maintenance/ac-plumbing-checks": "move-in-move-out-ac-plumbing-checks-dubai",
  "move-in-move-out-maintenance/fittings-small-repairs": "move-in-move-out-small-repairs-dubai",

  "holiday-home-maintenance/between-guest-repairs": "holiday-home-between-guest-repairs-dubai",
  "holiday-home-maintenance/ac-care-for-rentals": "holiday-rental-ac-care-dubai",
  "holiday-home-maintenance/owner-inspections": "holiday-home-owner-inspections-dubai",
  "holiday-home-maintenance/villa-apartment-care": "holiday-rental-villa-apartment-care-dubai",

  "emergency-maintenance/urgent-repairs": "urgent-repairs-dubai",

  "painting/ceiling-touch-up-painting": "ceiling-touch-up-painting-dubai",
  "painting/decorative-feature-walls": "decorative-feature-walls-dubai",
  "painting/wall-repair-crack-filling": "wall-repair-crack-filling-dubai",

  "wall-painting/feature-wall-painting": "feature-wall-painting-dubai",
  "wall-painting/single-wall-repaint": "single-wall-repaint-dubai",
  "wall-painting/room-wall-painting": "room-wall-painting-dubai",
  "wall-painting/crack-patch-repair": "crack-patch-repair-before-painting-dubai",

  "apartment-painting/full-apartment-repaint": "full-apartment-repaint-dubai",
  "apartment-painting/single-room-feature-walls": "single-room-feature-wall-painting-dubai",
  "apartment-painting/ceiling-stain-repainting": "ceiling-stain-repainting-dubai",
  "apartment-painting/pre-tenancy-apartment-repaint": "pre-tenancy-apartment-repaint-dubai",

  "villa-painting/villa-interior-repaint": "villa-interior-repaint-dubai",
  "villa-painting/double-height-staircase-painting": "double-height-staircase-painting-dubai",

  "studio-painting/studio-apartment-repaint": "studio-apartment-repaint-dubai",
  "studio-painting/between-tenancy-touch-ups": "studio-between-tenancy-touch-ups-dubai",
  "studio-painting/art-photo-yoga-studio-walls": "art-photo-yoga-studio-wall-painting-dubai",
  "studio-painting/feature-wall-in-a-studio": "studio-feature-wall-painting-dubai",

  "move-out-painting/full-move-out-repaint": "full-move-out-repaint-dubai",
  "move-out-painting/marks-scuff-touch-ups": "marks-scuff-touch-ups-dubai",
  "move-out-painting/between-tenancy-repaint": "between-tenancy-repaint-dubai",
  "move-out-painting/handover-inspection-prep": "handover-inspection-prep-dubai",

  "office-painting/reception-meeting-room-painting": "reception-meeting-room-painting-dubai",
  "office-painting/open-plan-floor-painting": "open-plan-office-floor-painting-dubai",
  "office-painting/private-office-corridor-painting": "private-office-corridor-painting-dubai",
  "office-painting/pre-handover-office-repaint": "pre-handover-office-repaint-dubai",

  "commercial-painting/shop-showroom-painting": "retail-shop-painting-dubai",
  "commercial-painting/restaurant-cafe-painting": "restaurant-cafe-painting-dubai",
  "commercial-painting/clinic-office-painting": "clinic-practice-painting-dubai",
  "commercial-painting/frontage-exterior-walls-painting": "commercial-exterior-painting-dubai",

  "spray-painting/door-cabinet-spraying": "door-cabinet-spray-painting-dubai",
  "spray-painting/wall-ceiling-spraying": "wall-ceiling-spray-painting-dubai",
  "spray-painting/railing-metalwork-spraying": "railing-metalwork-spray-painting-dubai",
  "spray-painting/furniture-joinery-spraying": "furniture-joinery-spray-painting-dubai",

  "industrial-painting/warehouse-wall-ceiling-painting": "warehouse-painting-dubai",
  "industrial-painting/steel-frame-railing-painting": "steel-frame-railing-painting-dubai",
  "industrial-painting/workshop-unit-repaint": "workshop-unit-repaint-dubai",
  "industrial-painting/industrial-handover-repaint": "industrial-unit-handover-repaint-dubai",

  "exterior-painting/villa-exterior-repaint": "villa-exterior-repaint-dubai",
  "exterior-painting/boundary-wall-painting": "boundary-wall-painting-dubai",
  "exterior-painting/balcony-parapet-painting": "balcony-parapet-painting-dubai",
  "exterior-painting/crack-render-repair": "exterior-crack-render-repair-dubai",

  "door-painting/interior-door-painting": "interior-door-painting-dubai",
  "door-painting/entrance-door-painting": "entrance-door-painting-dubai",
  "door-painting/frames-skirting-painting": "door-frame-skirting-painting-dubai",
  "door-painting/cabinet-front-painting": "cabinet-front-painting-dubai",
};

// Earlier standalone URLs that were renamed: they 301 to the current URL of the
// same page. Keep entries here for as long as the old URLs may be linked.
export const previousPublicSlugs: Record<string, string> = {
  "shop-showroom-painting-dubai": "commercial-painting/shop-showroom-painting",
  "clinic-office-painting-dubai": "commercial-painting/clinic-office-painting",
  "frontage-exterior-wall-painting-dubai": "commercial-painting/frontage-exterior-walls-painting",
};
