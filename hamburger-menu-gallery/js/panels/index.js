
import { DRAWER_PANELS } from "./drawer.js?v=20261216d";
import { FULLSCREEN_PANELS } from "./fullscreen.js?v=20261216d";
import { ITEM_PANELS } from "./items.js?v=20261216d";
import { DROPDOWN_PANELS } from "./dropdown.js?v=20261216d";
import { ROUND_PANELS } from "./special-round.js?v=20261216d";
import { SPECIAL_PANELS } from "./special.js?v=20261216d";

import { TEXT_LAYOUTS } from "./layout-text.js?v=20261216d";
import { SUB_LAYOUTS } from "./layout-sub.js?v=20261216d";
import { GRID_LAYOUTS } from "./layout-grid.js?v=20261216d";
import { CTA_LAYOUTS } from "./layout-cta.js?v=20261216d";
import { SEARCH_LAYOUTS } from "./layout-search.js?v=20261216d";
import { SHEET_LAYOUTS } from "./layout-sheet.js?v=20261216d";

export const PANEL_CATEGORIES = ["drawer", "fullscreen", "items", "dropdown", "round", "special", "bigtext", "submenu", "gridmenu", "cta", "search", "sheet"];

export const PANEL_EFFECTS = [
  ...DRAWER_PANELS,
  ...FULLSCREEN_PANELS,
  ...ITEM_PANELS,
  ...DROPDOWN_PANELS,
  ...SPECIAL_PANELS.flatMap((panel) => panel.key === "hbp-radial" ? [panel, ...ROUND_PANELS] : [panel]),
  ...TEXT_LAYOUTS,
  ...SUB_LAYOUTS,
  ...GRID_LAYOUTS,
  ...CTA_LAYOUTS,
  ...SEARCH_LAYOUTS,
  ...SHEET_LAYOUTS,
];
