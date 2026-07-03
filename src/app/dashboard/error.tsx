"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">
        Something went wrong
      </h1>

      <button
        onClick={reset}
        className="mt-6 rounded bg-blue-600 px-5 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}