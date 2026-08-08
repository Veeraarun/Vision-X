import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import ClinicalIntakeModal from "../components/patients/ClinicalIntakeModal";
import { getPatients } from "../services/patientService";

export default function Patients() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [query, setQuery] = useState("");

  const loadPatients = async () => {
    try {
      const data = await getPatients();

      setPatients(data);
      setLoadError("");

      // Clear stale selected patient if database is empty
      if (data.length === 0) {
        localStorage.removeItem("selectedPatient");
      }
    } catch {
      setLoadError("Patient records could not be loaded. Please try again.");
    }
  };

  useEffect(() => {
    let active = true;

    const fetchPatients = async () => {
      try {
        const data = await getPatients();
        if (!active) return;

        setPatients(data);
        setLoadError("");
        if (data.length === 0) {
          localStorage.removeItem("selectedPatient");
        }
      } catch {
        setLoadError("Patient records could not be loaded. Please try again.");
      }
    };

    void fetchPatients();
    return () => {
      active = false;
    };
  }, []);

  const handleSuccess = async () => {
    setShowModal(false);
    await loadPatients();
  };

  const startInterview = (patient) => {
    localStorage.setItem("selectedPatient", JSON.stringify(patient));

    navigate("/ai");
  };

  const getPatientStatus = (patient) => {
    const key = `interview_${patient.name}_${patient.age}`;

    const saved = localStorage.getItem(key);

    if (!saved) {
      return "pending";
    }

    try {
      const interview = JSON.parse(saved);
      return interview.therapy ? "completed" : "pending";
    } catch {
      localStorage.removeItem(key);
      return "pending";
    }
  };
  const filteredPatients = patients.filter((patient) => `${patient.name} ${patient.diagnosis} ${patient.therapy_goal}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <DashboardLayout>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Patient care</p><h1 className="text-3xl font-bold text-slate-900">Patients</h1><p className="mt-1 text-sm text-slate-500">Manage clinical intakes and begin AI-assisted assessments.</p></div>

        <button
          onClick={() => setShowModal(true)}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + New Clinical Intake
        </button>
      </div>
      {loadError && <div role="alert" className="mb-4 flex items-center justify-between rounded-xl bg-red-50 p-4 text-red-700"><span>{loadError}</span><button onClick={loadPatients} className="font-semibold underline">Retry</button></div>}

      <div className="app-card overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4"><label className="sr-only" htmlFor="patient-search">Search patients</label><input id="patient-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by patient, diagnosis, or goal" className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-blue-500 focus:bg-white sm:max-w-sm" /><span className="text-sm text-slate-500">{filteredPatients.length} patient{filteredPatients.length === 1 ? "" : "s"}</span></div>
        <table className="w-full">
          <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Age</th>
              <th className="text-left p-4">Diagnosis</th>
              <th className="text-left p-4">Therapy Goal</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-10 text-center text-slate-500">
                  <p className="font-medium text-slate-700">{query ? "No matching patients" : "Your patient list is ready for its first clinical intake."}</p>
                  <p className="mt-1 text-sm">{query ? "Try a different search term." : "Use the button above to add a patient."}</p>
                </td>
              </tr>
            ) : (
              filteredPatients.map((patient, index) => (
                <tr key={index} className="border-t border-slate-100 odd:bg-slate-50/40 hover:bg-blue-50/40">
                  <td className="p-4">{patient.name}</td>
                  <td className="p-4">{patient.age}</td>
                  <td className="p-4">{patient.diagnosis}</td>
                  <td className="p-4">{patient.therapy_goal}</td>

                  <td className="p-4">
                    {getPatientStatus(patient) === "completed" ? (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        🟢 Blueprint Ready
                      </span>
                    ) : (
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                        🟡 Interview Pending
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => startInterview(patient)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                    >
                      Start AI Interview
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ClinicalIntakeModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={handleSuccess}
      />
    </DashboardLayout>
  );
}
