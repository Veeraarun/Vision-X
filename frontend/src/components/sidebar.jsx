import { Link, useLocation } from "react-router-dom";

const menu = [{ name: "Dashboard", path: "/" }, { name: "Patients", path: "/patients" }, { name: "AI Clinical Assistant", path: "/ai" }, { name: "Live Session", path: "/live" }, { name: "Reports", path: "/reports" }, { name: "Settings", path: "/settings" }];

export default function Sidebar() {
  const location = useLocation();
  return <aside className="app-sidebar w-72"><div className="border-b border-slate-100 p-7"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 font-bold text-white shadow-lg shadow-blue-200">VX</div><div><h1 className="text-xl font-bold text-slate-900">Vision-X</h1><p className="text-xs text-slate-500">AI Co-Therapist</p></div></div></div><nav className="p-4" aria-label="Primary navigation">{menu.map((item) => <Link key={item.path} to={item.path} className={`block w-full rounded-xl px-4 py-3 text-left text-sm transition ${location.pathname === item.path ? "bg-blue-50 font-semibold text-blue-700 shadow-sm" : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"}`}>{item.name}</Link>)}</nav></aside>;
}
