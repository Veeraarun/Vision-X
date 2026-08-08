import { useEffect, useRef, useState } from "react";

export default function TherapyGuidanceChat({ patient, guidance }) {
  const messages = [
    `Welcome${patient?.name ? `, ${patient.name}` : ""}.`,
    "Today we'll focus on reducing anxiety.",
    ...(guidance || []),
  ];
  const [visible, setVisible] = useState(1);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (visible >= messages.length) return undefined;
    const typingTimer = window.setTimeout(() => setTyping(true), 900);
    const messageTimer = window.setTimeout(() => { setTyping(false); setVisible((count) => count + 1); }, 1850);
    return () => { window.clearTimeout(typingTimer); window.clearTimeout(messageTimer); };
  }, [visible, messages.length]);
  useEffect(() => { scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }); }, [visible, typing]);
  return <div ref={scrollRef} className="mt-4 max-h-48 overflow-y-auto rounded-xl border border-white/10 bg-slate-900/70 p-3"><p className="mb-2 text-xs font-semibold text-blue-300">Vision-X AI</p>{messages.slice(0, visible).map((message, index) => <div key={`${message}-${index}`} className="mb-2 w-fit max-w-[92%] animate-[fade-in_.35s_ease-out] rounded-2xl rounded-tl-sm bg-blue-600/80 px-3 py-2 text-sm">{message}</div>)}{typing && <div className="w-fit rounded-2xl bg-slate-700 px-3 py-2 text-xs text-slate-200"><span className="animate-pulse">Vision-X AI is typing...</span></div>}</div>;
}
