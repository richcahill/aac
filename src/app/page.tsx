import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-4 p-8">
      <h1 className="text-2xl font-medium">AAC</h1>
      <p className="text-muted">Pages land here as they are built.</p>
      <Link href="/design-system" className="underline underline-offset-4">
        Design system
      </Link>
    </main>
  );
}
