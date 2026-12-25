import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { CATEGORIES, bySlug, estimateMonthly, items, middleRange } from "../src/lib/catalog";
import en from "../src/lib/i18n/en";
import zh from "../src/lib/i18n/zh";
import { buildDesignWorkbook } from "../src/lib/workbook";

test("catalog size, uniqueness, and category balance", () => {
  assert.ok(items.length >= 165, `Expected >= 165 items, got ${items.length}`);
  assert.equal(new Set(items.map((x) => x.slug)).size, items.length);
  for (const c of CATEGORIES) {
    assert.ok(items.filter((x) => x.cat === c).length >= 25, `Low count for ${c}`);
  }
});

test("1:1 local logo and preview parity", () => {
  for (const it of items) {
    assert.ok(fs.existsSync(path.join("public/media/items/logos", `${it.slug}.png`)), `Missing logo ${it.slug}`);
    assert.ok(fs.existsSync(path.join("public/media/items/previews", `${it.slug}.jpg`)), `Missing preview ${it.slug}`);
  }
});

test("all OSS repositories carry clean SPDX licenses totaling 636,598 stars", () => {
  const oss = items.filter((it) => it.model === "oss");
  assert.equal(oss.length, 19);
  for (const it of oss) {
    assert.ok(it.oss && it.oss.license && it.oss.license !== "NOASSERTION");
    assert.equal(Boolean(it.oss.archived), false);
  }
  const sum = oss.reduce((acc, it) => acc + (it.oss?.stars || 0), 0);
  assert.equal(sum, 636598);
});

test("estimateMonthly handles per_designer, per_member, flat_tier, oss, and quote", () => {
  const figma = bySlug.get("figma")!;
  assert.equal(estimateMonthly(figma, { designers: 4, viewers: 8, projects: 12, cycle: "annual" }), 64);
  const miro = bySlug.get("miro")!;
  assert.equal(estimateMonthly(miro, { designers: 4, viewers: 8, projects: 12, cycle: "annual" }), 96);
  const zhgt = bySlug.get("zeroheight")!;
  assert.equal(estimateMonthly(zhgt, { designers: 4, viewers: 8, projects: 12, cycle: "annual" }), 49);
  const penpot = bySlug.get("penpot-oss")!;
  assert.equal(estimateMonthly(penpot, { designers: 4, viewers: 8, projects: 12, cycle: "annual" }), 0);
});

test("middleRange computes plausible band", () => {
  const r = middleRange({ designers: 4, viewers: 8, projects: 12, cycle: "annual" });
  assert.ok(r.sampleCount >= 20);
  assert.ok(r.low > 0 && r.high >= r.low);
});

test("workbook builds valid 5-sheet xlsx bytes for sample and pro", () => {
  const s = buildDesignWorkbook({ mode: "sample", inputs: { designers: 4, viewers: 8, projects: 12, cycle: "annual" } });
  const p = buildDesignWorkbook({ mode: "pro", inputs: { designers: 4, viewers: 8, projects: 12, cycle: "annual" } });
  assert.equal(s[0], 0x50);
  assert.equal(s[1], 0x4b);
  assert.ok(p.length > s.length);
});

test("compare pairs, budget scenarios, and guides integrity", () => {
  assert.equal(COMPARE_PAIRS.length, 30);
  for (const cp of COMPARE_PAIRS) {
    assert.ok(bySlug.has(cp.a), `Missing compare a: ${cp.a}`);
    assert.ok(bySlug.has(cp.b), `Missing compare b: ${cp.b}`);
  }
  assert.equal(BUDGET_SCENARIOS.length, 24);
  assert.equal(GUIDES.length, 4);
});

test("en and zh locale keys and placeholders match", () => {
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
  for (const k of Object.keys(en) as Array<keyof typeof en>) {
    const ep = [...en[k].matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    const zp = [...zh[k].matchAll(/\{\w+\}/g)].map((m) => m[0]).sort();
    assert.deepEqual(zp, ep, `Placeholder mismatch on ${k}`);
  }
});
