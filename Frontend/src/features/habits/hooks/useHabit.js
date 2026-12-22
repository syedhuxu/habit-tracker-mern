/* eslint-disable no-unused-vars */
import { useContext, useEffect } from "react";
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

  const handleCreateHabit = async (title) => {
    setLoading(true);

    try {
      const response = await createHabit(title);
      setHabitFeed([response.habit, ...habitFeed]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleHabit = async (habitIdf) => {
    setLoading(true);

    try {
      const response = await toggleHabit(habitIdf);
      setHabit(response.habit);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetHabits = async () => {
    setLoading(true);

    try {
      const response = await getHabits();
      setHabitFeed(response.habits);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHabit = async (habitIdf) => {
    setLoading(true);

    try {
      const response = await deleteHabit(habitIdf);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRenameHabit = async (habitIdf) => {
    setLoading(true);

    try {
      const response = await renameHabit(habitIdf);
      setHabit(response.habit);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGetHabits();
  }, []);
  return {
    loading,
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
