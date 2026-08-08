import axios from "axios";
import { API_BASE_URL } from "../constants/api";

const STORE_KEY = "visionx_patients";

const readLocalPatients = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
  } catch {
    return [];
  }
};

const saveLocalPatients = (patients) => localStorage.setItem(STORE_KEY, JSON.stringify(patients));

export const createPatient = async (patientData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/patients`, patientData);
    return response.data;
  } catch {
    const patients = readLocalPatients();
    const patient = { ...patientData };
    saveLocalPatients([...patients, patient]);
    return { message: "Patient saved locally", patient };
  }
};

export const getPatients = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/patients`);
    return response.data;
  } catch {
    return readLocalPatients();
  }
};
