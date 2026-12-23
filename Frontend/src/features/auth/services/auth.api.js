/* eslint-disable no-unused-vars */
import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true, //Yeh browser ko cross-origin requests mein credentials, jaise cookies, include karne ki permission deta hai.
});

// API / Services Layer – Backend se communication.

export const register = async (username, email, password) => {
  try {
    const response = await api.post("/register", {
      //response = Axios ka complete response object.
      username,
      email,
      password,
    });
    return response.data; //response.data = Backend se aaya actual response body.
  } catch (error) {
    console.log(error);
  }
};

export const login = async (email, password) => {
  try {
    const response = await api.post("/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const logout = async () => {
  try {
    const response = await api.post("/logout");
    localStorage.removeItem("user");
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
