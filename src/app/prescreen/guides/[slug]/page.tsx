import { notFound } from "next/navigation";

import { PRESCREEN_GUIDES, getGuide } from "@/data/prescreen-guides";
import { pageMetadata } from "@/utils/seo/generate-page-metadata";
import { PreScreenGuideView } from "@/views/prescreen-guides";

export const generateStaticParams = () =>
  PRESCREEN_GUIDES.map((g) => ({ slug: g.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/prescreen/guides/${guide.slug}`,
  });
};

export default async function PreScreenGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getGuide(slug)) notFound();
  return <PreScreenGuideView slug={slug} />;
}
