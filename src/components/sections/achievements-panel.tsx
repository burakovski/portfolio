import Link from "next/link";
import { PhotoFrame } from "@/components/photo-frame";
import { achievements } from "@/content/achievements";

export function AchievementsPanel() {
  return (
    <section id="achievements" className="panel relative overflow-hidden bg-paper text-ink">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 gap-8 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="md:col-span-5">
          <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-accent">
            IV · Достижения
          </p>
          <h2 className="mega text-[clamp(2.4rem,6vw,4.8rem)] text-ink">
            Достижения
          </h2>
          <p
            aria-hidden
            className="mt-6 font-display text-[clamp(3rem,12vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-transparent"
            style={{ WebkitTextStroke: "1px rgba(5,5,5,0.18)" }}
          >
            Proof
          </p>
          <div className="mt-6 max-w-md">
            <PhotoFrame
              src="/media/placeholders/portrait-color-action-2.png"
              alt="Style reference: color action photo"
              tone="color"
              className="aspect-[4/3] w-full"
            />
          </div>
        </div>

        <div className="grid content-center gap-4 md:col-span-7">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="border border-line-dark bg-paper-deep/40 p-5"
            >
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.62rem] font-bold tracking-[0.16em] uppercase text-accent">
                {item.eyebrow}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
              <div className="mt-3 flex flex-wrap gap-4">
                {item.links.map((l) =>
                  l.href.startsWith("http") ? (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.65rem] font-bold tracking-[0.14em] uppercase text-ink underline decoration-accent underline-offset-4"
                    >
                      {l.label} ↗
                    </a>
                  ) : (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="text-[0.65rem] font-bold tracking-[0.14em] uppercase text-ink underline decoration-accent underline-offset-4"
                    >
                      {l.label} ↗
                    </Link>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
