"use client";

import { useRef } from "react";
import { TextLink } from "@/components/text-link";

export type SpecSheet = {
  /** One parameter per row: what it is, and its value. */
  rows?: [label: string, value: string][];
  /** For a family of variants: column headings, then one row per variant. */
  columns?: string[];
  table?: string[][];
  /** A closing line under the table. */
  note?: string;
};

/**
 * "Full specification": a link on a product that opens its whole table of
 * parameters in a dialog over the page, so the card itself stays short.
 * A native <dialog>, so Escape and the backdrop close it and focus returns
 * to the link.
 */
export function SpecDialog({
  name,
  sheet,
  size = "body",
  className = "",
}: {
  name: string;
  sheet: SpecSheet;
  size?: "body" | "small";
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className={`${size === "body" ? "type-body-strong" : "type-small-strong"} cursor-pointer text-left text-accent underline underline-offset-[0.2em] transition-opacity hover:opacity-70 ${className}`}
      >
        Full specification
      </button>
      <dialog
        ref={dialog}
        aria-label={`${name} specification`}
        /* A click on the backdrop lands on the dialog itself. */
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        className={`m-auto max-w-none ${sheet.table ? "w-[min(94vw,72rem)]" : "w-[min(92vw,44rem)]"} bg-surface p-0 text-ink backdrop:bg-ink-strong/45 backdrop:backdrop-blur-[2px]`}
      >
        <div className="px-6 pt-6 pb-8 lg:px-10 lg:pt-8 lg:pb-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="type-label">Specification</p>
              <h2 className="mt-3 type-h3 text-balance text-ink-strong">
                {name}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="-mt-1 -mr-2 flex size-9 shrink-0 cursor-pointer items-center justify-center text-[1.6rem] leading-none text-ink-strong hover:opacity-60"
            >
              ×
            </button>
          </div>
          {sheet.table && (
            <div className="mt-6 overflow-x-auto lg:mt-8">
              <table className="w-full min-w-[52rem] border-collapse text-left">
                <thead>
                  <tr className="border-y border-rule">
                    {sheet.columns?.map((column) => (
                      <th
                        key={column}
                        scope="col"
                        className="py-3 pr-4 align-top type-label font-normal"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sheet.table.map((row, index) => (
                    <tr key={index} className="border-b border-rule">
                      {row.map((cell, column) => (
                        <td
                          key={column}
                          className={`py-3 pr-4 align-top ${column === row.length - 1 && row.length > 7 ? "type-small" : "type-small-strong whitespace-nowrap"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {sheet.rows && (
            <dl className="mt-6 border-t border-rule lg:mt-8">
              {sheet.rows.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[2fr_3fr] gap-4 border-b border-rule py-3"
                >
                  <dt className="type-label">{label}</dt>
                  <dd className="type-small-strong">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {sheet.note && <p className="mt-5 type-small">{sheet.note}</p>}
          <TextLink href="/contact" className="mt-6 inline-block">
            Enquire
          </TextLink>
        </div>
      </dialog>
    </>
  );
}
