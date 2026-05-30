import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export const fetchTasks = async () => {
  const res = await axios.get(`${API_URL}/tasks`);
  return res.data;
};

export const createTask = async (taskData) => {
  const res = await axios.post(`${API_URL}/tasks`, taskData);
  return res.data;
};

export const updateTask = async (id, taskData) => {
  const res = await axios.put(`${API_URL}/tasks/${id}`, taskData);
  return res.data;
};

export const deleteTask = async (id) => {
  const res = await axios.delete(`${API_URL}/tasks/${id}`);
  return res.data;
};
