import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import { getPatients } from "../services/patientService";
import { getDashboardStats } from "../services/therapyProgress";
import { Link } from "react-router-dom";

const vrDemoUrl = "https://veeraarun.github.io/Vision-X-Jain/";

const steps = [
  {
    number: "01",
    title: "Understand the patient",
    description: "Add a patient and collect the details needed for a guided therapy plan.",
  },
  {
    number: "02",
    title: "Build a therapy plan",
    description: "Use the AI assistant to create and review a plan for the session.",
  },
  {
    number: "03",
    title: "Enter the VR experience",
    description: "Explore immersive scenes built for gradual exposure therapy concepts.",
  },
];

const scenarios = [
  { title: "Fear of heights", detail: "An immersive height experience", icon: "🏙️" },
  { title: "Fear of the ocean", detail: "Explore an underwater scene", icon: "🌊" },
  { title: "Fear of driving", detail: "A driving-based VR scenario", icon: "🚗" },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    completed: 0,
    pending: 0,
    todaySessions: 0,
    blueprints: 0,
  });

  useEffect(() => {
    getPatients()
      .then((patients) => setStats(getDashboardStats(patients)))
      .catch(() => setStats(getDashboardStats([])));
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <section className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-9 text-white shadow-xl sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-cyan-300/20" />
          <div className="pointer-events-none absolute -right-2 -top-10 h-56 w-56 rounded-full border border-cyan-300/20" />
          <div className="pointer-events-none absolute -bottom-32 right-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                AI-ASSISTED CARE · IMMERSIVE VR
              </div>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Therapy that goes <span className="text-cyan-300">beyond the screen.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Vision-X brings patient management, AI-guided therapy planning and browser-based VR experiences into one place.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={vrDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-200"
                >
                  🥽 Try the 3D VR demo <span aria-hidden="true">↗</span>
                </a>
                <Link
                  to="/patients"
                  className="inline-flex items-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Open therapist workspace
                </Link>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Prototype for learning and research. Not a replacement for professional care.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-4 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[.18em] text-cyan-200">Inside Vision-X</p>
                    <p className="mt-1 text-lg font-semibold">Therapy workspace</p>
                  </div>
                  <span className="rounded-full bg-emerald-300/15 px-3 py-1 text-xs font-semibold text-emerald-200">Prototype</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-900/80 p-4">
                    <span className="text-2xl">🧠</span>
                    <p className="mt-3 text-sm font-semibold">AI assistant</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">Guided interview and therapy plans</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900/80 p-4">
                    <span className="text-2xl">🥽</span>
                    <p className="mt-3 text-sm font-semibold">Web-based VR</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">Immersive 360° therapy scenes</p>
                  </div>
                  <div className="col-span-2 rounded-2xl border border-cyan-300/20 bg-gradient-to-r from-cyan-400/15 to-blue-500/10 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">From assessment to experience</p>
                        <p className="mt-1 text-xs text-slate-400">A connected therapy workflow</p>
                      </div>
                      <span className="text-3xl">✦</span>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="h-1.5 flex-1 rounded-full bg-cyan-300" />
                      <span className="h-1.5 flex-1 rounded-full bg-cyan-300/70" />
                      <span className="h-1.5 flex-1 rounded-full bg-cyan-300/40" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-slate-400">A quick look at what the project brings together</p>
            </div>
          </div>
        </section>

        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Project overview</p>
              <h2 className="section-title text-2xl">What you can explore</h2>
            </div>
            <span className="text-sm text-slate-500">Three parts. One workflow.</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="app-card p-5 transition hover:-translate-y-1 hover:shadow-lg">
                <span className="text-sm font-bold tracking-widest text-cyan-700">{step.number}</span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="app-card p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Immersive experience</p>
              <h2 className="section-title text-2xl">Explore the VR scenarios</h2>
              <p className="mt-1 text-sm text-slate-500">The Vision-X-Jain prototype includes three interactive 360° experiences.</p>
            </div>
            <a href={vrDemoUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-700 hover:text-cyan-900">
              Open VR demo ↗
            </a>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {scenarios.map((scenario) => (
              <div key={scenario.title} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-2xl shadow-sm">{scenario.icon}</span>
                <div>
                  <h3 className="font-semibold text-slate-900">{scenario.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{scenario.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4">
            <p className="eyebrow">Workspace snapshot</p>
            <h2 className="section-title text-2xl">Your activity</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard title="Patients" value={stats.patients} />
            <StatCard title="Completed Therapy" value={stats.completed} />
            <StatCard title="Pending Therapy" value={stats.pending} />
            <StatCard title="Today's Sessions" value={stats.todaySessions} />
            <StatCard title="AI Blueprints Generated" value={stats.blueprints} />
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="app-card p-6 lg:col-span-2">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title text-xl">A simple path from intake to session</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div><span className="text-xl">📋</span><p className="mt-2 text-sm font-semibold text-slate-900">Patient intake</p><p className="mt-1 text-xs leading-5 text-slate-500">Add patient details and goals.</p></div>
              <div><span className="text-xl">✨</span><p className="mt-2 text-sm font-semibold text-slate-900">AI therapy plan</p><p className="mt-1 text-xs leading-5 text-slate-500">Review a generated therapy blueprint.</p></div>
              <div><span className="text-xl">🥽</span><p className="mt-2 text-sm font-semibold text-slate-900">VR session</p><p className="mt-1 text-xs leading-5 text-slate-500">Launch an immersive environment.</p></div>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-blue-700 to-cyan-700 p-6 text-white shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-100">Get started</p>
            <h2 className="mt-2 text-xl font-semibold">Open the therapist workspace</h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">Add a patient, start an AI interview and explore the other project features.</p>
            <Link to="/patients" className="mt-6 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-50">Go to patients</Link>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
