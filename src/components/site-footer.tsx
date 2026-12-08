import { Logo } from "./logo";

/** Footer band: logo on the left, staggered "sensing what's next" on the right. */
export function SiteFooter() {
  return (
    <footer className="flex h-footer items-center justify-between bg-footer px-gutter text-footer-ink">
      <Logo />
      <p className="flex flex-col font-mono text-[1.125rem] leading-[1.08] tracking-[0.05em]">
        <span>sensing</span>
        <span className="pl-[2.5em]">what’s</span>
        <span className="pl-[5em]">next</span>
      </p>
    </footer>
  );
}
