import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import PatientSummary from "../components/ai/PatientSummary";
import AIChat from "../components/ai/AIChat";
import BlueprintPanel from "../components/ai/BlueprintPanel";
import { readLocalJson } from "../services/storage";

export default function AIAssistant() {
  const [therapy, setTherapy] = useState(null);

  const patient = readLocalJson("selectedPatient");

  if (!patient) {
    return (
      <DashboardLayout>
        <h1 className="text-3xl font-bold mb-6">
          AI Clinical Assistant
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-10 text-center">

          <h2 className="text-2xl font-bold mb-4">
            No Patient Selected
          </h2>

          <p className="text-gray-500">
            Please go to the Patients page and click
            <strong> Start AI Interview </strong>
            for a patient.
          </p>

        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="mb-7"><p className="eyebrow">AI-supported care</p><h1 className="mt-1 text-3xl font-bold text-slate-900">AI Clinical Assistant</h1><p className="mt-2 text-sm text-slate-500">Capture a structured clinical conversation and generate an evidence-informed therapy blueprint.</p></div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

        {/* Patient Summary */}
        <div className="xl:col-span-3">
          <PatientSummary patient={patient} />
        </div>

        {/* AI Interview */}
        <div className="xl:col-span-6">
          <AIChat
            patient={patient}
            onBlueprintGenerated={setTherapy}
          />
        </div>

        {/* Therapy Blueprint */}
        <div className="xl:col-span-3">
          <BlueprintPanel therapy={therapy} />
        </div>

      </div>

    </DashboardLayout>
  );
}
