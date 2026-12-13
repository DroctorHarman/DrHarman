"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="text-3xl font-bold text-ink">Something went wrong</h1>
      <p className="mt-3 text-ink-2">
        Please try again. If the problem persists, call the clinic at +964 750 357 7951.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-pine-800 px-5 py-3 font-semibold text-white"
      >
        Try again
      </button>
      {error.digest ? <p className="mt-4 text-xs text-ink-2">Error reference: {error.digest}</p> : null}
    </main>
  );
}
