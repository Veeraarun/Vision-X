import axios from "axios";
import { API_BASE_URL } from "../constants/api";

export const startInterview = async (patient, conversation) => {
  const response = await axios.post(
    `${API_BASE_URL}/ai/interview`,
    {
      patient,
      conversation,
    }
  );

  return response.data;
};