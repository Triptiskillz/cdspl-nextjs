import type { CSSProperties } from "react";

/** `--i` index for the `.stagger` entrance animation. */
export const idx = (i: number) => ({ "--i": i }) as CSSProperties;
