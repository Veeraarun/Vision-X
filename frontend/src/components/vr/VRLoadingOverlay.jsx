import { useEffect, useState } from "react";

const messages = ["Loading Therapy Engine", "Loading AI", "Preparing Environment", "Initializing VR", "Preparing Session"];

export default function VRLoadingOverlay() {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setInterval(() => setStep((current) => {
      if (current === messages.length - 1) {
        window.setTimeout(() => setVisible(false), 550);
        window.clearInterval(timer);
        return current;
      }
      return current + 1;
    }), 550);
    return () => window.clearInterval(timer);
  }, []);
  if (!visible) return null;
  return <div className="absolute inset-0 z-20 grid place-items-center bg-[radial-gradient(circle_at_top,#164e63,#020617_65%)] text-white transition-opacity"><div className="w-72 text-center"><div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl border border-white/20 bg-white/10 text-xl font-bold shadow-2xl">VX</div><p className="text-lg font-semibold">Vision-X</p><p className="mt-1 text-xs uppercase tracking-[.18em] text-blue-200">Immersive therapy</p><p className="mt-7 font-medium">{messages[step]}</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-emerald-400 transition-all duration-500" style={{ width: `${((step + 1) / messages.length) * 100}%` }} /></div></div></div>;
}
