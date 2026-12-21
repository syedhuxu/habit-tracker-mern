/* eslint-disable no-unused-vars */
import { useContext } from "react";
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

  const { loading, setLoading, habit, setHabit } = context;

  const handleCreateHabit = async (title) => {
    setLoading(true);

    try {
      const response = await createHabit(title);
      setHabit(response.habit);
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
      setHabit(response.habit);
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
  return {
    loading,
    setLoading,
    habit,
    setHabit,
    handleCreateHabit,
    handleToggleHabit,
    handleGetHabits,
    handleDeleteHabit,
    handleRenameHabit,
  };
};
