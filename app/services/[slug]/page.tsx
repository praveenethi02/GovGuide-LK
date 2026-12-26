import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceGuideDetails from "../../../components/ServiceGuideDetails";
import { getServiceGuide, serviceGuides } from "../../../lib/service-guides";

export function generateStaticParams() {
  return serviceGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getServiceGuide(slug);
  if (!guide) return { title: "Service guide not found | GovGuide LK" };
  return { title: `${guide.title} guide | GovGuide LK`, description: guide.summary };
}

export default async function ServiceGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getServiceGuide(slug);
  if (!guide) notFound();
  return <ServiceGuideDetails guide={guide} />;
}
