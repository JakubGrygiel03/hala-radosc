import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SpaceDetailView } from "@/components/spaces/SpaceDetailView";
import { isSpaceId, spaces, spacesById } from "@/data/spaces";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return spaces.map((space) => ({ slug: space.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!isSpaceId(slug)) {
    return { title: "Przestrzeń" };
  }

  const space = spacesById[slug];
  return {
    title: space.name,
    description:
      space.id === "sale-konferencyjne"
        ? space.description
        : (space.overview[0] ?? space.description),
    alternates: { canonical: `/przestrzenie/${space.id}` },
  };
}

export default async function SpaceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (!isSpaceId(slug)) {
    notFound();
  }

  return <SpaceDetailView spaceId={slug} />;
}
