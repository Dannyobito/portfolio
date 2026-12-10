/*
 * Site-wide flourishes, triggered from anywhere (palette, keyboard, buttons)
 * and performed by overlays mounted once in the root layout.
 */
export const SHADOW_CLONE_EVENT = "obito:kage-bunshin";
export const FLYING_RAIJIN_EVENT = "obito:flying-raijin";

export function castShadowClones() {
  window.dispatchEvent(new Event(SHADOW_CLONE_EVENT));
}

/** Minato throws a kunai: it streaks across the screen and the page flashes. */
export function flyingRaijin() {
  window.dispatchEvent(new Event(FLYING_RAIJIN_EVENT));
}
