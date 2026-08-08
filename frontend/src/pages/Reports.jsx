import DashboardLayout from "../layouts/DashboardLayout";
import { jsPDF } from "jspdf";
import { useState } from "react";
import { loadInterview } from "../services/interviewStorage";
import { getPatientProgress } from "../services/therapyProgress";
import { readLocalJson } from "../services/storage";

const minutes = (seconds) => `${Math.floor(seconds / 60)}m ${seconds % 60}s`;

const value = (text) => text || "Not recorded";

export default function Reports() {
  const [patient] = useState(() => readLocalJson("selectedPatient"));
  const [therapy] = useState(() => readLocalJson("therapyBlueprint"));
  const interview = patient ? loadInterview(patient) : null;
  const progress = patient ? getPatientProgress(patient) : null;
  const completed = progress?.sessions.some((session) => session.completed);
  const createPdf = () => {
    const doc = new jsPDF();
    doc.setFillColor(15, 76, 92); doc.rect(0, 0, 210, 35, "F");
    doc.setTextColor(255, 255, 255); doc.setFontSize(22); doc.text("VISION-X", 18, 18); doc.setFontSize(11); doc.text("Clinical Therapy Report", 18, 27);
    doc.setTextColor(30, 41, 59); doc.setFontSize(14); doc.text("Patient overview", 18, 50);
    doc.setFontSize(11);
    const lines = [
      `Patient: ${value(patient?.name)}     Age: ${value(patient?.age)}`,
      `Diagnosis: ${value(patient?.diagnosis)}`,
      `Therapy goal: ${value(patient?.therapy_goal)}`,
      `Status: ${completed ? "Therapy session completed" : "In progress"}`,
      `VR session duration: ${minutes(progress?.totalSeconds || 0)}`,
      `Blueprint: ${value(therapy?.therapy_type)} | ${value(therapy?.environment)}`,
      `AI recommendations: Continue paced breathing and gradual nature exposure.`,
      `Doctor notes: _________________________________________________`,
      `Report date: ${new Date().toLocaleDateString()}`,
    ];
    doc.text(lines, 18, 60, { maxWidth: 174, lineHeightFactor: 1.7 });
    return doc;
  };
  const download = () => createPdf().save(`vision-x-report-${patient?.name || "patient"}.pdf`);
  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-teal-700">Clinical documentation</p><h1 className="text-3xl font-bold text-slate-900">Therapy Report</h1></div><div className="flex gap-2"><button onClick={() => window.print()} className="rounded-lg border border-slate-300 px-4 py-2 font-medium hover:bg-slate-50">Print / Export PDF</button><button onClick={download} className="rounded-lg bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800">Download PDF</button></div></div>
        <article className="report-paper rounded-2xl bg-white p-8 shadow-lg sm:p-12">
          <header className="flex items-start justify-between border-b border-slate-200 pb-7"><div><div className="grid h-12 w-12 place-items-center rounded-xl bg-teal-700 font-bold text-white">VX</div><p className="mt-3 text-xl font-bold text-slate-900">Vision-X Care Centre</p><p className="text-sm text-slate-500">AI-assisted virtual reality therapy</p></div><div className="text-right text-sm text-slate-500"><p>THERAPY REPORT</p><p className="mt-2 font-medium text-slate-800">{new Date().toLocaleDateString()}</p></div></header>
          {!patient ? <p className="py-12 text-center text-slate-500">Select a patient and complete an interview to prepare a report.</p> : <div className="mt-8 grid gap-7 text-sm sm:grid-cols-2"><section><h2 className="report-heading">Patient details</h2><p><b>Name:</b> {patient.name}</p><p><b>Age:</b> {patient.age}</p><p><b>Diagnosis:</b> {patient.diagnosis}</p><p><b>Therapy goal:</b> {patient.therapy_goal}</p></section><section><h2 className="report-heading">Completion status</h2><p><b>Interview:</b> {interview?.therapy ? "Completed" : "Pending"}</p><p><b>Blueprint:</b> {therapy ? "Generated" : "Pending"}</p><p><b>VR therapy:</b> {completed ? "Completed" : "In progress"}</p><p><b>Total VR time:</b> {minutes(progress?.totalSeconds || 0)}</p></section><section><h2 className="report-heading">AI therapy blueprint</h2><p><b>Therapy:</b> {value(therapy?.therapy_type)}</p><p><b>Environment:</b> {value(therapy?.environment)}</p><p><b>Duration:</b> {value(therapy?.duration)} min</p><p><b>Guidance:</b> {therapy?.voice_guidance?.join(" ") || "Not recorded"}</p></section><section><h2 className="report-heading">AI recommendations</h2><p>Continue paced breathing and gentle grounding in a low-stimulation environment. Review progress before increasing difficulty.</p><h2 className="report-heading mt-5">Doctor notes</h2><div className="min-h-16 border-b border-dashed border-slate-300" /></section><section className="sm:col-span-2"><h2 className="report-heading">Clinical interview answers</h2>{interview?.answers?.length ? <ol className="space-y-3">{interview.answers.map((item, index) => <li key={index}><b>{item.question}</b><br />{item.answer}</li>)}</ol> : <p>No interview answers have been recorded.</p>}</section><section className="sm:col-span-2"><h2 className="report-heading">Patient history</h2><p>{progress?.interviews.length || 0} interview(s) · {progress?.blueprints.length || 0} blueprint(s) · {progress?.sessions.length || 0} session(s){progress?.sessions.at(-1)?.completedAt && ` · Last completion: ${new Date(progress.sessions.at(-1).completedAt).toLocaleDateString()}`}</p></section></div>}
        </article>
      </div>
    </DashboardLayout>
  );
}
