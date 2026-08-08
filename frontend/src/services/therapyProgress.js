const STORE_KEY = "visionx_therapy_progress";

export const patientKey = (patient) => `${patient?.name || "unknown"}_${patient?.age || "unknown"}`;

const readStore = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
};

const writeStore = (store) => localStorage.setItem(STORE_KEY, JSON.stringify(store));

export const getPatientProgress = (patient) => readStore()[patientKey(patient)] || {
  interviews: [], blueprints: [], sessions: [], totalSeconds: 0,
};

const updatePatientProgress = (patient, update) => {
  const store = readStore();
  const key = patientKey(patient);
  const current = getPatientProgress(patient);
  store[key] = update(current);
  writeStore(store);
  return store[key];
};

export const recordInterview = (patient, answers) => updatePatientProgress(patient, (current) => ({
  ...current,
  interviews: [...current.interviews, { answers, completedAt: new Date().toISOString() }],
}));

export const recordBlueprint = (patient, blueprint) => updatePatientProgress(patient, (current) => ({
  ...current,
  blueprints: [...current.blueprints, { blueprint, generatedAt: new Date().toISOString() }],
}));

export const recordSession = (patient, seconds, completed) => updatePatientProgress(patient, (current) => ({
  ...current,
  totalSeconds: current.totalSeconds + seconds,
  sessions: [...current.sessions, { seconds, completed, completedAt: completed ? new Date().toISOString() : null }],
}));

export const getDashboardStats = (patients) => {
  const records = Object.values(readStore());
  const completed = records.filter((record) => record.sessions.some((session) => session.completed)).length;
  const blueprints = records.reduce((total, record) => total + record.blueprints.length, 0);
  const today = new Date().toDateString();
  const todaySessions = records.reduce((total, record) => total + record.sessions.filter((session) =>
    session.completedAt && new Date(session.completedAt).toDateString() === today,
  ).length, 0);
  return {
    patients: patients.length,
    completed,
    pending: Math.max(patients.length - completed, 0),
    todaySessions,
    blueprints,
  };
};
