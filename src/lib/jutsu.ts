/*
 * Site-wide flourishes, triggered from anywhere (palette, keyboard, buttons)
 * and performed by overlays mounted once in the root layout.
 */
export const SHADOW_CLONE_EVENT = "obito:kage-bunshin";
export const YIP_YIP_EVENT = "obito:yip-yip";

export function castShadowClones() {
  window.dispatchEvent(new Event(SHADOW_CLONE_EVENT));
}

/** Appa takes off: the sky bison crosses the top of the screen. */
export function yipYip() {
  window.dispatchEvent(new Event(YIP_YIP_EVENT));
}
