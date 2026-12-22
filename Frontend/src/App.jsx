/* eslint-disable no-unused-vars */
import React from "react";
import AppRoutes from "./AppRoutes";
import { AuthProvider } from "./features/auth/Auth.context";
import "./global.scss";
import { HabitContextProvider } from "./features/habits/Habit.context";
const App = () => {
  return (
    <>
      <AuthProvider>
        <HabitContextProvider>
          <AppRoutes />
        </HabitContextProvider>
      </AuthProvider>
    </>
  );
};

export default App;
