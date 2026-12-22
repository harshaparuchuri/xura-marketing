import { PRESCREEN_GUIDES_INDEX } from "@/data/prescreen-guides";
import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { PreScreenGuidesView } from "@/views/prescreen-guides";

export const metadata = pageMetadata({
  title: PRESCREEN_GUIDES_INDEX.title,
  description: PRESCREEN_GUIDES_INDEX.description,
  path: "/prescreen/guides",
});

export default function PreScreenGuidesPage() {
  return <PreScreenGuidesView />;
}
