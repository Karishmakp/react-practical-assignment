export default function Loader() {
  const skeletons = Array.from({ length: 8 }, (_, index) => index + 1)

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {skeletons.map((key) => (
        <div key={key} className="overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
          <div className="h-52 w-full rounded-3xl bg-slate-200 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%] animate-shimmer" />
          <div className="mt-6 space-y-3">
            <div className="h-5 w-3/4 rounded-full bg-slate-200" />
            <div className="h-4 w-1/2 rounded-full bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="h-10 w-24 rounded-full bg-slate-200" />
              <div className="h-10 w-28 rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
