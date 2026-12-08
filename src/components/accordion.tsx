/**
 * Spec-page accordion: a product category row with an icon, title and
 * chevron, separated by rules. Native <details>, so it works without JS.
 */
export function AccordionItem({
  title,
  icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group border-b border-rule">
      <summary className="flex h-[4.5rem] cursor-pointer list-none items-center gap-6 px-gutter text-ink-strong [&::-webkit-details-marker]:hidden">
        {icon && (
          <span className="flex size-8 items-center justify-center">
            {icon}
          </span>
        )}
        <span className="flex-1 type-body-strong">{title}</span>
        <span
          aria-hidden
          className="font-sans text-[1.75rem] leading-none text-ink transition-transform rotate-90 group-open:-rotate-90"
        >
          {">"}
        </span>
      </summary>
      <div className="px-gutter pb-12">{children}</div>
    </details>
  );
}

export function Accordion({ children }: { children: React.ReactNode }) {
  return <div className="border-t border-rule">{children}</div>;
}
