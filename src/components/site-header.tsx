import Link from "next/link";
import { Logo } from "./logo";
import { SiteMenu } from "./site-menu";

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "Partners", href: "/partners" },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

/*
 * From 1024px up, logo and nav sit where the Figma homepage header puts
 * them on the 1440 frame: the logo 43px in from the left, the nav 48px in
 * from the right with each label starting on its own column.
 *
 * Below that the header is a bar with the logo and a "Menu" button; the
 * nav opens underneath it.
 */
export function SiteHeader() {
  return (
    <header className="relative grid grid-cols-[1fr_auto] items-center px-inset text-ink-strong lg:block lg:h-header lg:px-0">
      <Link
        href="/"
        aria-label="AAC Technologies home"
        className="flex h-header w-fit items-center lg:absolute lg:top-[2.9375rem] lg:left-[2.7025rem] lg:h-auto"
      >
        <Logo className="w-[7.5rem] lg:w-[10.56rem]" />
      </Link>
      <SiteMenu items={primaryNav} />
      <nav
        aria-label="Primary"
        className="absolute top-[3.75rem] right-[3.014rem] hidden lg:block"
      >
        <ul className="grid grid-cols-[7.3527rem_8.8516rem_11.1109rem_8.8825rem_8.8825rem_auto] type-button whitespace-nowrap">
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
