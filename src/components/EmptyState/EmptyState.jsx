export default function EmptyState() {
  return (
    <div className="rounded-[28px] border border-slate-200 bg-white p-10 text-center shadow-soft">
      <p className="text-lg font-semibold text-slate-900">No products found</p>
      <p className="mt-2 text-sm text-slate-500">Try a different search term or select another category.</p>
    </div>
  )
}
