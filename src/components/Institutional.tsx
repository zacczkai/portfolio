"use client";

import DesignShowcase from "@/components/DesignShowcase";
import IdentityFeature from "@/components/IdentityFeature";
import InstitutionalMotion from "@/components/InstitutionalMotion";
import PrintShowcase from "@/components/PrintShowcase";
import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";

export default function Institutional() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].institutional;

  return (
    <section id="institucional" data-tone="light" aria-labelledby="institucional-title" className="bg-mesa text-black">
      <header className="bg-mata text-white">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-5 pb-14 pt-28 sm:px-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,.7fr)] lg:items-end lg:gap-12 lg:px-12 lg:pb-20 lg:pt-36 xl:px-16">
          <h2 id="institucional-title" className="type-display max-w-[12ch] text-balance text-[clamp(3.5rem,9vw,10rem)]">{copy.title}</h2>
          <p className="max-w-[46ch] text-pretty text-lg leading-relaxed lg:pb-2 lg:text-xl">{copy.description}</p>
        </div>
      </header>
      <IdentityFeature />
      <div className="border-t border-black/15">
        <InstitutionalMotion />
      </div>
      <DesignShowcase />
      <PrintShowcase />
    </section>
  );
}
