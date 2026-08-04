import { cn } from "@/case-study/lib/utils";

type Props = {
  number: string;
  heading: string;
  className?: string;
};

export function SectionHeading({ number, heading, className }: Props) {
  return (
    <header
      className={cn(
        "flex max-w-3xl flex-col gap-2 border-b border-border-subtle pb-6",
        className,
      )}
    >
      <p className="text-lg font-light text-foreground-secondary">{number}</p>
      <h2 className="text-sm font-medium uppercase tracking-widest text-foreground-secondary">
        {heading}
      </h2>
    </header>
  );
}
