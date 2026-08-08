export default function BlueprintPanel({ therapy }) {
  if (!therapy) {
    return (
      <div className="app-card p-6">
        <p className="eyebrow">Treatment plan</p><h2 className="mt-1 text-xl font-bold text-slate-900">Therapy blueprint</h2>
        <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm text-slate-500"><div className="mb-2 h-2 w-2 animate-pulse rounded-full bg-blue-500" />Waiting for AI recommendations…</div>
      </div>
    );
  }

  return (
    <div className="app-card p-6">

      <div className="flex justify-between items-center mb-5">

        <div><p className="eyebrow">Treatment plan</p><h2 className="mt-1 text-xl font-bold text-slate-900">Therapy blueprint</h2></div>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${
            therapy.ai_source === "Gemini AI"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {therapy.ai_source === "Gemini AI"
            ? "🟢 Gemini AI"
            : "🟡 Offline AI"}
        </span>

      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-700">

        <p>
          <strong>Therapy:</strong> {therapy.therapy_type}
        </p>

        <p>
          <strong>Environment:</strong> {therapy.environment}
        </p>

        <p>
          <strong>Difficulty:</strong> {therapy.difficulty}/10
        </p>

        <p>
          <strong>Weather:</strong> {therapy.weather}
        </p>

        <p>
          <strong>Music:</strong> {therapy.music}
        </p>

        <p>
          <strong>Duration:</strong> {therapy.duration} min
        </p>

        <p>
          <strong>Objects:</strong>{" "}
          {therapy.objects.join(", ")}
        </p>

        <div>
          <strong>Voice Guidance</strong>

          <ul className="list-disc ml-6 mt-2">

            {therapy.voice_guidance.map((item, index) => (
              <li key={index}>{item}</li>
            ))}

          </ul>

        </div>

      </div>

    </div>
  );
}
