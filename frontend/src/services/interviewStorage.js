export const getInterviewKey = (patient) => {
  return `interview_${patient.name}_${patient.age}`;
};

export const saveInterview = (patient, data) => {
  localStorage.setItem(
    getInterviewKey(patient),
    JSON.stringify(data)
  );
};

export const loadInterview = (patient) => {
  const data = localStorage.getItem(
    getInterviewKey(patient)
  );

  if (!data) return null;

  try {
    return JSON.parse(data);
  } catch {
    localStorage.removeItem(getInterviewKey(patient));
    return null;
  }
};

export const clearInterview = (patient) => {
  localStorage.removeItem(
    getInterviewKey(patient)
  );
};
