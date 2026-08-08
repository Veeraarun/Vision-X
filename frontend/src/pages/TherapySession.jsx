import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import RecommendationPanel from "../components/therapy/RecommendationPanel";
import TherapyTimeline from "../components/therapy/TherapyTimeline";
import { readLocalJson } from "../services/storage";

export default function TherapySession() {
  const navigate = useNavigate();

  const [therapy] = useState(() => readLocalJson("therapyBlueprint"));
  const [patient] = useState(() => readLocalJson("selectedPatient"));

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-8">Therapy Session</h1>

      {!therapy || !patient ? (
        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h2 className="text-xl font-semibold mb-2">
            No Therapy Session Available
          </h2>

          <p className="text-gray-500">Complete an AI interview first.</p>
        </div>
      ) : (
        <>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Left Panel */}

          <div className="xl:col-span-4">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-5">Patient</h2>

              <div className="space-y-3">
                <p>
                  <strong>Name:</strong> {patient.name}
                </p>

                <p>
                  <strong>Age:</strong> {patient.age}
                </p>

                <p>
                  <strong>Diagnosis:</strong> {patient.diagnosis}
                </p>

                <p>
                  <strong>Goal:</strong> {patient.therapy_goal}
                </p>
              </div>
            </div>
          </div>

          {/* Middle */}

          <div className="xl:col-span-5">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-5">Therapy Blueprint</h2>

              <div className="space-y-3">
                <p>
                  🌳 <strong>Environment:</strong> {therapy.environment}
                </p>

                <p>
                  ☀️ <strong>Weather:</strong> {therapy.weather}
                </p>

                <p>
                  🎵 <strong>Music:</strong> {therapy.music}
                </p>

                <p>
                  ⏱ <strong>Duration:</strong> {therapy.duration} min
                </p>

                <p>
                  📈 <strong>Difficulty:</strong> {therapy.difficulty}/10
                </p>

                <p>
                  🐕 <strong>Objects:</strong> {(therapy.objects || []).join(", ")}
                </p>
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="xl:col-span-3">
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-6">Therapy</h2>

              <button
                onClick={() => navigate("/vr")}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-semibold"
              >
                🥽 Launch VR Therapy
              </button>

              <div className="mt-8">
                <h3 className="font-semibold mb-2">AI Reasoning</h3>

                <ul className="list-disc ml-5 text-gray-600 space-y-2">
                  <li>Environment chosen based on patient diagnosis.</li>

                  <li>Safe objects included to reduce anxiety.</li>

                  <li>Difficulty matched to patient's condition.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <RecommendationPanel therapy={therapy} />
        <TherapyTimeline therapy={therapy} active={3} />
        </>
      )}
    </DashboardLayout>
  );
}
