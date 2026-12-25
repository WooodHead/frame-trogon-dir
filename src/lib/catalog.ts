import rawCatalog from "../data/catalog.json";

export type CategoryId =
  | "ui-design"
  | "whiteboarding"
  | "diagramming"
  | "wireframing"
  | "design-systems";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "per_designer" | "per_member" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
  archived?: boolean;
}

export interface DesignTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  designers: number;
  viewers: number;
  projects: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = [
  "ui-design",
  "whiteboarding",
  "diagramming",
  "wireframing",
  "design-systems",
];

const catalogData = rawCatalog as { verifiedDate: string; items: DesignTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: DesignTool[] = catalogData.items;
export const pricedItems: DesignTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, DesignTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: DesignTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_designer") {
    return Math.round(input.designers * base * 100) / 100;
  }
  if (r.unit === "per_member") {
    return Math.round((input.designers + input.viewers) * base * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items
    .map((it) => estimateMonthly(it, input))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  const lo = vals[Math.floor(vals.length * 0.2)];
  const hi = vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))];
  return { low: lo, high: hi, sampleCount: vals.length };
}

export function logoPath(slug: string): string {
  return `/media/items/logos/${slug}.png`;
}

export function previewPath(slug: string): string {
  return `/media/items/previews/${slug}.jpg`;
}
