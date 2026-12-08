import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-surface">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-start justify-center gap-4 px-inset py-24">
        <h1 className="type-h1">AAC Technologies</h1>
        <p className="type-body">Pages land here as they are built.</p>
        <Link href="/design-system" className="type-body-strong underline">
          Design system
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
