/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { useHabit } from "../hooks/useHabit";
import Habit from "../components/Habit";
import HabitNav from "../components/HabitNav";
import "../style/HabitFeed.scss";

const HabitFeed = () => {
  const {
    loading,
    actionLoading,
    habitFeed,
    handleGetHabits,
    handleToggleHabit,
    handleRenameHabit,
    handleDeleteHabit,
  } = useHabit();

  useEffect(() => {
    handleGetHabits();
  }, [handleGetHabits]);

  if (loading || !habitFeed) {
    return (
      <main>
        <h1>Habits are loading...</h1>
      </main>
    );
  }

  return (
    <main className="habitFeed-page">
      <HabitNav />
      <div className="habitFeed-container">
        {habitFeed.map((habit) => (
          <Habit
            key={habit._id}
            habit={habit}
            loading={actionLoading}
            onToggle={handleToggleHabit}
            onRename={handleRenameHabit}
            onDelete={handleDeleteHabit}
          />
        ))}
      </div>
    </main>
  );
};

export default HabitFeed;
