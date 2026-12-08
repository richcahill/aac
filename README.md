# AAC

Next.js (App Router, TypeScript) with Tailwind CSS v4.

```bash
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint`.

## Design system

- `src/styles/tokens.css` holds the design tokens in a Tailwind `@theme` block.
  Each token becomes a utility class (`--color-accent` gives `bg-accent`,
  `text-accent`, and so on).
- `/design-system` lists every token straight from that file, so it cannot
  drift from the stylesheet.

The token values are currently placeholders, not the values from the Figma file.
