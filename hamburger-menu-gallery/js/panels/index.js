
import { DRAWER_PANELS } from "./drawer.js?v=20261201a";
import { FULLSCREEN_PANELS } from "./fullscreen.js?v=20261201a";
import { ITEM_PANELS } from "./items.js?v=20261201a";
import { DROPDOWN_PANELS } from "./dropdown.js?v=20261201a";
import { SPECIAL_PANELS } from "./special.js?v=20261201a";

import { TEXT_LAYOUTS } from "./layout-text.js?v=20261201a";
import { SUB_LAYOUTS } from "./layout-sub.js?v=20261201a";
import { GRID_LAYOUTS } from "./layout-grid.js?v=20261201a";
import { CTA_LAYOUTS } from "./layout-cta.js?v=20261201a";
import { SEARCH_LAYOUTS } from "./layout-search.js?v=20261201a";
import { SHEET_LAYOUTS } from "./layout-sheet.js?v=20261201a";

export const PANEL_CATEGORIES = ["drawer", "fullscreen", "items", "dropdown", "special", "bigtext", "submenu", "gridmenu", "cta", "search", "sheet"];

export const PANEL_EFFECTS = [
  ...DRAWER_PANELS,
  ...FULLSCREEN_PANELS,
  ...ITEM_PANELS,
  ...DROPDOWN_PANELS,
  ...SPECIAL_PANELS,
  ...TEXT_LAYOUTS,
  ...SUB_LAYOUTS,
  ...GRID_LAYOUTS,
  ...CTA_LAYOUTS,
  ...SEARCH_LAYOUTS,
  ...SHEET_LAYOUTS,
];
