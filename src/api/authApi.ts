import API from "./axios";

export const registerApi = (data: {
  name: string;
  email: string;
  password: string;
}) => API.post("/auth/register", data);

export const loginApi = (data: {
  email: string;
  password: string;
}) => API.post("/auth/login", data);