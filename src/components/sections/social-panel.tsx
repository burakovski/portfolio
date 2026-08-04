import { impactStatement, site } from "@/content/site";
import { SocialHeadlineDistort } from "@/components/social-headline-distort";

const social = [
  { label: "Telegram", href: site.telegram, external: true, icon: "↗" },
  { label: "LinkedIn", href: site.linkedin, external: true, icon: "↗" },
  {
    label: "Сохранить CV",
    href: site.cvRu,
    download: true,
    icon: "↗",
  },
  {
    label: "Написать на почту",
    href: `mailto:${site.email}`,
    icon: "↗",
  },
] as const;

export function SocialPanel() {
  return (
    <section id="social" className="panel noise bg-ink text-snow">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 content-center gap-12 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="md:col-span-6">
          <p className="eyebrow mb-4">V · Контакты</p>
          <SocialHeadlineDistort className="mega text-[clamp(2rem,5.5vw,4.5rem)]">
            {impactStatement.lines.map((line) => (
              <span
                key={line.text}
                className={
                  line.accent ? "accent mr-3 inline-block" : "mr-3 inline-block"
                }
              >
                {line.text}
              </span>
            ))}
          </SocialHeadlineDistort>
        </div>
        <div className="md:col-span-6">
          <p className="mb-6 text-sm text-snow/70">
            Соцсети и резюме — для рекрутера и hiring manager. Основной контакт —
            Telegram
          </p>
          <ul className="space-y-0">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...("download" in item && item.download
                    ? { download: true }
                    : {})}
                  {...("external" in item && item.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center justify-between border-b border-line py-3"
                >
                  <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                    {item.label}
                  </span>
                  <span className="text-accent">{item.icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
