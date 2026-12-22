import { TESTER } from "@/data/prescreen-tester";
import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { PreScreenThumbnailTesterView } from "@/views/prescreen-thumbnail-tester";

export const metadata = pageMetadata({
  title: TESTER.title,
  description: TESTER.description,
  path: "/prescreen/thumbnail-tester",
});

export default function ThumbnailTesterPage() {
  return <PreScreenThumbnailTesterView />;
}
