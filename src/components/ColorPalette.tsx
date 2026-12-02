import type { Language } from "@/data/projects";

interface ColorPaletteProps {
  groups: readonly { label: Record<Language, string>; colors: readonly string[] }[];
  language: Language;
}

export default function ColorPalette({ groups, language }: ColorPaletteProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))] lg:gap-6">
      {groups.map(({ label, colors }) => (
        <section key={label.pt}>
          <h3 className="text-base text-projetor/75">{label[language]}</h3>
          <ul className="mt-3 grid auto-cols-fr grid-flow-col">
            {colors.map((color) => (
              <li key={color} className="min-w-0">
                <span className="block h-28 sm:h-40" style={{ backgroundColor: color }} />
                <span className="mt-2 block text-[0.6875rem] tabular-nums text-projetor/75 sm:text-sm">{color}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
