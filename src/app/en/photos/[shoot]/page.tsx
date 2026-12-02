import { notFound } from "next/navigation";
import ShootView from "@/components/photos/ShootView";
import { getNextShoot, getShootBySlug, photoShoots } from "@/data/photos";
import { getShootMetadata } from "@/lib/photo-metadata";

interface ShootPageProps {
  params: Promise<{ shoot: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return photoShoots.map((shoot) => ({ shoot: shoot.slug }));
}

export async function generateMetadata({ params }: ShootPageProps) {
  const { shoot } = await params;
  return getShootMetadata("en", shoot);
}

export default async function ShootPage({ params }: ShootPageProps) {
  const { shoot } = await params;
  const photoShoot = getShootBySlug(shoot);
  const next = getNextShoot(shoot);
  if (!photoShoot || !next) notFound();

  return <ShootView key={photoShoot.slug} shoot={photoShoot} next={{ slug: next.slug, title: next.title }} />;
}
