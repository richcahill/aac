import Link from "next/link";

/** The circled arrow used on hero intros and tile caption bars. */
export function ArrowCircle({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex size-arrow shrink-0 items-center justify-center rounded-full border-[1.3px] border-current text-[1.125rem] leading-none ${className}`}
    >
      →
    </span>
  );
}

export function ArrowLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex text-ink-strong transition-opacity hover:opacity-70 ${className}`}
    >
      <ArrowCircle />
    </Link>
  );
}
