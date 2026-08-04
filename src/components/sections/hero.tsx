export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="flex flex-col gap-4 text-center sm:text-left"
    >
      <h1
        id="hero-heading"
        className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
      >
        Landing
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        Секции выноси в <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800">src/components/sections/</code>
        . Блоки из Magic UI — через MCP.
      </p>
    </section>
  );
}
