import { getShootBySlug, type Photo, type PhotoShoot } from "@/data/photos";

export interface TeaserPhoto {
  slug: string;
  title: PhotoShoot["title"];
  photo: Photo;
}

/** One photo for each kind of work named in the teaser: fashion, brands, portraits and events. */
const SELECTION = [
  ["colecao-nova-sita", "fundo_azul_1"],
  ["cafe", "iced_latte_1"],
  ["modelos", "3_juntas_1"],
  ["marca-sita", "roupas_sita_outdoor_3"],
] as const;

/** Called on the server, so the home sends the browser these photos and not the whole catalog. */
export function getTeaserPhotos(): TeaserPhoto[] {
  return SELECTION.map(([slug, id]) => {
    const shoot = getShootBySlug(slug);
    const photo = shoot?.photos.find((candidate) => candidate.id === id);
    if (!shoot || !photo) throw new Error(`A foto ${id} de ${slug} não existe. Ajuste a seleção da home.`);
    return { slug, title: shoot.title, photo };
  });
}
