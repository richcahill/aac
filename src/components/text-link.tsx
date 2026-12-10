import { SiteLink } from "@/components/site-link";

/**
 * Bold, underlined link in the theme accent: "Start a conversation",
 * "Enquire".
 */
export function TextLink({
  href,
  children,
  size = "body",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  size?: "body" | "small";
  className?: string;
}) {
  return (
    <SiteLink
      href={href}
      className={`${size === "body" ? "type-body-strong" : "type-small-strong"} text-accent underline underline-offset-[0.2em] transition-opacity hover:opacity-70 ${className}`}
    >
      {children}
    </SiteLink>
  );
}
