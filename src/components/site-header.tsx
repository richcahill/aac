import Link from "next/link";
import { Logo } from "./logo";
import { SiteMenu } from "./site-menu";

export const primaryNav = [
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "Partners", href: "/partners" },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

/*
 * From 1024px up: the logo 43px in from the left as Figma has it, and the
 * nav the same distance in from the right. Figma spreads the labels over
 * half the frame in a taller header; here they sit close together with
 * an even gap, and the header is only as tall as the logo needs.
 *
 * Below that the header is a bar with the logo and a "Menu" button; the
 * nav opens underneath it.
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
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex gap-[1.75rem] type-button whitespace-nowrap">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
