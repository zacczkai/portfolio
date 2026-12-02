"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import type { Language } from "@/data/projects";
import { saveLanguageChoice } from "@/hooks/useLanguageChoice";
import { switchLanguagePath } from "@/lib/routes";

const READING_LINE = 0.4;

function getCurrentSection() {
  const line = window.innerHeight * READING_LINE;
  const section = Array.from(document.querySelectorAll<HTMLElement>("main [data-tone][id]")).find((candidate) => {
    const { top, bottom } = candidate.getBoundingClientRect();
    return top <= line && bottom > line;
  });
  return section && section.id !== "inicio" ? `#${section.id}` : "";
}

type LanguageLinkProps = Omit<ComponentProps<"a">, "href" | "lang" | "hrefLang" | "onClick"> & { language: Language };

/** Same page in another language. Each language has its own document, so this is a full page load. */
export default function LanguageLink({ language, ...props }: LanguageLinkProps) {
  const pathname = usePathname();
  const href = switchLanguagePath(pathname, language);

  const follow = (event: MouseEvent<HTMLAnchorElement>) => {
    saveLanguageChoice(language);
    if (href === pathname) event.preventDefault();
    else event.currentTarget.href = `${href}${window.location.search}${getCurrentSection()}`;
  };

  return <a {...props} href={href} hrefLang={language} lang={language} onClick={follow} />;
}
