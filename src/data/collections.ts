import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  designers: number;
  viewers: number;
  projects: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "figma-vs-sketch", a: "figma", b: "sketch", title: "Figma vs Sketch", focus: "$16 Full seat ($12 Dev) vs $12/$24 macOS editor" },
  { slug: "figma-vs-penpot-oss", a: "figma", b: "penpot-oss", title: "Figma vs Penpot", focus: "$16/$55 commercial seats vs MPL-2.0 self-hosted" },
  { slug: "figma-vs-framer", a: "figma", b: "framer", title: "Figma vs Framer", focus: "Per-editor design suite vs $10/$30 site tiers" },
  { slug: "figma-vs-uxpin", a: "figma", b: "uxpin", title: "Figma vs UXPin", focus: "Vector prototyping vs code-backed UI components" },
  { slug: "sketch-vs-framer", a: "sketch", b: "framer", title: "Sketch vs Framer", focus: "$12/$24 macOS seats vs $10/$30 web publishing" },
  { slug: "uxpin-vs-justinmind", a: "uxpin", b: "justinmind", title: "UXPin vs Justinmind", focus: "Interactive code components vs $19/$29 prototype tiers" },
  { slug: "figma-vs-zeroheight", a: "figma", b: "zeroheight", title: "Figma vs zeroheight", focus: "Design authoring vs $49/mo documentation portal" },
  { slug: "miro-vs-mural", a: "miro", b: "mural", title: "Miro vs Mural", focus: "$8/$20 member seats vs $9.99/$17.99 Mural tiers" },
  { slug: "miro-vs-whimsical", a: "miro", b: "whimsical", title: "Miro vs Whimsical", focus: "Full-team member pricing vs $10/$20 editor-only" },
  { slug: "miro-vs-creately", a: "miro", b: "creately", title: "Miro vs Creately", focus: "$8/$20 member boards vs structured visual workspace" },
  { slug: "miro-vs-conceptboard", a: "miro", b: "conceptboard", title: "Miro vs Conceptboard", focus: "$8/$20 Starter/Business vs $6/$12 European boards" },
  { slug: "miro-vs-excalidraw-plus", a: "miro", b: "excalidraw-plus", title: "Miro vs Excalidraw+", focus: "Enterprise boards vs $6/$7 hand-drawn canvas" },
  { slug: "mural-vs-whimsical", a: "mural", b: "whimsical", title: "Mural vs Whimsical", focus: "Facilitated workshops vs lean product specs" },
  { slug: "mural-vs-conceptboard", a: "mural", b: "conceptboard", title: "Mural vs Conceptboard", focus: "$9.99/$17.99 Mural vs $6/$12 Conceptboard" },
  { slug: "excalidraw-oss-vs-drawnix-oss", a: "excalidraw-oss", b: "drawnix-oss", title: "Excalidraw vs Drawnix", focus: "MIT sketch whiteboard vs MIT all-in-one canvas" },
  { slug: "creately-vs-whimsical", a: "creately", b: "whimsical", title: "Creately vs Whimsical", focus: "Database-backed canvas vs $10/$20 editor-only plans" },
  { slug: "cacoo-vs-gliffy", a: "cacoo", b: "gliffy", title: "Cacoo vs Gliffy", focus: "$6/user collaborative diagrams vs $3.80 Atlassian add-on" },
  { slug: "gliffy-vs-mermaid-chart", a: "gliffy", b: "mermaid-chart", title: "Gliffy vs Mermaid Chart", focus: "$3.80 drag-and-drop vs $10/$20 diagrams-as-code" },
  { slug: "creately-vs-mermaid-chart", a: "creately", b: "mermaid-chart", title: "Creately vs Mermaid Chart", focus: "Visual flowcharting vs $10/$20 Mermaid cloud editor" },
  { slug: "icepanel-vs-mermaid-chart", a: "icepanel", b: "mermaid-chart", title: "IcePanel vs Mermaid Chart", focus: "$40/$80 C4 modeling vs $10/$20 Mermaid editor" },
  { slug: "mindmeister-vs-whimsical", a: "mindmeister", b: "whimsical", title: "MindMeister vs Whimsical", focus: "$6/$10/$15 mind maps vs unified docs & boards" },
  { slug: "drawio-oss-vs-mermaid-oss", a: "drawio-oss", b: "mermaid-oss", title: "draw.io vs Mermaid", focus: "Apache-2.0 visual editor vs MIT text diagrams" },
  { slug: "d2-oss-vs-plantuml-oss", a: "d2-oss", b: "plantuml-oss", title: "D2 vs PlantUML", focus: "MPL-2.0 modern DSL vs LGPL-3.0 classic UML" },
  { slug: "uizard-vs-flowmapp", a: "uizard", b: "flowmapp", title: "Uizard vs FlowMapp", focus: "$12/$39 AI wireframes vs $8.25/$15 UX sitemaps" },
  { slug: "uizard-vs-octopus-do", a: "uizard", b: "octopus-do", title: "Uizard vs Octopus.do", focus: "Screen wireframing vs visual sitemap pricing" },
  { slug: "zeplin-vs-zeroheight", a: "zeplin", b: "zeroheight", title: "Zeplin vs zeroheight", focus: "$12/seat handoff vs $49/mo styleguide hub" },
  { slug: "zeplin-vs-figma", a: "zeplin", b: "figma", title: "Zeplin vs Figma", focus: "Dev handoff workspace vs $12 Dev seat add-on" },
  { slug: "supernova-vs-zeroheight", a: "supernova", b: "zeroheight", title: "Supernova vs zeroheight", focus: "$199/mo token automation vs $49/mo docs hub" },
  { slug: "chromatic-vs-storybook-oss", a: "chromatic", b: "storybook-oss", title: "Chromatic vs Storybook", focus: "$179/$399 visual cloud vs MIT local UI workshop" },
  { slug: "style-dictionary-oss-vs-tokens-studio-oss", a: "style-dictionary-oss", b: "tokens-studio-oss", title: "Style Dictionary vs Tokens Studio", focus: "Apache-2.0 build pipeline vs MIT plugin authoring" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-1d-0v-annual", title: "Solo designer · 1 seat (annual)", designers: 1, viewers: 0, projects: 3, cycle: "annual", persona: "Freelance UI designer billing one full editor seat" },
  { slug: "solo-1d-0v-monthly", title: "Solo designer · 1 seat (monthly)", designers: 1, viewers: 0, projects: 3, cycle: "monthly", persona: "Short sprint month-to-month prototype license" },
  { slug: "startup-2d-4v-annual", title: "Seed team · 2 designers · 4 PM/dev", designers: 2, viewers: 4, projects: 5, cycle: "annual", persona: "Comparing per-designer vs per-member whiteboard bills" },
  { slug: "startup-2d-4v-monthly", title: "Seed team · 2 designers · 4 PM/dev (mo)", designers: 2, viewers: 4, projects: 5, cycle: "monthly", persona: "Evaluating annual savings before locking team seats" },
  { slug: "squad-4d-8v-annual", title: "Product squad · 4 designers · 8 collab", designers: 4, viewers: 8, projects: 12, cycle: "annual", persona: "Default mid-stage design, Miro, and diagramming mix" },
  { slug: "squad-4d-8v-monthly", title: "Product squad · 4 designers · 8 collab (mo)", designers: 4, viewers: 8, projects: 12, cycle: "monthly", persona: "Monthly cash-flow benchmark for one product squad" },
  { slug: "agency-6d-12v-annual", title: "Design agency · 6 designers · 12 clients", designers: 6, viewers: 12, projects: 24, cycle: "annual", persona: "Multi-client UX studio comparing Zeplin vs Figma Dev" },
  { slug: "agency-6d-12v-monthly", title: "Design agency · 6 designers · 12 clients (mo)", designers: 6, viewers: 12, projects: 24, cycle: "monthly", persona: "Project-based client pass-through budgeting" },
  { slug: "growth-10d-25v-annual", title: "Growth org · 10 designers · 25 members", designers: 10, viewers: 25, projects: 40, cycle: "annual", persona: "Checking Miro/Mural member inflation vs editor-only" },
  { slug: "growth-10d-25v-monthly", title: "Growth org · 10 designers · 25 members (mo)", designers: 10, viewers: 25, projects: 40, cycle: "monthly", persona: "Uncommitted quarterly workshop seat budget" },
  { slug: "enterprise-25d-75v-annual", title: "Enterprise · 25 designers · 75 members", designers: 25, viewers: 75, projects: 100, cycle: "annual", persona: "100-person product org reviewing Figma Org/Miro bills" },
  { slug: "enterprise-50d-150v-annual", title: "Global org · 50 designers · 150 members", designers: 50, viewers: 150, projects: 200, cycle: "annual", persona: "Large rollout comparing flat hubs vs seat stacks" },
  { slug: "arch-3d-10v-annual", title: "Architecture · 3 leads · 10 engineers", designers: 3, viewers: 10, projects: 15, cycle: "annual", persona: "Evaluating IcePanel, Mermaid Chart, Cacoo & draw.io" },
  { slug: "arch-8d-30v-annual", title: "Platform eng · 8 architects · 30 devs", designers: 8, viewers: 30, projects: 40, cycle: "annual", persona: "Diagrams-as-code savings vs paid diagram seats" },
  { slug: "workshop-1d-20v-annual", title: "PM facilitator · 1 host · 20 participants", designers: 1, viewers: 20, projects: 8, cycle: "annual", persona: "Workshop model showing member-seat multiplier impact" },
  { slug: "workshop-3d-40v-annual", title: "Research team · 3 leads · 40 viewers", designers: 3, viewers: 40, projects: 18, cycle: "annual", persona: "Whimsical free viewers vs paid whiteboard seats" },
  { slug: "ux-wire-2d-2v-annual", title: "UX discovery · 2 editors · 2 reviewers", designers: 2, viewers: 2, projects: 6, cycle: "annual", persona: "Low-fidelity wireframes using Uizard, FlowMapp, Octopus" },
  { slug: "ds-team-5d-20v-annual", title: "Design system · 5 core · 20 consumers", designers: 5, viewers: 20, projects: 3, cycle: "annual", persona: "zeroheight, Supernova, Chromatic & Storybook costs" },
  { slug: "ds-scale-12d-60v-annual", title: "Multi-brand DS · 12 core · 60 devs", designers: 12, viewers: 60, projects: 6, cycle: "annual", persona: "Token docs & visual regression at multi-brand scale" },
  { slug: "handoff-4d-12v-annual", title: "Dev handoff · 4 designers · 12 devs", designers: 4, viewers: 12, projects: 10, cycle: "annual", persona: "Comparing Figma Dev seats vs Zeplin workspaces" },
  { slug: "marketing-2d-3v-annual", title: "Web team · 2 designers · 3 marketers", designers: 2, viewers: 3, projects: 5, cycle: "annual", persona: "Framer Basic/Pro vs per-seat prototyping tools" },
  { slug: "oss-eval-15d-45v-annual", title: "OSS vs SaaS · 15 designers · 45 collab", designers: 15, viewers: 45, projects: 30, cycle: "annual", persona: "Penpot + Excalidraw + draw.io vs commercial stack" },
  { slug: "lean-3d-3v-annual", title: "Lean startup · 3 designers · 3 PMs", designers: 3, viewers: 3, projects: 6, cycle: "annual", persona: "Starter stack mixing Sketch/Figma with Mermaid Chart" },
  { slug: "consulting-8d-16v-annual", title: "Consultancy · 8 designers · 16 stakeholders", designers: 8, viewers: 16, projects: 32, cycle: "annual", persona: "Client workshop boards and clean diagram exports" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "ui-design-and-prototyping-pricing-2026",
    titleEn: "2026 UI Design & Prototyping Software Pricing Guide",
    titleZh: "2026 界面设计与交互原型软件定价指南",
    summaryEn: "Seat math across Figma ($16 Full / $12 Dev / $55 Org / $90 Ent), Sketch ($12/$24/$44), Framer ($10/$30), UXPin, and Justinmind.",
    summaryZh: "对比 Figma、Sketch、Framer、UXPin 与 Justinmind 的设计师及研发协作席位费用。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "whiteboarding-and-diagramming-pricing-2026",
    titleEn: "2026 Whiteboarding & Diagramming Software Pricing Guide",
    titleZh: "2026 协作白板与架构流程图软件定价指南",
    summaryEn: "Member vs editor billing across Miro ($8/$20), Mural ($9.99/$17.99), Whimsical ($10/$20), Excalidraw+, Cacoo, Gliffy, Mermaid Chart, IcePanel, Conceptboard, and MindMeister.",
    summaryZh: "拆解 Miro、Mural、Whimsical、Excalidraw+、Cacoo、Gliffy、Mermaid Chart 与 IcePanel 的计费差异。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "wireframing-and-design-systems-pricing-2026",
    titleEn: "2026 Wireframing & Design Systems Pricing Guide",
    titleZh: "2026 线框图与设计系统平台定价指南",
    summaryEn: "Flat hubs vs per-seat tools: Zeplin ($12/seat or $13.75/project), zeroheight ($49), Supernova ($199), Chromatic ($179/$399), Uizard ($12/$39), FlowMapp, and Octopus.do.",
    summaryZh: "对比 Zeplin、zeroheight、Supernova、Chromatic、Uizard 与 FlowMapp 的年付及月付成本。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-design-and-diagramming-audit-2026",
    titleEn: "2026 Open-Source Design & Diagramming SPDX Audit",
    titleZh: "2026 开源设计与图表工具 SPDX 许可核验报告",
    summaryEn: "All 19 clean-SPDX active repositories (636,598 combined stars) plus 5 excluded NOASSERTION repos including tldraw, konva, and bpmn-js.",
    summaryZh: "核验 19 个活跃且明确 SPDX 许可的开源项目（合计 636,598 星标）及 5 个排除项目。",
    publishedDate: "2026-12-25",
  },
];
