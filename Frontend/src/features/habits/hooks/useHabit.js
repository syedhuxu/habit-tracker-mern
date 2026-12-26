/* eslint-disable no-unused-vars */
import { useContext, useCallback, useState } from "react";
import { HabitContext } from "../Habit.context";
import {
  createHabit,
  getHabits,
  toggleHabit,
  renameHabit,
  deleteHabit,
} from "../services/habit.api";

export const useHabit = () => {
  const context = useContext(HabitContext);
  const { loading, setLoading, habit, setHabit, habitFeed, setHabitFeed } =
    context;

  // Separate loading state for mutations so the page doesn't blink/unmount
  const [actionLoading, setActionLoading] = useState(false);

  const handleGetHabits = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getHabits();
      setHabitFeed(response.habits);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setHabitFeed]);

  const handleCreateHabit = async (title) => {
    setActionLoading(true);
    try {
      const response = await createHabit(title);
      setHabitFeed((prevHabits) => [response.habit, ...prevHabits]);
      return true;
    } catch (error) {
      console.log(error);
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleHabit = async (habitId) => {
    setActionLoading(true);
    try {
      const response = await toggleHabit(habitId);
      setHabitFeed((prevHabits) =>
        prevHabits.map((h) => (h._id === habitId ? response.habit : h)),
      );
    } catch (error) {
      console.log(error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteHabit = async (habitId) => {
    setActionLoading(true);
    try {
      await deleteHabit(habitId);
      setHabitFeed((prevHabits) => prevHabits.filter((h) => h._id !== habitId));
    } catch (error) {
      console.log(error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRenameHabit = async (habitId, title) => {
    setActionLoading(true);
    try {
      const response = await renameHabit(habitId, title);
      setHabitFeed((prevHabits) =>
        prevHabits.map((h) => (h._id === habitId ? response.habit : h)),
      );
      return true; // <-- Lets Habit.jsx close edit mode immediately!
    } catch (error) {
      console.log(error);
      return false;
    } finally {
      setActionLoading(false);
    }
  };

  return {
    loading,
    actionLoading,
    setLoading,
    habit,
    setHabit,
    habitFeed,
    setHabitFeed,
    handleCreateHabit,
    handleToggleHabit,
    handleGetHabits,
    handleDeleteHabit,
    handleRenameHabit,
  };
};
