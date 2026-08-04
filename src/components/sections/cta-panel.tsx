import Image from "next/image";
import { ContactHeadlineDistort } from "@/components/contact-headline-distort";
import { site } from "@/content/site";

export function CtaPanel() {
  return (
    <section id="contact" className="panel noise relative bg-ink text-snow">
      <div className="absolute inset-0 opacity-35">
        <Image
          src="/media/placeholders/texture-dark-grain.png"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative z-[2] flex min-h-dvh flex-col items-center justify-center px-4 py-24 text-center md:px-8">
        <p className="eyebrow mb-6">VI · Обсудим?</p>
        <ContactHeadlineDistort className="mega flex w-full max-w-5xl flex-col items-center text-center text-[clamp(2.4rem,8vw,6.5rem)]">
          <span>Открыт к</span>
          <span className="accent">предложениям</span>
        </ContactHeadlineDistort>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-snow/75">
          Открыт к ролям Product UX/UI Designer. Расскажите о вакансии — отвечу,
          подхожу ли, в Telegram или на почту
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="btn-cta"
          >
            Telegram · @{site.telegram.split("/").pop()}
          </a>
          <a href={`mailto:${site.email}`} className="btn-ghost text-snow">
            {site.email}
          </a>
        </div>
        <p className="mt-16 text-[0.62rem] tracking-[0.18em] uppercase text-mute">
          © {new Date().getFullYear()} {site.nameEn}
        </p>
      </div>
    </section>
  );
}
