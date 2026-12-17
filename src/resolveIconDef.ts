const reportedNames = new Set<string>();

interface HasPaths {
  paths: readonly unknown[];
}

/** Writes one console warning in development builds; silent in production. */
export function warnInDev(message: string): void {
  if (process.env.NODE_ENV === 'production') return;
  globalThis.console.warn(message);
}

/** The registry entry for `name`, or undefined (reported once per name) when it is missing or has no paths. */
export function resolveIconDef<T extends HasPaths>(
  registry: Readonly<Record<string, T>>,
  name: string,
  report: (message: string) => void,
): T | undefined {
  const def = Object.prototype.hasOwnProperty.call(registry, name) ? registry[name] : undefined;
  if (def !== undefined && Array.isArray(def.paths)) return def;
  if (!reportedNames.has(name)) {
    reportedNames.add(name);
    report(`[@dloizides/ui-icons] Unknown icon "${name}"; rendering nothing.`);
  }
  return undefined;
}
