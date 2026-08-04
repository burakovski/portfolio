import Link from "next/link";
import { HeroMega } from "@/components/hero-mega";
import { HeroPhotoDistort } from "@/components/hero-photo-distort";
import { PhotoFrame } from "@/components/photo-frame";
import { hero } from "@/content/site";

export function HeroPanel() {
  return (
    <section
      id="hero"
      className="panel noise bg-ink text-snow"
      style={{
        height: "100dvh",
        minHeight: "100dvh",
        maxHeight: "100dvh",
        overflow: "hidden",
      }}
    >
      {/* MEET — центр по X; низ касается PRODUCT */}
      <p
        data-hero-meet
        aria-hidden
        className="ghost-type pointer-events-none absolute left-1/2 z-[1] -translate-x-1/2 text-center"
      >
        MEET
      </p>

      <div className="relative z-[2] flex h-full flex-col px-4 pt-24 md:px-8 lg:px-10 lg:pt-28">
        <div className="relative flex min-h-0 flex-1 flex-col justify-center gap-6">
          {/* Фото: высота = mega × 1.4 */}
          <div
            data-hero-photo
            className="pointer-events-auto absolute top-1/2 right-0 z-0 -translate-y-1/2"
          >
            <HeroPhotoDistort className="h-full w-full">
              <PhotoFrame
                src="/ava/ava-2.png"
                alt="Сергей Бураковский"
                fit="contain"
                position="right"
                className="h-full w-full"
                priority
              />
            </HeroPhotoDistort>
          </div>

          <HeroMega />
        </div>

        <div className="pointer-events-auto relative z-10 mt-auto shrink-0 border-t border-line py-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {hero.roles.map((role) => (
              <span
                key={role}
                className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-snow/60"
              >
                {role}
              </span>
            ))}
            <Link
              href="/#cases"
              className="link-accent ml-auto text-[0.68rem] font-semibold tracking-[0.16em] uppercase"
            >
              К кейсам →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
