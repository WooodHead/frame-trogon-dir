import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "ui-design") return m.catUiDesign;
  if (cat === "whiteboarding") return m.catWhiteboard;
  if (cat === "diagramming") return m.catDiagram;
  if (cat === "wireframing") return m.catWireframe;
  return m.catDesignSys;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "per_designer") return m.unitPerDesigner;
  if (unit === "per_member") return m.unitPerMember;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
