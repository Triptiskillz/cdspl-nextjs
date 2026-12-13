import type { CSSProperties } from "react";

/** Stagger delay for `.animate-in` elements: style={delay(120)} */
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
