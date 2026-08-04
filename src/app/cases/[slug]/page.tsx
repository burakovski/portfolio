import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseHero } from "@/components/case-hero";
import { EldoradoCaseBody } from "@/components/cases/eldorado-case-body";
import { OnticoCaseBody } from "@/components/cases/ontico-case-body";
import { caseDetails } from "@/content/case-details";
import { cases, getCase } from "@/content/cases-data";
import { eldoradoStory } from "@/content/cases/eldorado-story";
import { onticoStory } from "@/content/cases/onticogpt-story";
import { caseCoverChrome } from "@/content/showcase-cases";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ enter?: string }>;
};

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) return { title: "Case" };
  return {
    title: `${item.title} — ${item.client}`,
    description: item.summary,
  };
}

export default async function CasePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { enter } = await searchParams;
  const item = getCase(slug);
  const detail = caseDetails[slug];
  const chrome = caseCoverChrome(slug);
  if (!item || !detail || !chrome) notFound();

  const enterFromCover = enter === "1";

  const idx = cases.findIndex((c) => c.slug === slug);
  const prev = cases[(idx - 1 + cases.length) % cases.length]!;
  const next = cases[(idx + 1) % cases.length]!;

  return (
    <main className="bg-ink text-snow">
      <CaseHero
        slug={slug}
        cover={chrome.cover}
        coverTitle={chrome.coverTitle}
        coverHeadline={chrome.coverHeadline}
        summary={chrome.summary}
        client={chrome.client}
        role={chrome.role}
        categoryLabel={chrome.categoryLabel}
        domain={chrome.domain}
        logo={chrome.logo}
        logoClassName={chrome.logoClassName}
        enterFromCover={enterFromCover}
        resultBrief={
          slug === "onticogpt"
            ? onticoStory.heroResult
            : slug === "eldorado"
              ? eldoradoStory.heroResult
              : undefined
        }
      />

      {slug === "onticogpt" ? (
        <OnticoCaseBody
          prev={{ slug: prev.slug, title: prev.title }}
          next={{ slug: next.slug, title: next.title }}
        />
      ) : slug === "eldorado" ? (
        <EldoradoCaseBody
          prev={{ slug: prev.slug, title: prev.title }}
          next={{ slug: next.slug, title: next.title }}
        />
      ) : (
        <article className="mx-auto max-w-5xl px-4 pb-24 pt-16 md:px-8">
          {item.metrics ? (
            <div className="mt-8 grid grid-cols-2 gap-4 border border-line p-5 md:grid-cols-3">
              {item.metrics.map((m) => (
                <div key={m.label}>
                  <p className="font-display text-3xl font-extrabold text-accent">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[0.65rem] tracking-[0.14em] uppercase text-mute">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <Section title="Мой вклад">
            <List items={detail.contribution} />
          </Section>
          <Section title="Проблема">
            <List items={detail.problem} />
          </Section>
          <Section title="Задача">
            <List items={detail.goal} />
          </Section>
          {detail.hypotheses ? (
            <Section title="Гипотезы">
              <List items={detail.hypotheses} />
            </Section>
          ) : null}
          {detail.successMetrics ? (
            <Section title="Метрики успеха">
              <List items={detail.successMetrics} />
            </Section>
          ) : null}
          {detail.research ? (
            <Section title="Исследования">
              <List items={detail.research} />
            </Section>
          ) : null}
          {detail.iterations?.map((it) => (
            <Section key={it.title} title={it.title}>
              <p className="mb-3 text-sm text-snow/70">{it.goal}</p>
              <List items={it.points} />
            </Section>
          ))}
          <Section title="Результаты">
            <List items={detail.results} />
          </Section>
          {detail.quote ? (
            <blockquote className="mt-12 border-l-4 border-accent bg-white/[0.03] p-6 text-sm leading-relaxed text-snow/80 italic">
              “{detail.quote.text}”
              <footer className="mt-4 not-italic text-snow">
                <span className="font-semibold">{detail.quote.author}</span>
                <span className="text-mute"> · {detail.quote.role}</span>
              </footer>
            </blockquote>
          ) : null}

          <nav className="mt-16 grid gap-4 border-t border-line pt-8 md:grid-cols-2">
            <Link
              href={`/cases/${prev.slug}`}
              className="group border border-line p-4"
            >
              <p className="text-[0.62rem] tracking-[0.16em] uppercase text-mute">
                ← Prev
              </p>
              <p className="mt-1 font-display text-xl font-extrabold uppercase group-hover:text-accent">
                {prev.title}
              </p>
            </Link>
            <Link
              href={`/cases/${next.slug}`}
              className="group border border-line p-4 md:text-right"
            >
              <p className="text-[0.62rem] tracking-[0.16em] uppercase text-mute">
                Next →
              </p>
              <p className="mt-1 font-display text-xl font-extrabold uppercase group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          </nav>
        </article>
      )}
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-0">
      {items.map((item) => (
        <li
          key={item}
          className="border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-snow/80"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
