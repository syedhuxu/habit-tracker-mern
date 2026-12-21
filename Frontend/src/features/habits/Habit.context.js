/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from "react";

export const HabitContext = createContext();

export const HabitContextProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [habit, setHabit] = useState(null);
  const [habitFeed, setHabitFeed] = useState(null);

  return (
    <HabitContext.Provider
      value={{ loading, setLoading, habit, setHabit, habitFeed, setHabitFeed }}
    >
      {children}
    </HabitContext.Provider>
  );
};
