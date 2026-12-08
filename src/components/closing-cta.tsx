import { TextLink } from "./text-link";

/** "Bring us your … problem." block that closes every technology page. */
export function ClosingCta({
  problem,
  href = "/contact",
  gap = "1.5rem",
}: {
  /** The word before "problem", e.g. "sound". */
  problem: string;
  href?: string;
  /** Space between the heading and the link. */
  gap?: string;
}) {
  return (
    <div className="flex flex-col items-start" style={{ gap }}>
      <h2 className="type-h2 text-ink">
        Bring us your
        <br />
        {problem} problem.
      </h2>
      <TextLink href={href}>Start a conversation</TextLink>
    </div>
  );
}
