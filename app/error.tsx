"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-background text-foreground">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Something went wrong
      </p>
      <h1 className="mt-3 text-2xl font-display font-bold">Game save corrupted</h1>
      <p className="mt-2 text-sm text-muted-foreground max-w-md">
        The page hit an error. Try reloading, or run{" "}
        <code className="text-primary">npm run dev:clean</code> if styles look broken.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 px-5 py-2.5 rounded-lg border border-border bg-muted text-sm font-medium hover:bg-muted/80"
      >
        Try again
      </button>
    </div>
  );
}