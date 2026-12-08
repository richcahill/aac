/**
 * TEMPORARY wordmark. The real logo is an SVG in Figma (layer "Group 1007"
 * in the header, "Group 1045" in the footer) and replaces this once
 * exported into /public.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex flex-col font-sans text-[1.0625rem] leading-none font-medium tracking-tight ${className}`}
    >
      <span>AAC</span>
      <span>Technologies</span>
    </span>
  );
}
