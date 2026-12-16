import Link from "next/link";
import { Logo } from "./logo";
import { primaryNav } from "@/lib/navigation";
import { SiteMenu } from "./site-menu";
import { SiteNav } from "./site-nav";

/*
 * From 1024px up: the logo 43px in from the left as Figma has it, and the
 * nav the same distance in from the right. Figma spreads the labels over
 * half the frame in a taller header; here they sit close together with
 * an even gap, and the header is only as tall as the logo needs.
 *
 * Solutions, Technologies and Sub-brands open a band of direct links
 * under the header, the full width of the window.
 *
 * Below that the header is a bar with the logo and a "Menu" button; the
 * nav opens underneath it, with the same links folded under each label.
 */
export function SiteHeader({
  className = "",
}: {
  /** Extra classes, e.g. a text colour for a header laid over a photo. */
  className?: string;
}) {
  return (
    <header
      className={`relative grid grid-cols-[1fr_auto] items-center px-inset text-ink-strong lg:flex lg:h-header lg:justify-between lg:px-[2.7025rem] ${className}`}
    >
      <Link
        href="/"
        aria-label="AAC Technologies home"
        className="flex h-header w-fit items-center"
      >
        <Logo className="w-[7.5rem] lg:w-[10.56rem]" />
      </Link>
      <SiteMenu items={primaryNav} />
      <SiteNav items={primaryNav} band />
    </header>
  );
}
