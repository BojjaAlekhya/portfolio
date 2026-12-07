export default function Loading() {
  return (
    <div
      className="min-h-screen bg-[#050816] px-6 py-10"
      aria-busy="true"
      aria-label="Loading portfolio"
    >
      <div className="mx-auto max-w-6xl animate-pulse space-y-10">
        <div className="h-14 w-full rounded-2xl bg-slate-900/70 border border-white/5" />
        <div className="grid gap-8 lg:grid-cols-12 items-center pt-6">
          <div className="lg:col-span-7 space-y-5">
            <div className="h-7 w-48 rounded-full bg-violet-500/15" />
            <div className="h-14 w-3/4 rounded-xl bg-slate-800/70" />
            <div className="h-20 w-full rounded-xl bg-slate-900/60" />
            <div className="flex gap-4">
              <div className="h-12 w-36 rounded-xl bg-violet-600/30" />
              <div className="h-12 w-36 rounded-xl bg-slate-800/60" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="mx-auto aspect-square max-w-sm rounded-3xl bg-slate-900/70 border border-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
