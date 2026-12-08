# AAC Technologies

Next.js 16 (App Router, TypeScript) with Tailwind CSS v4.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`.

## Design system

Built from the AAC Figma board. The board is drawn at 2× a 1440px layout,
so every size in code is the Figma value halved.

- `src/styles/tokens.css`: ink colours, DM Sans / DM Mono, type scale,
  layout spacing, and one `type-*` class per Figma text style
  (`type-h1`, `type-body`, `type-label`, …).
- `src/styles/themes.css`: one palette per technology (acoustics, optics,
  haptics, thermal). Wrap a page in `data-theme="optics"` and `bg-surface`,
  `text-accent`, `bg-tile-1`, `bg-footer` and the rest switch with it.
- `src/components/`: site header and footer, tile, closing CTA, accordion,
  text link and circled arrow.
- `public/images/`: the logo and every photo and texture from the Figma
  frames, grouped by technology. Flips, rotations and blend modes from the
  design are applied in code, not baked into the files.
- `/design-system` renders all of the above, read straight from the
  stylesheets so it cannot drift.
