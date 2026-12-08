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

export function SiteHeader() {
  return (
    <header className="relative flex h-header items-center justify-between px-gutter text-ink-strong">
      <Link href="/" aria-label="AAC Technologies home">
        <Logo />
      </Link>
      <nav aria-label="Primary">
        <ul className="flex gap-[4.5rem] type-button">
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
