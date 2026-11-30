import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ShootView from "@/components/photos/ShootView";
import { getNextShoot, getShootBySlug, photoShoots } from "@/data/photos";
import { getCloudinaryPhotoUrl } from "@/lib/cloudinary";

interface ShootPageProps {
  params: Promise<{ captacao: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return photoShoots.map((shoot) => ({ captacao: shoot.slug }));
}

export async function generateMetadata({ params }: ShootPageProps): Promise<Metadata> {
  const { captacao } = await params;
  const shoot = getShootBySlug(captacao);
  if (!shoot) return {};
  const title = `${shoot.title.pt} | Fotografia de Enzo Guerreiro`;
  const description = `${shoot.title.pt}: ${shoot.photos.length} fotos de Enzo Guerreiro.`;

  return {
    title,
    description,
    alternates: { canonical: `/fotos/${shoot.slug}` },
    openGraph: {
      title,
      description,
      url: `/fotos/${shoot.slug}`,
      type: "website",
      images: [{ url: getCloudinaryPhotoUrl(shoot.cover.src, 1600), alt: shoot.cover.alt.pt }],
    },
  };
}

export default async function ShootPage({ params }: ShootPageProps) {
  const { captacao } = await params;
  const shoot = getShootBySlug(captacao);
  const next = getNextShoot(captacao);
  if (!shoot || !next) notFound();

  return <ShootView key={shoot.slug} shoot={shoot} next={{ slug: next.slug, title: next.title }} />;
}
