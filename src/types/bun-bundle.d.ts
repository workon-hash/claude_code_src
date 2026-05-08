// Local stub for the build-time `bun:bundle` virtual module so that the
// recovered source can be opened in an IDE without red squiggles.
//
// At runtime the official build replaces these calls inline (dead-code
// elimination based on feature flags). For source reading / static analysis
// only, treating `feature()` as `boolean` and `MACRO` as a loose record is
// sufficient.

declare module 'bun:bundle' {
  export function feature(flag: string): boolean;
}

declare const MACRO: Record<string, string>;
