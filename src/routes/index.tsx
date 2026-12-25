import { createFileRoute } from "@tanstack/react-router";
import { DirectoryView } from "../components/directory";
import { SiteShell } from "../components/shell";
import { PROD_ORIGIN } from "../lib/constants";
import { loadMessages } from "../lib/i18n";
import { buildNoImageSeoHead } from "../lib/seo-head";

export const Route = createFileRoute("/")({
  loader: async () => {
    const m = await loadMessages("en");
    return { m };
  },
  head: ({ loaderData }) => {
    const m = loaderData?.m;
    return buildNoImageSeoHead({
      origin: PROD_ORIGIN,
      pathname: "/",
      locale: "en",
      title: m?.metaTitle || "FrameTrogon · 2026 UI Design, Whiteboard & Diagramming Pricing",
      description: m?.metaDesc || "Compare verified 2026 UI design, prototyping, collaborative whiteboarding, diagramming, wireframing, and design-system pricing.",
    });
  },
  component: HomePage,
});

function HomePage() {
  const { m } = Route.useLoaderData();
  return (
    <SiteShell locale="en" barePath="/" m={m}>
      <DirectoryView locale="en" m={m} />
    </SiteShell>
  );
}
