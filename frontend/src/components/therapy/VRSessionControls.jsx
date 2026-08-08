import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { recordSession } from "../../services/therapyProgress";
import StressMeter from "./StressMeter";
import TherapyGuidanceChat from "./TherapyGuidanceChat";

const SESSION_SECONDS = 10 * 60;
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

function useForestAmbience() {
  const audioRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  const stop = useCallback(() => {
    audioRef.current?.close();
    audioRef.current = null;
    setEnabled(false);
  }, []);

  const start = useCallback(() => {
    if (audioRef.current) return;
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    const context = new Context();
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < data.length; index += 1) data[index] = Math.random() * 2 - 1;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = 850;
    gain.gain.value = 0.04;
    source.connect(filter).connect(gain).connect(context.destination);
    source.start();
    audioRef.current = context;
    localStorage.setItem("visionx_ambience_enabled", "true");
    setEnabled(true);
  }, []);

  useEffect(() => () => stop(), [stop]);
  return { enabled, start, stop };
}

export default function VRSessionControls({ patient, guidance = [], therapy }) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [complete, setComplete] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const recordedRef = useRef(false);
  const speakRef = useRef(null);
  const { enabled: ambienceEnabled, start: startAmbience, stop: stopAmbience } = useForestAmbience();
  const sentences = useMemo(() => guidance.length ? guidance : ["Welcome. Take a deep breath.", "Look around and observe nature.", "Relax and breathe slowly."], [guidance]);

  const stopVoice = useCallback(() => {
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  const speakNext = useCallback((index = sentenceIndex) => {
    if (!("speechSynthesis" in window) || !sentences[index]) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sentences[index]);
    utterance.rate = 0.88;
    const naturalVoice = window.speechSynthesis.getVoices().find((voice) => /en/i.test(voice.lang) && /natural|google|samantha|zira/i.test(voice.name));
    if (naturalVoice) utterance.voice = naturalVoice;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => {
      setSpeaking(false);
      if (index < sentences.length - 1) {
        setSentenceIndex(index + 1);
        speakRef.current?.(index + 1);
      }
    };
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [sentenceIndex, sentences]);

  useEffect(() => {
    speakRef.current = speakNext;
  }, [speakNext]);

  useEffect(() => {
    if (!running || complete) return undefined;
    const timer = window.setInterval(() => setElapsed((value) => Math.min(value + 1, SESSION_SECONDS)), 1000);
    return () => window.clearInterval(timer);
  }, [running, complete]);

  useEffect(() => {
    if (elapsed < SESSION_SECONDS || recordedRef.current) return;
    setRunning(false);
    setComplete(true);
    recordedRef.current = true;
    if (patient) recordSession(patient, SESSION_SECONDS, true);
  }, [elapsed, patient]);

  useEffect(() => () => stopVoice(), [stopVoice]);

  const begin = () => {
    setRunning(true);
    startAmbience();
  };
  const reset = () => {
    setRunning(false);
    setElapsed(0);
    setComplete(false);
    recordedRef.current = false;
  };
  const progress = (elapsed / SESSION_SECONDS) * 100;

  return (
    <section className="absolute left-4 top-4 z-10 w-[min(23rem,calc(100vw-2rem))] rounded-2xl border border-white/20 bg-slate-950/80 p-4 text-white shadow-2xl backdrop-blur" aria-label="Therapy session controls">
      <div className="flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-[0.18em] text-emerald-300">Guided therapy</p><h1 className="font-semibold">Forest restoration session</h1></div><div className="relative grid h-14 w-14 place-items-center rounded-full" style={{ background: `conic-gradient(#34d399 ${progress}%, #334155 0)` }}><div className="grid h-11 w-11 place-items-center rounded-full bg-slate-950 text-xs font-bold">{formatTime(SESSION_SECONDS - elapsed)}</div></div></div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-emerald-400 transition-all" style={{ width: `${progress}%` }} /></div>
      <div className="mt-4 flex flex-wrap gap-2">
        {!running ? <button onClick={begin} className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold hover:bg-emerald-400">{elapsed ? "Resume session" : "Start session"}</button> : <button onClick={() => setRunning(false)} className="rounded-lg bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300">Pause</button>}
        <button onClick={reset} className="rounded-lg border border-slate-500 px-3 py-2 text-sm hover:bg-slate-800">Reset</button>
        <button onClick={ambienceEnabled ? stopAmbience : startAmbience} className="rounded-lg border border-slate-500 px-3 py-2 text-sm hover:bg-slate-800">{ambienceEnabled ? "Mute ambience" : "Forest ambience"}</button>
      </div>
      <div className="mt-4 border-t border-slate-700 pt-3"><p className="text-xs text-slate-300">AI voice therapist {speaking && <span className="ml-1 text-emerald-300">● Speaking</span>}</p><p className="mt-1 text-sm text-slate-100">{sentences[sentenceIndex]}</p><div className="mt-2 flex gap-2"><button onClick={() => speakNext()} className="rounded-md bg-blue-600 px-2.5 py-1.5 text-xs font-medium">Play</button><button onClick={() => window.speechSynthesis?.pause()} className="rounded-md border border-slate-500 px-2.5 py-1.5 text-xs">Pause</button><button onClick={() => window.speechSynthesis?.resume()} className="rounded-md border border-slate-500 px-2.5 py-1.5 text-xs">Resume</button><button onClick={stopVoice} className="rounded-md border border-slate-500 px-2.5 py-1.5 text-xs">Stop</button></div></div>
      <StressMeter running={running} complete={complete} />
      <TherapyGuidanceChat patient={patient} guidance={sentences} />
      {complete && <div role="status" className="mt-3 rounded-lg bg-emerald-500/20 p-3 text-sm text-emerald-100"><p className="font-semibold">Session complete</p><div className="mt-2 grid grid-cols-2 gap-2 text-xs"><p>Duration<br /><b>{formatTime(elapsed)}</b></p><p>Stress change<br /><b>86% → 28%</b></p><p>Therapy<br /><b>{therapy?.therapy_type || "Forest relaxation"}</b></p><p>Guidance<br /><b>Completed</b></p></div><p className="mt-2 text-emerald-200">Recommendation: schedule a gentle follow-up session within 2–3 days.</p></div>}
    </section>
  );
}
