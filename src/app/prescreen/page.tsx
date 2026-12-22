import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { PreScreenView } from "@/views/prescreen";

export const metadata = pageMetadata({
  title: "Pre-Screen: test your YouTube video before you post",
  description:
    "A test audience for your YouTube videos: 200 AI viewers show where they'd leave, what they'd rewind and which thumbnail wins. First pre-screen free.",
  path: "/prescreen",
});

export default function PreScreenPage() {
  return <PreScreenView />;
}
