import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { PulseCreatorsView } from "@/views/pulse-creators";

export const metadata = pageMetadata({
  title: "Pulse for creators: pre-screen your videos",
  description:
    "Test your YouTube video on 200 synthetic viewers before you post. See drop-offs, hooks and which thumbnail wins. Join early access.",
  path: "/pulse/creators",
  // Early-interest test page, shared by link only until it proves out.
  noindex: true,
});

export default function PulseCreatorsPage() {
  return <PulseCreatorsView />;
}
