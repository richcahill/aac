import Link from "next/link";
import { isLive } from "@/lib/routes";

/**
 * Every link on the site. A link to a page that does not exist yet is drawn
 * greyed out (its text and arrow, not any picture inside it; see
 * globals.css) and cannot be clicked or focused; a link to another site opens
 * in a new tab.
 */
export function SiteLink({
  href,
  className = "",
  children,
  onClick,
  onMouseEnter,
  ...rest
}: {
  href: string;
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: () => void;
  onMouseEnter?: () => void;
  "aria-label"?: string;
}) {
  if (!isLive(href)) {
    return (
      <span
        {...rest}
        aria-disabled="true"
        title="Coming soon"
        data-dead=""
        className={`pointer-events-none cursor-default select-none ${className}`}
      >
        {children}
      </span>
    );
  }
  const external = /^https?:/.test(href);
  return (
    <Link
      {...rest}
      href={href}
      className={className}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
