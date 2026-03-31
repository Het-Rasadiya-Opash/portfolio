import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const setAuthToken = (token?: string) => {
  if (token) {
    apiClient.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common.Authorization;
  }
};

export type User = { id: string; name: string; email: string };
export type Income = { _id: string; title: string; amount: number; category: string; date: string };
export type Investment = { _id: string; name: string; amount: number; type: string; date: string; description: string };

export const registerUser = (data: { name: string; email: string; password: string }) =>
  apiClient.post("/auth/register", data);

export const loginUser = (data: { email: string; password: string }) => apiClient.post("/auth/login", data);

export const fetchIncomes = () => apiClient.get<Income[]>("/income");
export const addIncome = (data: { title: string; amount: number; category: string; date: string }) =>
  apiClient.post("/income", data);
export const updateIncome = (id: string, data: { title: string; amount: number; category: string; date: string }) =>
  apiClient.put(`/income/${id}`, data);
export const deleteIncome = (id: string) => apiClient.delete(`/income/${id}`);

export const fetchInvestments = () => apiClient.get<Investment[]>("/investment");
export const addInvestment = (data: { name: string; amount: number; type: string; date: string; description: string }) =>
  apiClient.post("/investment", data);
export const updateInvestment = (id: string, data: { name: string; amount: number; type: string; date: string; description: string }) =>
  apiClient.put(`/investment/${id}`, data);
export const deleteInvestment = (id: string) => apiClient.delete(`/investment/${id}`);
