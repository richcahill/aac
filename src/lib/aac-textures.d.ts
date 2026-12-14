/* Types for aac-textures.js, which is kept exactly as it was delivered. */
export type TextureName = "acoustics" | "optics" | "thermal" | "haptics";

export type TextureOptions = {
  /** Multiplies the animation speed. Default 1. */
  speed?: number;
  /** Fades the texture toward `base`. 1 is full strength. Default 0.8. */
  opacity?: number;
  /** [r, g, b] in 0..1. Defaults to the texture's card colour. */
  base?: [number, number, number];
  /** Caps the render resolution. Default 2. */
  maxDpr?: number;
  /** Starting point of the animation, in seconds. Default 8. */
  time?: number;
};

export type MountedTexture = {
  play(): void;
  pause(): void;
  destroy(): void;
  supported?: boolean;
};

export const textureNames: TextureName[];

export function mountTexture(
  canvas: HTMLCanvasElement,
  name: TextureName,
  options?: TextureOptions,
): MountedTexture;
