import { notFound } from "next/navigation";
import ShootView from "@/components/photos/ShootView";
import { getNextShoot, getShootBySlug, photoShoots } from "@/data/photos";
import { getShootMetadata } from "@/lib/photo-metadata";

interface ShootPageProps {
  params: Promise<{ captacao: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return photoShoots.map((shoot) => ({ captacao: shoot.slug }));
}

export async function generateMetadata({ params }: ShootPageProps) {
  const { captacao } = await params;
  return getShootMetadata("pt", captacao);
}

export default async function ShootPage({ params }: ShootPageProps) {
  const { captacao } = await params;
  const photoShoot = getShootBySlug(captacao);
  const next = getNextShoot(captacao);
  if (!photoShoot || !next) notFound();

  return <ShootView key={photoShoot.slug} shoot={photoShoot} next={{ slug: next.slug, title: next.title }} />;
}
