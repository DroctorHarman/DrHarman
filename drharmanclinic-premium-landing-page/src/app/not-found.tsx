import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="text-3xl font-bold text-ink">Page not found</h1>
      <p className="mt-3 text-ink-2">The page you requested does not exist.</p>
      <Link
        href="/en"
        className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-pine-800 px-5 py-3 font-semibold text-white"
      >
        Back to clinic website
      </Link>
    </main>
  );
}
