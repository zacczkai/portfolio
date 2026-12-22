"use client";

import { useLanguage } from "@/context/LanguageContext";
import { uiCopy } from "@/data/ui-copy";
import { keepWhole } from "@/lib/typography";

const ROW = "grid gap-x-6 gap-y-1 border-t border-black/15 py-5 sm:grid-cols-[10rem_minmax(0,1fr)]";
const HEADING = "mb-4 text-2xl font-bold";

export default function About() {
  const { lang } = useLanguage();
  const copy = uiCopy[lang].about;

  return (
    <section id="sobre" data-tone="light" aria-labelledby="sobre-title" className="bg-white py-20 text-black sm:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)] lg:gap-16 lg:px-12 xl:px-16">
        <h2 id="sobre-title" className="type-display text-[clamp(3.5rem,7vw,7.5rem)] lg:sticky lg:top-24 lg:self-start">{copy.title}</h2>

        <div className="min-w-0 space-y-14">
          <div>
            <h3 className={HEADING}>{copy.experienceLabel}</h3>
            <ol>
              {copy.experiences.map((experience) => (
                <li key={`${experience.company}-${experience.period}`} className={ROW}>
                  <span className="text-sm tabular-nums text-black/60">{experience.period}</span>
                  <div>
                    <h4 className="text-xl font-semibold leading-tight">{keepWhole(experience.company)}</h4>
                    <p className="mt-1 text-base text-mata">{experience.role}</p>
                    <p className="mt-2 max-w-[62ch] text-pretty text-base leading-relaxed text-black/75">{experience.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className={HEADING}>{copy.educationLabel}</h3>
            <ul>
              {copy.education.map((education) => (
                <li key={education.institution} className={ROW}>
                  <span className="text-base font-semibold">{education.institution}</span>
                  <p className="text-pretty text-base leading-relaxed text-black/75">{education.course}, {education.status}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={HEADING}>{copy.skillsLabel}</h3>
            <dl>
              {copy.skills.map((skill) => (
                <div key={skill.category} className={ROW}>
                  <dt className="text-base font-semibold">{skill.category}</dt>
                  <dd className="m-0 max-w-[62ch] text-pretty text-base leading-relaxed text-black/75">{skill.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
