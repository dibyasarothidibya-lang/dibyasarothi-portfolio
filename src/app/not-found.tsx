import Link from "next/link";

export default function NotFound() {
  return (
    <div className="ds-container flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="technical-label" style={{ color: "var(--color-accent)" }}>
        Error 404 · Uncharted Territory
      </p>
      <h1 className="type-editorial-heading mt-4 max-w-2xl">
        Alas! This page appears to have wandered beyond the boundaries of our present apparatus.
      </h1>
      <p className="type-lead mt-5">
        The address you requested does not correspond to a document in this collection.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return to the Cabinet
      </Link>
    </div>
  );
}
