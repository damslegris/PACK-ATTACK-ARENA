/** Injected into the executable by scripts/build.mjs. Never inferred from the
 * current page, the gallery, a server response, or the working branch name. */
export interface BuildIdentity {
  readonly production: string;
  readonly sourceRevision: string;
}
declare const __PACK_BUILD__: BuildIdentity;
export const BUILD: BuildIdentity = Object.freeze(__PACK_BUILD__);
