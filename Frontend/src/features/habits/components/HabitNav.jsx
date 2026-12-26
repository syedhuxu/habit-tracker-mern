/* eslint-disable no-unused-vars */
import React from "react";
import { useState } from "react";
import { useHabit } from "../hooks/useHabit";
import "../style/HabitNav.scss";
import { useAuth } from "../../../features/auth/hooks/useAuth";
const HabitNav = () => {
  const [title, setTitle] = useState("");

  const { habitFeed = [], handleCreateHabit, actionLoading } = useHabit();
  const { handleLogout } = useAuth();

  // Compute live counts from habitFeed
  const totalHabits = habitFeed.length;
  const completedToday = habitFeed.filter(
    (habit) => habit.isCompleted || habit.completedToday,
  ).length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const success = await handleCreateHabit(trimmed);
    if (success) {
      setTitle("");
    }
  };

  return (
    <div className="nav-wrapper">
      <div className="top">
        <h1>Habit Tracker</h1>
        <div className="right">
          <div className="status">
            Done Today {completedToday}/{totalHabits}
          </div>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="bottom">
        <h2>New Habit</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e,g 30min DSA"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={actionLoading}
          />
          <button type="submit" disabled={actionLoading}>
            {actionLoading ? "Adding..." : "Add Habit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default HabitNav;
