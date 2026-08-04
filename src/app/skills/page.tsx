import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { languages, skillGroups } from "@/content/skills";

export const metadata = {
  title: "Знания и навыки — Siarhei Burakouski",
};

export default function SkillsPage() {
  let n = 0;

  return (
    <main className="bg-ink text-snow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="eyebrow">
          <Link href="/about" className="crumb-link">
            Обо мне
          </Link>
          {" · "}
          Навыки
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          Знания и <span className="accent">навыки</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-snow/70">
          Компетенции на стыке продуктового дизайна, AI-интерфейсов и
          лидирования команд — от исследования до релиза
        </p>

        <div className="mt-12 space-y-10">
          {skillGroups.map((group) => (
            <section key={group.title}>
              <h2 className="font-display text-sm font-extrabold tracking-[0.14em] uppercase text-accent">
                {group.title}
              </h2>
              <ol className="mt-4 space-y-0">
                {group.items.map((skill) => {
                  n += 1;
                  return (
                    <li
                      key={skill}
                      className="flex gap-4 border-b border-line pb-4"
                    >
                      <span className="font-display text-accent">
                        {String(n).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-snow/85">
                        {skill}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>

        <div className="mt-10 border border-line p-5">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            Языки
          </p>
          {languages.map((l) => (
            <p
              key={l.name}
              className="mt-2 font-display text-xl font-extrabold uppercase"
            >
              {l.name} · {l.level}
            </p>
          ))}
        </div>

        <AboutSectionNav current="skills" />
      </div>
    </main>
  );
}
