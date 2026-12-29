import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import { getPatients } from "../services/patientService";
import { getDashboardStats } from "../services/therapyProgress";

const vrDemoUrl = "https://veeraarun.github.io/Vision-X-Jain/";

const workspaceLinks = [
  {
    icon: "👥",
    title: "Patient management",
    description: "Create patient records and keep therapy details organised.",
    link: "/patients",
    action: "Manage patients",
  },
  {
    icon: "🧠",
    title: "AI clinical assistant",
    description: "Run a guided interview and build a therapy blueprint.",
    link: "/ai",
    action: "Open assistant",
  },
  {
    icon: "🌿",
    title: "Therapy sessions",
    description: "Review a therapy plan and continue into a guided session.",
    link: "/therapy",
    action: "View therapy",
  },
  {
    icon: "📊",
    title: "Reports and progress",
    description: "Review session details and track patient progress.",
    link: "/reports",
    action: "View reports",
  },
];

const workflow = [
  { number: "01", title: "Patient intake", text: "Add patient details, concerns and therapy goals." },
  { number: "02", title: "AI assessment", text: "Use the assistant to prepare a personalised therapy blueprint." },
  { number: "03", title: "VR experience", text: "Explore an immersive environment as part of the session." },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    patients: 0,
    completed: 0,
    pending: 0,
    todaySessions: 0,
    blueprints: 0,
  });
  const [showVrDemo, setShowVrDemo] = useState(false);

  useEffect(() => {
    getPatients()
      .then((patients) => setStats(getDashboardStats(patients)))
      .catch(() => setStats(getDashboardStats([])));
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8 sm:space-y-10">
        <section className="relative overflow-hidden rounded-3xl bg-[#102b3a] px-6 py-8 text-white shadow-xl sm:px-9 sm:py-11 lg:px-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-teal-200/10" />
          <div className="pointer-events-none absolute -right-5 -top-10 h-60 w-60 rounded-full border border-teal-200/10" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/20 bg-teal-100/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-teal-100">
              <span className="h-2 w-2 rounded-full bg-teal-300" />
              AI-ASSISTED MENTAL HEALTH SUPPORT
            </span>
            <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Bringing guided care into <span className="text-teal-300">immersive spaces.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Vision-X combines patient management, AI-assisted therapy planning and virtual reality experiences in one connected workspace.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/patients"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-[#102b3a] transition hover:bg-teal-200"
              >
                Explore the workspace <span className="ml-2" aria-hidden="true">→</span>
              </Link>
              <a
                href={vrDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <span className="mr-2" aria-hidden="true">🥽</span> Launch VR demo <span className="ml-2" aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-400">
              A project prototype for learning and exploration. It does not replace professional mental health care.
            </p>
          </div>
        </section>

        <section className="space-y-4" aria-labelledby="workspace-heading">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Explore Vision-X</p>
              <h2 id="workspace-heading" className="section-title text-2xl">Your workspace</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">Each area supports a different part of the therapy workflow.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {workspaceLinks.map((item) => (
              <Link
                key={item.title}
                to={item.link}
                className="app-card group flex min-h-52 flex-col p-5 transition duration-200 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-xl">{item.icon}</span>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.description}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-teal-700 group-hover:text-teal-900">
                  {item.action} <span className="ml-2 transition group-hover:translate-x-1" aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm" aria-labelledby="vr-heading">
          <div className="flex flex-col gap-5 p-5 sm:p-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Immersive experience</p>
              <h2 id="vr-heading" className="section-title text-2xl">Step inside the Vision-X VR environment</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Explore the Vision-X-Jain 3D experience directly here. Move around the virtual lobby and try the available therapy scenes.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0">
              <a
                href={vrDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#123b4b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5364]"
              >
                Launch VR demo <span className="ml-2" aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={() => setShowVrDemo((current) => !current)}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                aria-expanded={showVrDemo}
                aria-controls="vision-x-vr-demo"
              >
                {showVrDemo ? "Close preview" : "Preview here"}
              </button>
            </div>
          </div>

          {showVrDemo ? (
            <div id="vision-x-vr-demo" className="border-t border-slate-200 bg-slate-950 p-2 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-300 sm:px-2">
                <span>Vision-X-Jain · Interactive 3D demo</span>
                <span>Use your mouse, touch screen or a compatible VR headset to explore.</span>
              </div>
              <div className="overflow-hidden rounded-xl bg-black">
                <iframe
                  title="Vision-X-Jain interactive VR experience"
                  src={vrDemoUrl}
                  className="h-[420px] w-full border-0 sm:h-[560px] lg:h-[680px]"
                  allow="accelerometer; autoplay; gyroscope; xr-spatial-tracking; fullscreen"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <p className="px-1 pb-1 pt-3 text-xs leading-5 text-slate-400 sm:px-2">
                If the 3D scene does not load inside this window, use “Open in new tab” to launch it directly.
              </p>
            </div>
          ) : (
            <div className="border-t border-slate-100 bg-gradient-to-r from-slate-50 to-teal-50/60 px-5 py-5 sm:px-7">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-lg shadow-sm">🥽</span>
                <span>Launch the demo when you're ready. The 3D experience loads only when opened.</span>
              </div>
            </div>
          )}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
          <div className="app-card p-5 sm:p-7">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title text-2xl">A connected therapy workflow</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {workflow.map((item) => (
                <div key={item.number} className="relative">
                  <span className="text-xs font-bold tracking-widest text-teal-700">{item.number}</span>
                  <h3 className="mt-2 text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#17495a] to-[#246d70] p-6 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-teal-100">Continue exploring</p>
            <h2 className="mt-2 text-xl font-semibold">Start with a patient record</h2>
            <p className="mt-2 text-sm leading-6 text-teal-50/90">Add a patient, open the AI assistant and follow the therapy flow from one place.</p>
            <Link to="/patients" className="mt-6 inline-flex min-h-10 items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#17495a] transition hover:bg-teal-50">
              Go to patients <span className="ml-2" aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section aria-labelledby="activity-heading">
          <div className="mb-4">
            <p className="eyebrow">Overview</p>
            <h2 id="activity-heading" className="section-title text-2xl">Workspace activity</h2>
            <p className="mt-1 text-sm text-slate-500">A quick look at the data saved in this workspace.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard title="Patients" value={stats.patients} />
            <StatCard title="Completed Therapy" value={stats.completed} />
            <StatCard title="Pending Therapy" value={stats.pending} />
            <StatCard title="Today's Sessions" value={stats.todaySessions} />
            <StatCard title="AI Blueprints Generated" value={stats.blueprints} />
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
