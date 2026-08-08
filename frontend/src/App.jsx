import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Patients = lazy(() => import("./pages/Patients"));
const Reports = lazy(() => import("./pages/Reports"));
const Settings = lazy(() => import("./pages/Settings"));
const AIAssistant = lazy(() => import("./pages/AIAssistant"));
const LiveSession = lazy(() => import("./pages/LiveSession"));
const TherapySession = lazy(() => import("./pages/TherapySession"));
const VRTherapy = lazy(() => import("./pages/VRTherapy"));
const VRExperience = lazy(() => import("./pages/VRExperience"));

export default function App() {
  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">Preparing Vision-X...</div>}><Routes>
      <Route path="/" element={<Dashboard />} />

      <Route path="/patients" element={<Patients />} />

      <Route path="/reports" element={<Reports />} />

      <Route path="/settings" element={<Settings />} />

      <Route path="/ai" element={<AIAssistant />} />

      <Route path="/live" element={<LiveSession />} />

      <Route path="/therapy" element={<TherapySession />} />

      <Route path="/vr" element={<VRTherapy />} />

      <Route path="/vr-experience" element={<VRExperience />} />
    </Routes></Suspense>
  );
}
