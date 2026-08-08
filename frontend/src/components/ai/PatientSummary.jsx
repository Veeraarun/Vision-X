export default function PatientSummary({ patient }) {
  if (!patient) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        <p>No patient selected.</p>
      </div>
    );
  }

  return (
    <div className="app-card p-6">
      <p className="eyebrow">Clinical profile</p><h2 className="mt-1 text-xl font-bold text-slate-900">Patient summary</h2>

      <div className="mt-5 space-y-3 text-sm">
        <p><span className="summary-label">Name</span>{patient.name}</p>
        <p><span className="summary-label">Age</span>{patient.age}</p>
        <p><span className="summary-label">Diagnosis</span>{patient.diagnosis}</p>
        <p><span className="summary-label">Goal</span>{patient.therapy_goal}</p>
      </div>
    </div>
  );
}
