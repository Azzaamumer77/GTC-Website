export default function ProgramsLoading() {
  return (
    <div>
      {/* Header skeleton */}
      <div className="bg-navy-gradient py-12 lg:py-16">
        <div className="container-gtc">
          <div className="h-3 w-32 bg-white/10 rounded mb-4 animate-pulse" />
          <div className="h-10 w-80 bg-white/10 rounded mb-4 animate-pulse" />
          <div className="h-4 w-96 bg-white/10 rounded mb-8 animate-pulse" />
          <div className="h-14 max-w-2xl bg-white/10 rounded-2xl animate-pulse" />
        </div>
      </div>

      {/* Results skeleton */}
      <div className="container-gtc py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-[240px] flex-shrink-0">
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-4 bg-border rounded animate-pulse" style={{ width: `${60 + (i % 3) * 15}%` }} />
              ))}
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="h-10 bg-border rounded-xl mb-5 animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="bg-white border border-border rounded-2xl p-5 space-y-4 animate-pulse">
                  <div className="flex gap-3">
                    <div className="w-11 h-11 rounded-xl bg-border flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-3 bg-border rounded w-3/4" />
                      <div className="h-3 bg-border rounded w-1/2" />
                    </div>
                  </div>
                  <div className="h-4 bg-border rounded" />
                  <div className="h-4 bg-border rounded w-3/4" />
                  <div className="grid grid-cols-2 gap-3">
                    {Array.from({ length: 4 }).map((_, j) => (
                      <div key={j} className="h-3 bg-border rounded" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
