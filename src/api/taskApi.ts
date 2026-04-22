import API from "./axios";
interface UpdateTaskData {
  title?: string;
  description?: string;
}

export const getTasksApi = () => API.get("/tasks");

export const createTaskApi = (data: { title: string; description: string }) =>
  API.post("/tasks", data);

export const updateTaskApi = (id: string, data: UpdateTaskData) =>
  API.put(`/tasks/${id}`, data);

export const deleteTaskApi = (id: string) => API.delete(`/tasks/${id}`);
