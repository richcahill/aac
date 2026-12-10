import { TextLink } from "./text-link";

/** "Bring us your … problem." block that closes every technology page. */
export function ClosingCta({
  problem,
  href = "/contact",
  gap = "1.5rem",
  size = "regular",
}: {
  /** The word before "problem", e.g. "sound". */
  problem: string;
  href?: string;
  /** Space between the heading and the link. */
  gap?: string;
  /** Spec pages set the block a size up. */
  size?: "regular" | "large";
}) {
  return (
    <div className="flex flex-col items-start" style={{ gap }}>
      <h2
        className={`type-h2 text-ink ${size === "large" ? "lg:[--text-h2:var(--text-h1)]" : ""}`}
      >
        Bring us your
        <br />
        {problem} problem.
      </h2>
      <TextLink
        href={href}
        className={size === "large" ? "lg:[--text-body:var(--text-lead)]" : ""}
      >
        Start a conversation
      </TextLink>
    </div>
  );
}
