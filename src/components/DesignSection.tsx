"use client";

import AreaLink from "@/components/AreaLink";
import DesignShowcase from "@/components/DesignShowcase";
import IdentityFeature from "@/components/IdentityFeature";
import ValiaFeature from "@/components/ValiaFeature";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import { keepWhole } from "@/lib/typography";

export default function DesignSection() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].design;

  return (
    <section id="design" data-tone="light" aria-labelledby="design-title" className="bg-mesa text-black">
      <header className="bg-mata text-white">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,.7fr)] lg:items-end lg:gap-12 lg:px-12 lg:pb-14 lg:pt-28 xl:px-16">
          <h2 id="design-title" className="type-display text-[clamp(3.5rem,9vw,10rem)]">{copy.title}</h2>
          <p className="max-w-[46ch] text-pretty text-lg leading-relaxed lg:pb-2 lg:text-xl">{keepWhole(copy.description)}</p>
        </div>
      </header>
      <IdentityFeature />
      <ValiaFeature />
      <DesignShowcase />
      <AreaLink area="design" />
    </section>
  );
}
