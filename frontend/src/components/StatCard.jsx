import { useEffect, useState } from "react";

export default function StatCard({
  title,
  value,
}) {
  const [displayValue, setDisplayValue] = useState(0);
  useEffect(() => {
    const numeric = Number(value) || 0;
    const start = performance.now();
    const frame = (time) => {
      const fraction = Math.min((time - start) / 500, 1);
      setDisplayValue(Math.round(numeric * fraction));
      if (fraction < 1) requestAnimationFrame(frame);
    };
    const id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <div className="app-card p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">

      <h3 className="text-gray-500">
        {title}
      </h3>

      <p className="mt-3 text-3xl font-bold text-slate-900">
        {displayValue}
      </p>

    </div>
  );
}
