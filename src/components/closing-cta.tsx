import { TextLink } from "./text-link";

/** "Bring us your … problem." block that closes every technology page. */
export function ClosingCta({
  problem,
  href = "/contact",
}: {
  /** The word before "problem", e.g. "sound". */
  problem: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-6">
      <h2 className="max-w-[14ch] type-h2 text-ink">
        Bring us your {problem} problem.
      </h2>
      <TextLink href={href}>Start a conversation</TextLink>
    </div>
  );
}
