import { Link, useLocation } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/", icon: "⌂" },
  { name: "Patients", path: "/patients", icon: "♧" },
  { name: "AI Clinical Assistant", path: "/ai", icon: "✧" },
  { name: "Therapy Session", path: "/therapy", icon: "◉" },
  { name: "Live Session", path: "/live", icon: "◎" },
  { name: "Reports", path: "/reports", icon: "▤" },
  { name: "Settings", path: "/settings", icon: "⚙" },
];

export default function Sidebar({ mobileMenuOpen = false, onClose = () => {} }) {
  const location = useLocation();

  const navLinks = (
    <nav className="space-y-1 p-3" aria-label="Main navigation">
      {menu.map((item) => {
        const active = item.path === "/"
          ? location.pathname === "/"
          : location.pathname === item.path || location.pathname.startsWith(item.path + "/");

        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onClose}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
              active
                ? "bg-teal-50 font-semibold text-teal-800"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-base shadow-sm" aria-hidden="true">{item.icon}</span>
            {item.name}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="app-sidebar sticky top-0 hidden h-screen w-64 shrink-0 flex-col lg:flex">
        <div className="border-b border-slate-100 px-6 py-7">
          <Link to="/" className="flex items-center gap-3" aria-label="Vision-X home">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#17495a] text-sm font-bold text-white shadow-lg shadow-teal-900/10">VX</span>
            <span>
              <span className="block text-lg font-bold tracking-tight text-slate-900">Vision-X</span>
              <span className="block text-xs text-slate-500">AI Co-Therapist</span>
            </span>
          </Link>
        </div>
        <div className="px-5 pb-2 pt-6 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</div>
        {navLinks}
        <div className="mt-auto border-t border-slate-100 p-5">
          <p className="text-xs leading-5 text-slate-500">A connected space for patient care and immersive therapy exploration.</p>
        </div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/40"
            onClick={onClose}
            aria-label="Close navigation"
          />
          <aside className="relative flex h-full w-[min(18rem,85vw)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
              <Link to="/" onClick={onClose} className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#17495a] text-sm font-bold text-white">VX</span>
                <span>
                  <span className="block font-bold text-slate-900">Vision-X</span>
                  <span className="block text-xs text-slate-500">AI Co-Therapist</span>
                </span>
              </Link>
              <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-lg text-xl text-slate-500 hover:bg-slate-100" aria-label="Close menu">×</button>
            </div>
            <div className="px-5 pb-2 pt-6 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</div>
            {navLinks}
            <div className="mt-auto border-t border-slate-100 p-5">
              <p className="text-xs leading-5 text-slate-500">A connected space for patient care and immersive therapy exploration.</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
