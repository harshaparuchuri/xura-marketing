import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { WaitlistView } from "@/views/waitlist";

export const metadata = pageMetadata({
  title: "You're on the list: Xura Prescreen",
  description:
    "Your YouTube video is in for a prescreen. Here's what happens next and when to expect your report by email.",
  path: "/waitlist",
  // Only useful after signing up; also keeps conversion counts clean.
  noindex: true,
});

export default function WaitlistPage() {
  return <WaitlistView />;
}
