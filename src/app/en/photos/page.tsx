import PhotosIndex from "@/components/photos/PhotosIndex";
import { loosePhotos, photoShoots } from "@/data/photos";
import { getPhotosMetadata } from "@/lib/photo-metadata";

export const metadata = getPhotosMetadata("en");

export default function PhotosPage() {
  return <PhotosIndex shoots={photoShoots} loosePhotos={loosePhotos} />;
}
