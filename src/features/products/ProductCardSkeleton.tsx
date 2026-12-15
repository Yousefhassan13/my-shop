export default function ProductCardSkeleton() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
      aria-hidden="true"
    >
      <div className="aspect-square bg-gray-200" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/3 rounded bg-gray-200" />
        <div className="h-4 w-3/4 rounded bg-gray-200" />
        <div className="h-5 w-1/2 rounded bg-gray-200" />
        <div className="h-10 w-full rounded-xl bg-gray-200" />
      </div>
    </div>
  );
}
