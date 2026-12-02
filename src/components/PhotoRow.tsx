import Image from "next/image";
import type { ImageAsset, Language } from "@/data/projects";

interface PhotoRowProps {
  images: readonly ImageAsset[];
  language: Language;
  priority?: boolean;
  phone?: "scroll";
}

/** Images side by side at one height. flex-grow follows each aspect ratio, so nothing is cropped. */
export default function PhotoRow({ images, language, priority = false, phone }: PhotoRowProps) {
  const ratios = images.map(({ size }) => (size ? size.width / size.height : 1));
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
  const stacksOnPhone = !phone && images.length > 2;
  const rowClass = phone === "scroll"
    ? "scrollbar-none max-sm:-mx-5 max-sm:snap-x max-sm:overflow-x-auto max-sm:px-5 max-sm:scroll-px-5"
    : stacksOnPhone ? "max-sm:flex-col" : "";
  const figureClass = phone === "scroll"
    ? "max-sm:w-[68vw] max-sm:shrink-0 max-sm:snap-start sm:basis-0"
    : stacksOnPhone ? "w-full sm:basis-0" : "basis-0";

  return (
    <div className={`flex items-start gap-3 sm:gap-4 lg:gap-6 ${rowClass}`}>
      {images.map((asset, index) => (
        <figure key={asset.src} className={`relative m-0 min-w-0 ${figureClass}`} style={{ flexGrow: ratios[index], aspectRatio: ratios[index] }}>
          <Image
            src={asset.src}
            alt={asset.alt[language]}
            fill
            priority={priority}
            quality={95}
            sizes={`(max-width: 639px) 100vw, ${Math.ceil((ratios[index] / total) * 100)}vw`}
            className="object-cover"
          />
        </figure>
      ))}
    </div>
  );
}
