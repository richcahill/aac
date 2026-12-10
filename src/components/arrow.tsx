import { SiteLink } from "@/components/site-link";

/**
 * The circled arrow used on hero intros and card captions. Drawn as an SVG
 * so the ring and arrow keep their Figma stroke weights at any size.
 */
export function ArrowCircle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      className={`size-arrow shrink-0 ${className}`}
    >
      <circle cx="14" cy="14" r="13.36" strokeWidth="1.28" />
      <path d="M7.5 14h12.2M13.9 8.3l5.8 5.7-5.8 5.7" strokeWidth="1.8" />
    </svg>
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
    <SiteLink
      href={href}
      aria-label={label}
      className={`inline-flex text-ink-strong transition-opacity hover:opacity-70 ${className}`}
    >
      <ArrowCircle />
    </SiteLink>
  );
}
