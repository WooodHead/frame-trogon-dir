import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type CategoryId,
  type EstimateInputs,
  type PricingModel,
} from "../lib/catalog";
import { DEFAULT_INPUTS, PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account } = useAccount();

  const [inputs, setInputs] = useState<EstimateInputs>(DEFAULT_INPUTS);
  const [cat, setCat] = useState<"all" | CategoryId>("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | PricingModel>("all");
  const [sortBy, setSortBy] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(24);
  const [selected, setSelected] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    trackEvent("directory_visit", "/", locale);
  }, [locale]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = 0;
    for (const it of items) map[it.cat] = (map[it.cat] || 0) + 1;
    return map;
  }, []);

  const range = useMemo(() => middleRange(inputs), [inputs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.desc} ${it.cat} ${it.oss?.repo || ""} ${it.oss?.license || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const scored = list.map((it) => ({ it, est: estimateMonthly(it, inputs) }));
    scored.sort((a, b) => {
      if (sortBy === "name") return a.it.name.localeCompare(b.it.name);
      if (sortBy === "low") return (a.est ?? 1e9) - (b.est ?? 1e9);
      if (sortBy === "high") return (b.est ?? -1) - (a.est ?? -1);
      const rank = (x: typeof a) => (x.it.rate ? 0 : x.it.model === "oss" ? 1 : 2);
      const dr = rank(a) - rank(b);
      if (dr !== 0) return dr;
      if (a.it.model === "oss" && b.it.model === "oss") return (b.it.oss?.stars || 0) - (a.it.oss?.stars || 0);
      return a.it.name.localeCompare(b.it.name);
    });
    return scored;
  }, [cat, pricingFilter, query, sortBy, inputs]);

  const visible = filtered.slice(0, limit);
  const remaining = Math.max(0, filtered.length - visible.length);

  const ossRepos = useMemo(
    () => items.filter((it) => it.model === "oss" && it.oss).sort((a, b) => (b.oss?.stars || 0) - (a.oss?.stars || 0)).slice(0, 6),
    [],
  );

  const toggleSelect = (slug: string) => {
    setSelected((prev) => {
      if (prev.includes(slug)) return prev.filter((x) => x !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      return [...prev, slug];
    });
  };

  const savePreset = async () => {
    setSavedNotice(null);
    if (!account.loggedIn) {
      setSavedNotice(m.signInRequiredPreset);
      return;
    }
    const label = `${inputs.designers} editors · ${inputs.viewers} collab · ${inputs.projects} proj (${inputs.cycle})`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        label,
        creators: inputs.designers,
        channels: inputs.viewers,
        hoursMo: inputs.projects,
        cycle: inputs.cycle,
      }),
    });
    if (res.ok) {
      setSavedNotice(m.ctaSavedPreset);
      trackEvent("budget_saved", "/", locale, { designers: inputs.designers });
    }
  };

  const resetAll = () => {
    setCat("all");
    setPricingFilter("all");
    setQuery("");
    setSortBy("rec");
    setLimit(24);
  };

  const sampleHref = `/api/export/workbook?mode=sample&designers=${inputs.designers}&viewers=${inputs.viewers}&projects=${inputs.projects}&cycle=${inputs.cycle}`;

  return (
    <>
      <section className="ft-studio-band">
        <div className="ft-studio-inner">
          <div>
            <span className="ft-eyebrow">{fmt(m.badgeCount, { count: items.length })}</span>
            <h1 className="ft-studio-title">{m.heroTitle}</h1>
            <p className="ft-studio-sub">{m.heroSubtitle}</p>
          </div>

          <div className="ft-summary-strip">
            <div className="ft-summary-label">{m.estLabel}</div>
            <div className="ft-summary-value">
              {formatMoney(range.low)} – {formatMoney(range.high)}
              <span style={{ fontSize: 14, fontWeight: 500, color: "var(--ft-ink-muted)" }}> {m.perMoSuffix}</span>
            </div>
            <div className="ft-summary-meta">{fmt(m.estRangeNote, { n: range.sampleCount })} · {inputs.designers} / {inputs.viewers} / {inputs.projects} ({inputs.cycle === "annual" ? m.cycleAnnual : m.cycleMonthly})</div>
            <div className="ft-summary-actions">
              <button type="button" className="ft-btn ft-btn-cobalt" onClick={() => void savePreset()}>{m.ctaSavePreset}</button>
              <a className="ft-btn ft-btn-secondary" href={sampleHref} onClick={() => trackEvent("sample_download", "/", locale)}>{m.ctaSample}</a>
              <a className="ft-btn ft-btn-ink" href={localizePath("/export", locale)}>{m.ctaWorkbook}</a>
            </div>
            {savedNotice && <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--ft-signal)" }}>{savedNotice}</div>}
          </div>
        </div>
      </section>

      <main className="ft-main">
        <div className="ft-workbench">
          <aside className="ft-rail" aria-label="Calculator and filters">
            <div className="ft-rail-group">
              <div className="ft-rail-heading">{m.cycleLabel}</div>
              <div className="ft-cycle-seg">
                <button
                  type="button"
                  className={inputs.cycle === "annual" ? "is-active" : undefined}
                  onClick={() => setInputs((s) => ({ ...s, cycle: "annual" }))}
                >
                  {m.cycleAnnual}
                </button>
                <button
                  type="button"
                  className={inputs.cycle === "monthly" ? "is-active" : undefined}
                  onClick={() => setInputs((s) => ({ ...s, cycle: "monthly" }))}
                >
                  {m.cycleMonthly}
                </button>
              </div>
              <div className="ft-calc-row">
                <label className="ft-field">
                  <span className="ft-field-label">{m.designersLabel}</span>
                  <input
                    type="number"
                    min={1}
                    max={5000}
                    className="ft-input ft-mono"
                    value={inputs.designers}
                    onChange={(e) => setInputs((s) => ({ ...s, designers: Math.max(1, Math.min(5000, Number(e.target.value) || 1)) }))}
                  />
                </label>
                <label className="ft-field">
                  <span className="ft-field-label">{m.viewersLabel}</span>
                  <input
                    type="number"
                    min={0}
                    max={5000}
                    className="ft-input ft-mono"
                    value={inputs.viewers}
                    onChange={(e) => setInputs((s) => ({ ...s, viewers: Math.max(0, Math.min(5000, Number(e.target.value) || 0)) }))}
                  />
                </label>
              </div>
              <label className="ft-field">
                <span className="ft-field-label">{m.projectsLabel}</span>
                <input
                  type="number"
                  min={1}
                  max={10000}
                  className="ft-input ft-mono"
                  value={inputs.projects}
                  onChange={(e) => setInputs((s) => ({ ...s, projects: Math.max(1, Math.min(10000, Number(e.target.value) || 1)) }))}
                />
              </label>
            </div>

            <div className="ft-rail-group">
              <div className="ft-rail-heading">{m.colCategory}</div>
              <div className="ft-cat-list">
                <button
                  type="button"
                  className={`ft-cat-btn ${cat === "all" ? "is-active" : ""}`}
                  onClick={() => { setCat("all"); setLimit(24); }}
                >
                  <span>{m.catAll}</span>
                  <span className="ft-cat-count">{catCounts.all}</span>
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`ft-cat-btn ${cat === c ? "is-active" : ""}`}
                    onClick={() => { setCat(c); setLimit(24); }}
                  >
                    <span>{categoryLabel(c, m)}</span>
                    <span className="ft-cat-count">{catCounts[c] || 0}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ft-rail-group">
              <div className="ft-rail-heading">{m.colModel}</div>
              <select
                className="ft-select"
                aria-label={m.filterAllPricing}
                value={pricingFilter}
                onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setLimit(24); }}
              >
                <option value="all">{m.filterAllPricing}</option>
                <option value="commercial">{m.filterVerifiedUsd}</option>
                <option value="freemium">{m.filterFreemium}</option>
                <option value="oss">{m.filterOss}</option>
                <option value="quote">{m.filterQuote}</option>
              </select>
            </div>
          </aside>

          <section className="ft-pane" aria-label="Directory listings">
            <div className="ft-toolbar">
              <input
                type="search"
                className="ft-search"
                placeholder={m.searchPlaceholder}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setLimit(24); }}
              />
              <select
                className="ft-select"
                style={{ width: "auto", minWidth: 150 }}
                aria-label={m.sortRecommended}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="rec">{m.sortRecommended}</option>
                <option value="low">{m.sortLowest}</option>
                <option value="high">{m.sortHighest}</option>
                <option value="name">{m.sortName}</option>
              </select>
              <div className="ft-view-toggle" role="group" aria-label="View mode">
                <button type="button" className={view === "grid" ? "is-active" : undefined} onClick={() => setView("grid")}>{m.viewGrid}</button>
                <button type="button" className={view === "table" ? "is-active" : undefined} onClick={() => setView("table")}>{m.viewTable}</button>
              </div>
            </div>

            <div className="ft-count-line">
              {fmt(m.showingCount, { shown: visible.length, total: filtered.length })}
            </div>

            {filtered.length === 0 ? (
              <div className="ft-panel" style={{ textAlign: "center", padding: 36 }}>
                <p style={{ margin: "0 0 12px", color: "var(--ft-ink-muted)" }}>{m.noResults}</p>
                <button type="button" className="ft-btn ft-btn-secondary" onClick={resetAll}>{m.resetFilters}</button>
              </div>
            ) : view === "grid" ? (
              <div className="ft-grid">
                {visible.map(({ it, est }, idx) => (
                  <article key={it.slug} className="ft-card">
                    <a href={localizePath(`/tools/${it.slug}`, locale)} aria-label={it.name}>
                      <img
                        src={previewPath(it.slug)}
                        alt={`${it.name} homepage preview`}
                        width={320}
                        height={200}
                        className="ft-card-thumb"
                        loading={idx < 6 ? "eager" : "lazy"}
                      />
                    </a>
                    <div className="ft-card-body">
                      <div className="ft-card-head">
                        <img src={logoPath(it.slug)} alt="" width={26} height={26} className="ft-logo" loading={idx < 6 ? "eager" : "lazy"} />
                        <a className="ft-card-title" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                      </div>
                      <div className="ft-badges">
                        <span className={`ft-badge ${it.model === "commercial" ? "ft-badge-cobalt" : it.model === "oss" ? "ft-badge-signal" : ""}`}>
                          {modelLabel(it.model, m)}
                        </span>
                        <span className="ft-badge">{categoryLabel(it.cat, m)}</span>
                      </div>
                      <p className="ft-card-desc">{it.desc}</p>
                      <div className="ft-card-foot">
                        <div>
                          <div className="ft-price-est">
                            {est === null ? m.modelQuote : est === 0 ? "$0" : `${formatMoney(est)}${m.perMoSuffix}`}
                          </div>
                          <div className="ft-price-sub">
                            {it.rate
                              ? `${formatMoney(inputs.cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate)} · ${unitLabel(it.rate.unit, m)}`
                              : it.oss
                                ? `${it.oss.license} · ${it.oss.stars.toLocaleString("en-US")} ${m.starsLabel}`
                                : m.unitQuote}
                          </div>
                        </div>
                        <div className="ft-card-actions">
                          <label className="ft-check-label">
                            <input
                              type="checkbox"
                              checked={selected.includes(it.slug)}
                              onChange={() => toggleSelect(it.slug)}
                            />
                            <span>{m.btnCompare}</span>
                          </label>
                          <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="ft-table-wrap">
                <table className="ft-table">
                  <thead>
                    <tr>
                      <th>{m.colPlatform}</th>
                      <th>{m.colCategory}</th>
                      <th>{m.colModel}</th>
                      <th>{m.colRate}</th>
                      <th>{m.colEstMo}</th>
                      <th>{m.colAction}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map(({ it, est }) => (
                      <tr key={it.slug}>
                        <td>
                          <a className="ft-tbl-brand" href={localizePath(`/tools/${it.slug}`, locale)}>
                            <img src={logoPath(it.slug)} alt="" width={22} height={22} className="ft-logo" loading="lazy" />
                            <span>{it.name}</span>
                          </a>
                        </td>
                        <td>{categoryLabel(it.cat, m)}</td>
                        <td><span className="ft-badge">{modelLabel(it.model, m)}</span></td>
                        <td className="ft-mono">
                          {it.rate
                            ? `${formatMoney(inputs.cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate)} (${unitLabel(it.rate.unit, m)})`
                            : it.oss
                              ? it.oss.license
                              : m.modelQuote}
                        </td>
                        <td className="ft-mono"><strong>{est === null ? "—" : `${formatMoney(est)}${m.perMoSuffix}`}</strong></td>
                        <td>
                          <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {remaining > 0 && (
              <div className="ft-load-more">
                <button type="button" className="ft-btn ft-btn-secondary" onClick={() => setLimit((n) => n + 24)}>
                  {fmt(m.loadMore, { remaining })}
                </button>
              </div>
            )}
          </section>
        </div>

        <section className="ft-oss-band">
          <h2 style={{ fontSize: 22, marginBottom: 4 }}>{m.ossSectionTitle}</h2>
          <p style={{ margin: 0, color: "var(--ft-ink-muted)", fontSize: 14 }}>{m.ossSectionSub}</p>
          <div className="ft-oss-grid">
            {ossRepos.map((it) => (
              <article key={it.slug} className="ft-oss-item">
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <a href={localizePath(`/tools/${it.slug}`, locale)} style={{ fontWeight: 700, color: "var(--ft-ink)" }}>{it.name}</a>
                  <span className="ft-badge ft-badge-signal">{it.oss?.license}</span>
                </div>
                <p style={{ margin: 0, fontSize: 12.5, color: "var(--ft-ink-muted)" }}>{it.desc}</p>
                <div className="ft-mono" style={{ fontSize: 12, color: "var(--ft-ink-faint)", marginTop: "auto" }}>
                  ★ {it.oss?.stars.toLocaleString("en-US")} {m.starsLabel} · {m.updatedLabel} {it.oss?.pushedAt}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="ft-disclaimer">
          <strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}
        </aside>
      </main>

      {selected.length > 0 && (
        <div className="ft-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: selected.length })}</span>
          {selected.length === 2 && (
            <a className="ft-btn ft-btn-cobalt" style={{ height: 30 }} href={localizePath(`/compare/${selected[0]}-vs-${selected[1]}`, locale)}>
              {m.compareBarOpen}
            </a>
          )}
          <button type="button" className="ft-btn ft-btn-secondary" style={{ height: 30 }} onClick={() => setSelected([])}>
            {m.compareBarClear}
          </button>
        </div>
      )}
    </>
  );
}
