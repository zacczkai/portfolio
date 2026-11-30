import type { Metadata } from "next";
import PhotosIndex from "@/components/photos/PhotosIndex";
import { loosePhotos, photoShoots } from "@/data/photos";
import { getCloudinaryPhotoUrl } from "@/lib/cloudinary";

const title = "Fotografia | Enzo Guerreiro";
const description = "Portfólio de fotografia de Enzo Guerreiro: coleções, marcas, retratos e celebrações.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/fotos" },
  openGraph: {
    title,
    description,
    url: "/fotos",
    type: "website",
    images: [{ url: getCloudinaryPhotoUrl(photoShoots[0].cover.src, 1600), alt: photoShoots[0].cover.alt.pt }],
  },
};

export default function PhotosPage() {
  return <PhotosIndex shoots={photoShoots} loosePhotos={loosePhotos} />;
}
