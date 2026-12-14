"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * The quiet switch between the two design directions, tucked into the
 * footer: it opens the same page in the other direction ("/news" <->
 * "/d2/news"). Drawn faint on purpose, so it reads as a reviewer's tool
 * and not as part of the site.
 */
export function DirectionToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const inD2 = /^\/d2(\/|$)/.test(pathname);
  const target = inD2
    ? pathname.replace(/^\/d2/, "") || "/"
    : pathname === "/"
      ? "/d2"
      : `/d2${pathname}`;
  return (
    <Link
      href={target}
      aria-label={inD2 ? "View direction 1" : "View direction 2"}
      title={inD2 ? "Direction 1" : "Direction 2"}
      className={`font-mono text-[0.625rem] leading-none tracking-mono opacity-30 transition-opacity hover:opacity-90 focus-visible:opacity-90 ${className}`}
    >
      {inD2 ? "D1" : "D2"}
    </Link>
  );
}
