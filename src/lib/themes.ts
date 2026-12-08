/** The technology themes defined in src/styles/themes.css. */
export const themeNames = [
  "acoustics",
  "optics",
  "haptics",
  "thermal",
] as const;
export type ThemeName = (typeof themeNames)[number];
