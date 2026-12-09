"use client";

import { ImageDithering } from "@paper-design/shaders-react";
import type { PaperShaderElement } from "@paper-design/shaders";
import { useEffect, useRef, useState } from "react";

/**
 * An image redrawn as an ordered dither, using the ImageDithering filter
 * from Paper Shaders: the picture keeps its own colours and its tones are
 * stepped down on a fixed pixel grid.
 *
 * With `drift` the picture slides slowly underneath that grid, so the dots
 * shimmer along its edges. Drift stops for reduced motion and while the
 * image is off screen. Nothing is drawn until the image has loaded, so
 * whatever sits underneath shows in the meantime (and for good where WebGL
 * is missing).
 */
export function DitheredImage({
  src,
  size = 2,
  steps = 4,
  type = "8x8",
  drift = 0,
  className = "",
}: {
  src: string;
  /** Dither grid cell, in CSS pixels. */
  size?: number;
  /** Tones the image is stepped to: more is softer. */
  steps?: number;
  /** Dither pattern: Bayer grids from coarse to fine, or random grain. */
  type?: "random" | "2x2" | "4x4" | "8x8";
  /** How far the picture wanders under the grid, as a share of its size. */
  drift?: number;
  className?: string;
}) {
  const image = useImage(src);
  const mount = useRef<PaperShaderElement>(null);
  useDrift(mount, image ? drift : 0);

  if (!image) return null;

  return (
    <ImageDithering
      ref={mount}
      aria-hidden
      className={`absolute inset-0 ${className}`}
      image={image}
      originalColors
      type={type}
      size={size}
      colorSteps={steps}
      fit="cover"
      // Slightly oversized, so the drift never shows the picture's edge.
      scale={1 + 2.5 * drift}
    />
  );
}

/** Loads an image for use as a texture, resolving relative paths first. */
function useImage(src: string) {
  const [image, setImage] = useState<HTMLImageElement>();

  useEffect(() => {
    let stale = false;
    const element = new Image();
    element.crossOrigin = "anonymous";
    element.onload = () => {
      if (!stale) setImage(element);
    };
    element.src = new URL(src, document.baseURI).href;
    return () => {
      stale = true;
    };
  }, [src]);

  return image;
}

/** Moves the picture on a slow loop by nudging the filter's offsets. */
function useDrift(
  mount: React.RefObject<PaperShaderElement | null>,
  drift: number,
) {
  useEffect(() => {
    const element = mount.current;
    if (!element || drift === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const tick = (now: number) => {
      const t = now / 1000;
      element.paperShaderMount?.setUniforms({
        u_offsetX: drift * Math.sin(0.23 * t),
        u_offsetY: drift * Math.cos(0.17 * t),
      });
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry?.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [mount, drift]);
}
