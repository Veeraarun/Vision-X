import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { API_BASE_URL } from "../../constants/api";

import {
  saveInterview,
  loadInterview,
  clearInterview,
} from "../../services/interviewStorage";
import { recordBlueprint, recordInterview } from "../../services/therapyProgress";

const QUESTIONS = [
  "On a scale of 1-10, how severe is the patient's anxiety?",
  "What are the patient's main triggers?",
  "What makes the patient feel safe or calm?",
  "How does the patient usually react emotionally during stressful situations?",
  "Are there any additional therapist observations before starting VR therapy?",
];

const createOfflineBlueprint = (patient) => {
  const diagnosis = patient.diagnosis?.toLowerCase() || "";
  const environment = diagnosis.includes("ptsd") ? "Quiet Beach" : diagnosis.includes("social") ? "Public Park" : diagnosis.includes("stress") ? "Mountain Lake" : "Nature Trail";
  return {
    therapy_type: "Virtual Reality Exposure Therapy", environment, difficulty: 4,
    weather: "Sunny", music: "Soft Nature Sounds", duration: 15,
    objects: ["Dog", "Trees", "Bench"],
    voice_guidance: ["Take a slow deep breath.", "Observe your surroundings calmly.", "Focus on your safe object.", "Continue breathing slowly.", "You are in a safe environment."],
    ai_source: "Offline AI",
  };
};

export default function AIChat({ patient, onBlueprintGenerated }) {
  const navigate = useNavigate();
  const [savedInterview] = useState(() => loadInterview(patient));
  const [currentQuestion, setCurrentQuestion] = useState(
    () => savedInterview?.currentQuestion ?? 0,
  );
  const [answers, setAnswers] = useState(() => savedInterview?.answers ?? []);
  const [answer, setAnswer] = useState("");
  const [therapy, setTherapy] = useState(() => savedInterview?.therapy ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (therapy) {
      onBlueprintGenerated(therapy);
    }
  }, [onBlueprintGenerated, therapy]);

  /* ---------------- AUTO SAVE ---------------- */

  useEffect(() => {
    saveInterview(patient, {
      currentQuestion,
      answers,
      therapy,
    });
  }, [patient, currentQuestion, answers, therapy]);

  /* ---------------- NEXT ---------------- */

  const handleNext = async (retry = false) => {
    const isRetry = retry === true;

    if (!isRetry && !answer.trim()) return;
    setError("");

    const updatedAnswers = isRetry ? answers : [
      ...answers,
      { question: QUESTIONS[currentQuestion], answer },
    ];

    if (!isRetry) {
      setAnswers(updatedAnswers);
      setAnswer("");
    }

    if (!isRetry && currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      return;
    }

    /* ---------- Generate Blueprint ---------- */

    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/ai/blueprint`, {
        patient,
        answers: updatedAnswers,
      });

      const generatedData = {
        ...response.data.therapy,
        ai_source: response.data.ai_source,
      };

      setTherapy(generatedData);

      localStorage.setItem("therapyBlueprint", JSON.stringify(generatedData));
      recordInterview(patient, updatedAnswers);
      recordBlueprint(patient, generatedData);

      onBlueprintGenerated(generatedData);
    } catch {
      const generatedData = createOfflineBlueprint(patient);
      setTherapy(generatedData);
      localStorage.setItem("therapyBlueprint", JSON.stringify(generatedData));
      recordInterview(patient, updatedAnswers);
      recordBlueprint(patient, generatedData);
      onBlueprintGenerated(generatedData);
    }

    setLoading(false);
  };

  const handleRestart = () => {
    clearInterview(patient);

    setCurrentQuestion(0);
    setAnswers([]);
    setAnswer("");
    setTherapy(null);

    onBlueprintGenerated(null);
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="app-card flex h-full flex-col p-6">
      <div className="mb-6 flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-sm font-bold text-white">AI</div><div><h2 className="text-xl font-bold text-slate-900">Clinical interview</h2><p className="text-sm text-slate-500">Guided assessment · autosaves securely</p></div></div>

      {/* Progress */}

      {!therapy && (
        <>
          <p className="text-gray-500 mb-2">
            Question {currentQuestion + 1} of {QUESTIONS.length}
          </p>

          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{
                width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`,
              }}
            />
          </div>
        </>
      )}

      {/* Conversation */}

      <div className="flex-1 overflow-y-auto">
        {answers.map((item, index) => (
          <div key={index} className="mb-5">
            <div className="mb-2 rounded-xl rounded-tl-sm bg-blue-50 p-3 text-sm text-slate-700">
              🤖 {item.question}
            </div>

            <div className="bg-green-100 rounded-lg p-3">👨‍⚕️ {item.answer}</div>
          </div>
        ))}

        {!therapy && !loading && (
          <div className="rounded-xl rounded-tl-sm bg-blue-50 p-4 text-sm text-slate-700">
            🤖 {QUESTIONS[currentQuestion]}
          </div>
        )}

        {loading && (
          <div className="bg-yellow-100 rounded-lg p-4 text-center">
            <h3 className="font-semibold">
              Vision-X AI is generating the therapy blueprint...
            </h3>
          </div>
        )}
      </div>

      {/* Answer Box */}

      {!therapy && !loading && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="interview-answer">Therapist response</label>
          <input
            id="interview-answer"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Therapist response..."
            className="flex-1 rounded-xl border border-slate-200 p-3 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
          />

          <button
            onClick={() => handleNext()}
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            {currentQuestion === QUESTIONS.length - 1 ? "Generate" : "Next"}
          </button>
        </div>
      )}

      {error && <div role="alert" className="mt-4 flex items-center justify-between rounded-lg bg-red-50 p-3 text-sm text-red-700"><span>{error}</span><button onClick={() => handleNext(true)} className="font-semibold underline">Retry</button></div>}

      {/* Completed */}

      {therapy && (
        <div className="mt-6 bg-green-100 rounded-xl p-4">
          <h3 className="font-bold text-green-700">✅ Interview Completed</h3>

          <p className="text-sm mt-2">
            Therapy Blueprint has been generated successfully.
          </p>

          <button
            onClick={() => navigate("/therapy")}
            className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            ▶ Continue to Therapy Session
          </button>

          <button
            onClick={handleRestart}
            className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
          >
            Restart Interview
          </button>
        </div>
      )}
    </div>
  );
}
