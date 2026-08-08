import { useEffect, useState } from "react";

const stateFor = (value) => value > 75 ? ["High stress", "#ef4444"] : value > 55 ? ["Moderate", "#f97316"] : value > 35 ? ["Relaxing", "#eab308"] : ["Calm", "#22c55e"];

export default function StressMeter({ running, complete }) {
  const [stress, setStress] = useState(86);
  useEffect(() => {
    if (!running || complete) return undefined;
    const interval = window.setInterval(() => setStress((current) => Math.max(28, current - (Math.random() > 0.55 ? 2 : 1))), 4500);
    return () => window.clearInterval(interval);
  }, [running, complete]);
  const [label, color] = stateFor(stress);
  return <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-center"><p className="text-xs uppercase tracking-[.14em] text-slate-300">Current estimated stress</p><div className="mx-auto mt-2 grid h-24 w-24 place-items-center rounded-full transition-all duration-1000" style={{ background: `conic-gradient(${color} ${stress}%, #334155 0)` }}><div className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-slate-950 px-2"><strong className="text-xl">{stress}%</strong><span className="text-[10px]" style={{ color }}>{label}</span></div></div><p className="mt-2 text-xs text-emerald-300">{complete ? "Session complete" : "Improving..."}</p></div>;
}
