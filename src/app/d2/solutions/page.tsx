import type { Metadata } from "next";
import { Closing, D2Column, D2Shell, PageHead } from "@/components/d2/kit";
import { SolutionPicker } from "@/components/d2/solution-picker";
import { d2 } from "@/lib/routes";
import { solutions } from "@/lib/solutions";

export const metadata: Metadata = { title: "Solutions | AAC Technologies" };

/*
 * Direction 2 solutions index. No frame of its own: the D2 homepage's
 * market list beside its photo, under the D2 page head.
 */
export default function D2SolutionsPage() {
  return (
    <D2Shell theme="optics" backdrop="neutral">
      <PageHead
        trail={[{ label: "Solutions" }]}
        title="Solutions"
        intro="Cars, glasses, phones, robots and the machines that run AI each have their own limits of space, heat and sound. Find yours, and the engineers who work on it."
      />
      <D2Column className="mt-12 lg:mt-[3.4rem]">
        <SolutionPicker
          items={solutions.map((solution) => ({
            name: solution.name,
            href: d2(`/solutions/${solution.slug}`),
            image: solution.hero.src,
            position: solution.hero.position,
            mirrored: solution.hero.mirrored,
          }))}
        />
      </D2Column>
      <Closing heading="Bring us your engineering problem." />
    </D2Shell>
  );
}
