import { useCatalog } from "../context/catalogContext";

export default function CatalogStatus() {
  const { status, refresh } = useCatalog();

  if (status === "ready") return null;

  return (
    <div role="status" className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/60">
      {status === "loading" ? (
        <>
          <span className="h-2 w-2 rounded-full bg-white/50 animate-pulse" />
          Checking latest prices and stock…
        </>
      ) : (
        <>
          Showing saved catalog. Could not refresh.
          <button
            type="button"
            onClick={refresh}
            className="min-h-11 rounded-full border border-white/20 px-3 text-white hover:bg-white/10"
          >
            Retry
          </button>
        </>
      )}
    </div>
  );
}
