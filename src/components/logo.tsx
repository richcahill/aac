/**
 * AAC Technologies logo, from Figma ("Group 1007"). Drawn as a CSS mask so
 * it takes the current text colour: navy in the header, the theme's
 * footer ink in the footer.
 */
export function Logo({ className = "w-[10.6875rem]" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="AAC Technologies"
      className={`block aspect-[341.855/97.0582] bg-current [mask:url(/images/logo.svg)_center/contain_no-repeat] ${className}`}
    />
  );
}
