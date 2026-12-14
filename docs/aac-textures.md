# AAC animated textures

Four animated background textures for the AAC technology cards: `acoustics`, `optics`, `thermal`, `haptics`.
Each one is drawn live by a WebGL fragment shader. No images, no dependencies, any size.

## Files

- `aac-textures.js`: the textures. One ES module, exports `mountTexture` and `textureNames`.
- `AacTexture.tsx`: a small React client component that wraps it (for Next.js).
- `demo.html`: the standalone demo page with all four cards. It has its own inlined copy of the module.
- `tiles/`: the four product tile images used on top of the textures in the demo (exported from Figma).

## Usage

Plain JS:

```js
import { mountTexture } from './aac-textures.js'

const tex = mountTexture(document.querySelector('canvas'), 'thermal', { speed: 1, opacity: 0.8 })
tex.pause()
tex.play()
tex.destroy()
```

React / Next.js (the parent needs a size and `position: relative`):

```tsx
<div style={{ position: 'relative', aspectRatio: '898 / 902' }}>
  <AacTexture name="haptics" />
</div>
```

## Options

| Option    | Default          | What it does |
|-----------|------------------|--------------|
| `speed`   | `1`              | Multiplies the animation speed. |
| `opacity` | `0.8`            | Fades the texture toward `base` for a softer look. `1` is full strength. |
| `base`    | card colour      | `[r, g, b]` in 0..1. Defaults per texture: acoustics `#ede8da`, optics `#d9e1e6`, thermal `#e4c7a4`, haptics `#dcdedc`. |
| `maxDpr`  | `2`              | Caps the render resolution. Lower it (for example `1.5`) if frame rate is a problem. |
| `time`    | `8`              | Starting point of the animation, in seconds. |

## Behaviour

- Fills the canvas at any size or shape. The texture is square and crops to cover, it never stretches.
- Pauses itself when off screen or when the tab is hidden.
- Shows a still frame when the visitor has reduced motion turned on.
- If WebGL is unavailable, `mountTexture` returns an object with `supported: false` and does nothing, so give the canvas parent a background colour as a fallback.

## Notes for the build

- The Haptics product tile sits over the texture with `mix-blend-mode: multiply`, as in the Figma file, so the prints show through the steel.
- Tile position in the Figma cards: left 23.05%, top about 24%, width 54% of the square media area.
- Thermal is the heaviest shader. If a page shows many cards at once on low-power devices, lower `maxDpr` first.
- Not yet tested: the React wrapper inside a real Next.js project, and frame rate on real GPUs (it was developed against a software renderer).
- The Thermal and Haptics card descriptions in Figma are placeholders (Thermal repeats the Optics text).
