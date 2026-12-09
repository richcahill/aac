"use client";

import { ShaderMount } from "@paper-design/shaders-react";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

/*
 * Slow flow and a soft ordered dither over an image, drawn with the Paper
 * Shaders runtime (it owns the canvas, sizing, pixel ratio and frame loop;
 * the fragment shader below is ours, since Paper's own image filters either
 * move or dither but not both).
 *
 * The image is sampled through a slowly drifting noise field, so the
 * texture moves like liquid, then each channel is stepped down to a few
 * levels on an 8x8 Bayer grid. `softness` mixes the untouched image back
 * over the stepped one, which is what keeps the grid quiet.
 */
const fragmentShader = `#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform sampler2D u_image;
uniform float u_imageAspectRatio;
uniform float u_stretch;
uniform float u_flow;
uniform float u_flowScale;
uniform float u_pxSize;
uniform float u_steps;
uniform float u_softness;

out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2. + a.y * a.y * .75);
}
float bayer4(vec2 a) { return bayer2(.5 * a) * .25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(.5 * a) * .25 + bayer2(a); }

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  uv.y = 1. - uv.y;
  float boxRatio = u_resolution.x / u_resolution.y;

  // The noise field, in box space so it keeps its shape on any card.
  vec2 p = (uv - .5) * vec2(boxRatio, 1.) * u_flowScale;
  float t = .12 * u_time;
  vec2 warp = vec2(snoise(p + vec2(0., t)), snoise(p + vec2(5.2, 1.7 - t)));
  vec2 q = 1.9 * p;
  warp += .3 * vec2(snoise(q + vec2(t, 3.1)), snoise(q - vec2(8.3, t)));

  // Cover the box unless the image is meant to be stretched over it.
  if (u_stretch < .5) {
    if (boxRatio > u_imageAspectRatio) {
      uv.y = (uv.y - .5) * u_imageAspectRatio / boxRatio + .5;
    } else {
      uv.x = (uv.x - .5) * boxRatio / u_imageAspectRatio + .5;
    }
  }
  // Pull in slightly so the drift never samples past the image's edge.
  uv = (uv - .5) * (1. - 3. * u_flow) + .5;
  uv = clamp(uv + u_flow * warp, 0., 1.);

  vec4 image = texture(u_image, uv);

  vec2 cell = gl_FragCoord.xy / max(1., u_pxSize * u_pixelRatio);
  float levels = max(1., u_steps - 1.);
  vec3 stepped = floor(image.rgb * levels + bayer8(cell)) / levels;

  fragColor = vec4(mix(stepped, image.rgb, u_softness), image.a);
}
`;

const reducedMotion = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export function DitherFlow({
  src,
  fit = "cover",
  flow = 0.03,
  flowScale = 1,
  speed = 1,
  size = 2,
  steps = 6,
  softness = 0.5,
  className = "",
}: {
  src: string;
  /** "fill" stretches the image over the box, as object-fill does. */
  fit?: "cover" | "fill";
  /** How far the image drifts, as a share of its size. */
  flow?: number;
  /** Size of the drifting shapes: higher is finer. */
  flowScale?: number;
  /** 1 is the default slow drift; 0 holds it still. */
  speed?: number;
  /** Dither grid cell, in CSS pixels. */
  size?: number;
  /** Levels each colour channel is stepped to. */
  steps?: number;
  /** 0 is a hard dither, 1 leaves the image untouched. */
  softness?: number;
  className?: string;
}) {
  const image = useImage(src);
  const still = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );

  const uniforms = useMemo(
    () => ({
      u_image: image,
      u_stretch: fit === "fill" ? 1 : 0,
      u_flow: flow,
      u_flowScale: flowScale,
      u_pxSize: size,
      u_steps: steps,
      u_softness: softness,
    }),
    [image, fit, flow, flowScale, size, steps, softness],
  );

  // Nothing is drawn until the image is in: the plain image underneath
  // stays visible, and stays for good where WebGL is unavailable.
  if (!image) return null;

  return (
    <ShaderMount
      aria-hidden
      className={`absolute inset-0 ${className}`}
      fragmentShader={fragmentShader}
      uniforms={uniforms}
      speed={still ? 0 : speed}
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
