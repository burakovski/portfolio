import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  tone?: "bw" | "color";
  fit?: "cover" | "contain";
  position?: "top" | "right" | "top-right";
  priority?: boolean;
};

export function PhotoFrame({
  src,
  alt,
  label,
  className,
  tone = "bw",
  fit = "cover",
  position = "top",
  priority,
}: Props) {
  const objectPos =
    position === "right"
      ? "object-right"
      : position === "top-right"
        ? "object-right-top"
        : "object-top";

  return (
    <div
      className={cn("photo-frame", className)}
      data-tone={tone}
      data-fit={fit}
      data-pos={position}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 899px) 62vw, 42vw"
        className={cn(
          fit === "contain" ? "object-contain" : "object-cover",
          objectPos,
        )}
      />
      {label ? <span className="photo-label">{label}</span> : null}
    </div>
  );
}
