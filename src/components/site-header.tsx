import Link from "next/link";
import { Logo } from "./logo";

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "Partners", href: "/partners" },
  { label: "Investors", href: "/investors" },
  { label: "News", href: "/news" },
];

/*
 * Logo and nav sit where the Figma homepage header puts them on the 1440
 * frame: the logo 43px in from the left, the nav 48px in from the right
 * with each label starting on its own column.
 */
export function SiteHeader() {
  return (
    <header className="relative h-header text-ink-strong">
      <Link
        href="/"
        aria-label="AAC Technologies home"
        className="absolute top-[2.9375rem] left-[2.7025rem]"
      >
        <Logo className="w-[10.56rem]" />
      </Link>
      <nav
        aria-label="Primary"
        className="absolute top-[3.75rem] right-[3.014rem]"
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
