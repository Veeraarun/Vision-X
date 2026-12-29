export default function Topbar({ onMenuClick }) {
  const today = new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="app-topbar sticky top-0 z-30 min-h-[76px] px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white text-xl text-slate-700 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation menu"
        >
          ☰
        </button>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold uppercase tracking-[.14em] text-teal-700 sm:text-xs">Vision-X clinical workspace</p>
          <h2 className="mt-1 truncate text-base font-semibold text-slate-900 sm:text-lg">Welcome, Therapist</h2>
        </div>
      </div>
      <div className="hidden items-center gap-5 text-sm md:flex">
        <div className="text-right">
          <p className="font-medium text-slate-700">{today}</p>
          <p className="text-xs text-slate-500">Current clinical session</p>
        </div>
        <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
          <i className="status-dot" />System operational
        </span>
        <div className="grid h-10 w-10 place-items-center rounded-full bg-teal-50 font-semibold text-teal-800" aria-label="Current user">T</div>
      </div>
    </header>
  );
}
