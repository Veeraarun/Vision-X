import { useState } from "react";
import { createPatient } from "../../services/patientService";

const emptyForm = { name: "", age: "", gender: "Male", diagnosis: "", therapy_goal: "", triggers: "", safe_objects: "" };

export default function ClinicalIntakeModal({ isOpen, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  if (!isOpen) return null;
  const update = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.diagnosis.trim() || !form.therapy_goal.trim() || !Number(form.age)) { setError("Name, age, diagnosis, and therapy goal are required."); return; }
    setLoading(true); setError("");
    try {
      await createPatient({ ...form, age: Number(form.age), triggers: form.triggers.split(",").map((value) => value.trim()).filter(Boolean), safe_objects: form.safe_objects.split(",").map((value) => value.trim()).filter(Boolean) });
      setForm(emptyForm);
      await onSuccess();
    } catch { setError("The intake could not be saved. Please check the connection and try again."); }
    setLoading(false);
  };
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" role="dialog" aria-modal="true" aria-labelledby="intake-title"><form onSubmit={submit} className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8"><div className="flex items-start justify-between"><div><p className="eyebrow">Patient care</p><h2 id="intake-title" className="mt-1 text-2xl font-bold">Clinical intake</h2><p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p></div><button type="button" onClick={onClose} className="rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-slate-100" aria-label="Close clinical intake">Close</button></div>{error && <p role="alert" className="mt-5 rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-700">{error}</p>}<div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="form-field">Patient name *<input required name="name" value={form.name} onChange={update} /></label><label className="form-field">Age *<input required min="1" name="age" type="number" value={form.age} onChange={update} /></label><label className="form-field">Gender<select name="gender" value={form.gender} onChange={update}><option>Male</option><option>Female</option><option>Other</option></select></label><label className="form-field">Primary diagnosis *<input required name="diagnosis" value={form.diagnosis} onChange={update} /></label><label className="form-field sm:col-span-2">Therapy goal *<input required name="therapy_goal" value={form.therapy_goal} onChange={update} /></label><label className="form-field sm:col-span-2">Triggers <input name="triggers" placeholder="Comma separated" value={form.triggers} onChange={update} /></label><label className="form-field sm:col-span-2">Safe objects <input name="safe_objects" placeholder="Comma separated" value={form.safe_objects} onChange={update} /></label></div><div className="mt-8 flex justify-end gap-3"><button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button><button disabled={loading} className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Saving intake..." : "Continue to AI"}</button></div></form></div>;
}
