import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/habit",
  withCredentials: true,
});

// --CREATE-HABIT-API--
export const createHabit = async (title) => {
  const response = await api.post("/create-habit", {
    title,
  });
  return response.data;
};

//--GET-HABITS-API--
export const getHabits = async () => {
  const response = await api.get("/get");

  return response.data;
};

// --TOGGLE-DONE-API
export const toggleHabit = async (habitId) => {
  const response = await api.patch(`/toggle/${habitId}`);
  return response.data;
};

//--RENAME-HABIT-API--
export const renameHabit = async (habitId, newTitle) => {
  const response = await api.patch(`/rename/${habitId}`, { newTitle });
  return response.data;
};

//--DELETE-HABIT-API--
export const deleteHabit = async (habitId) => {
  const response = await api.delete(`/delete/${habitId}`);
  return response.data;
};
