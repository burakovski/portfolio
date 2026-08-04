export type Locale = "ru" | "en";

export type Localized<T> = { readonly ru: T; readonly en: T };

export function t<T>(locale: Locale, dict: Localized<T>): T {
  return dict[locale];
}

/** Widen string literals so RU/EN `as const` objects share one Localized type. */
export type DeepStringify<T> = T extends string
  ? string
  : T extends readonly [infer F, ...infer R]
    ? readonly [DeepStringify<F>, ...{ [K in keyof R]: DeepStringify<R[K]> }]
    : T extends readonly (infer U)[]
      ? ReadonlyArray<DeepStringify<U>>
      : T extends object
        ? { readonly [K in keyof T]: DeepStringify<T[K]> }
        : T;
