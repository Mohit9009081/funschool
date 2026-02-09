import api from "../utils/api";


export const submitAdmissionForm = async (data) => {
  const response = await api.post("/admissions", data);
  return response.data;
};