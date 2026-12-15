"use client";

import { useEffect, useRef, useState } from "react";
import { technologies } from "@/lib/technologies";
import { solutions } from "@/lib/solutions";

const field =
  "w-full border-b border-ink/40 bg-transparent py-2 type-body text-ink-strong outline-none transition-colors placeholder:text-ink/40 focus:border-ink-strong";

/**
 * The enquiry form. Nothing sends yet: on submit it thanks the visitor and
 * says so, rather than pretending a message went anywhere.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const technologyRef = useRef<HTMLSelectElement>(null);
  const marketRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  // A link from a solution page names its market and technology
  // (/contact?market=automotive&technology=acoustics): start from those.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    for (const [ref, key] of [
      [technologyRef, "technology"],
      [marketRef, "market"],
    ] as const) {
      const value = query.get(key);
      const select = ref.current;
      if (value && select && [...select.options].some((o) => o.value === value))
        select.value = value;
    }
    // A category's Enquire link also says what the visitor was reading
    // (&about=Cold plates): open the message with it.
    const about = query.get("about")?.slice(0, 80);
    const message = messageRef.current;
    if (about && message && !message.value)
      message.value = `I'd like to know more about ${about}. `;
  }, [sent]);

  if (sent) {
    return (
      <div role="status" className="border-t border-ink/40 pt-8">
        <p className="type-h3 text-ink-strong">Thank you.</p>
        <p className="mt-4 max-w-[30rem] type-body text-ink">
          This prototype does not send messages yet, so nothing has been passed
          on. When the site is live, your enquiry will go straight to the team
          you chose.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 cursor-pointer type-body-strong text-accent underline underline-offset-[0.2em] hover:opacity-70"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <label className="flex flex-col gap-1">
        <span className="type-label text-ink">Name</span>
        <input required name="name" autoComplete="name" className={field} />
      </label>
      <label className="flex flex-col gap-1">
        <span className="type-label text-ink">Company</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="flex flex-col gap-1 sm:col-span-2">
        <span className="type-label text-ink">Email</span>
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          className={field}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="type-label text-ink">Technology</span>
        <select
          ref={technologyRef}
          name="technology"
          defaultValue=""
          className={field}
        >
          <option value="">Not sure yet</option>
          {technologies.map((technology) => (
            <option key={technology.slug} value={technology.slug}>
              {technology.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        <span className="type-label text-ink">Market</span>
        <select ref={marketRef} name="market" defaultValue="" className={field}>
          <option value="">Other</option>
          {solutions.map((solution) => (
            <option key={solution.slug} value={solution.slug}>
              {solution.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 sm:col-span-2">
        <span className="type-label text-ink">What are you building?</span>
        <textarea
          ref={messageRef}
          required
          name="message"
          rows={5}
          className={`${field} resize-y`}
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-ink-strong px-7 py-3 type-button text-white transition-opacity hover:opacity-85"
        >
          Send enquiry
        </button>
      </div>
    </form>
  );
}
