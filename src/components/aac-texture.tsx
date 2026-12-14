"use client";

import { useEffect, useRef } from "react";
import { mountTexture, type TextureName } from "@/lib/aac-textures.js";

/**
 * An animated technology texture, drawn live by a WebGL shader (see
 * docs/aac-textures.md). It fills its parent, which needs a size, `relative`
 * and a background colour: that colour is what shows without WebGL. The
 * texture has no mouse interaction, pauses off screen and holds a still
 * frame for visitors who ask for reduced motion.
 */
export function AacTexture({
  name,
  speed = 1,
  opacity = 0.8,
  maxDpr,
  className = "",
}: {
  name: TextureName;
  speed?: number;
  /** How strongly the texture prints over its base colour. */
  opacity?: number;
  /** Render resolution cap; lower it if frame rate suffers. */
  maxDpr?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const texture = mountTexture(ref.current, name, {
      speed,
      opacity,
      ...(maxDpr ? { maxDpr } : {}),
    });
    return () => texture.destroy();
  }, [name, speed, opacity, maxDpr]);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`absolute inset-0 block size-full ${className}`}
    />
  );
}

/**
 * The same texture as a quiet wash behind a heading: printed onto the page
 * at part strength, so it tints the page's own colour rather than covering
 * it. Position and size it with `className`.
 */
export function TextureWash({
  name,
  className = "",
  style,
}: {
  name: TextureName;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute opacity-55 mix-blend-multiply ${className}`}
      style={style}
    >
      <AacTexture name={name} speed={0.6} opacity={0.5} maxDpr={1.5} />
    </div>
  );
}
