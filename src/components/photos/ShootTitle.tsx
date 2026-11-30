import type { PhotoShoot } from "@/data/photos";
import type { Language } from "@/data/projects";

interface ShootTitleProps {
  shoot: Pick<PhotoShoot, "title" | "credit">;
  language: Language;
}

/** Title of a shoot, with the credited profile as a link. Never use it inside another link. */
export default function ShootTitle({ shoot, language }: ShootTitleProps) {
  const title = shoot.title[language];
  if (!shoot.credit) return title;
  const { handle, url } = shoot.credit;
  const [before, after] = title.split(handle);

  return (
    <>
      {before}
      <a className="fotos-credit" href={url} target="_blank" rel="noopener noreferrer">{handle}</a>
      {after}
    </>
  );
}
