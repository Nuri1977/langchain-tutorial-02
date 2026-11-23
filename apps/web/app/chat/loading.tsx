// The chat reads ?thread= from the URL (useSearchParams), so Next.js needs a Suspense
// boundary around the page. A loading.tsx file is that boundary.
export default function Loading() {
  return <p className="p-4 text-sm text-muted-foreground">Loading chat...</p>;
}
