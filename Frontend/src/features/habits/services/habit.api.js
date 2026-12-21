import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/habit",
  withCredentials: true,
});

// --CREATE-HABIT-API--
export const createHabit = async (title) => {
  try {
    const response = await api.post("/create-habit", {
      title,
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

//--GET-HABITS-API--
export const getHabits = async () => {
  try {
    const response = await api.get("/get");

    return response.data;
  } catch (error) {
    console.log(error);
  }
};

// --TOGGLE-DONE-API
export const toggleHabit = async (habitId) => {
  try {
    const response = await api.post(`/toggle${habitId}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

//--RENAME-HABIT-API--
export const renameHabit = async (habitId) => {
  try {
    const response = await api.post(`/rename${habitId}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

//--DELETE-HABIT-API--
export const deleteHabit = async (habitId) => {
  try {
    const response = await api.post(`/delete${habitId}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
