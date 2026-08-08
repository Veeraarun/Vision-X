import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import { getPatients } from "../services/patientService";
import { getDashboardStats } from "../services/therapyProgress";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({ patients: 0, completed: 0, pending: 0, todaySessions: 0, blueprints: 0 });
  useEffect(() => { getPatients().then((patients) => setStats(getDashboardStats(patients))).catch(() => setStats(getDashboardStats([]))); }, []);
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Patients" value={stats.patients} />
        <StatCard title="Completed Therapy" value={stats.completed} />
        <StatCard title="Pending Therapy" value={stats.pending} />
        <StatCard title="Today's Sessions" value={stats.todaySessions} />
        <StatCard title="AI Blueprints Generated" value={stats.blueprints} />
      </div>
      <section className="mt-8 grid gap-6 lg:grid-cols-3"><div className="app-card p-6 lg:col-span-2"><div className="flex items-center justify-between"><div><p className="eyebrow">Care overview</p><h2 className="section-title">Recent clinical activity</h2></div><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">Live workspace</span></div><div className="mt-6 space-y-4"><div className="activity-row"><span className="activity-mark bg-emerald-500" /><p><b>Therapy workflow ready</b><br /><small>Continue a patient journey from clinical intake to report.</small></p></div><div className="activity-row"><span className="activity-mark bg-blue-500" /><p><b>AI-assisted plans</b><br /><small>Blueprints and guidance remain available in each session.</small></p></div></div></div><div className="app-card bg-gradient-to-br from-blue-700 to-cyan-700 p-6 text-white"><p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-100">Quick action</p><h2 className="mt-2 text-xl font-semibold">Start a new clinical intake</h2><p className="mt-2 text-sm text-blue-100">Add a patient and begin a structured AI-assisted assessment.</p><Link to="/patients" className="mt-6 inline-flex rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm hover:bg-blue-50">Open patients</Link></div></section>

    </DashboardLayout>
  );
}
