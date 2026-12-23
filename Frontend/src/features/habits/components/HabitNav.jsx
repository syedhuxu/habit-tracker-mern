/* eslint-disable no-unused-vars */
import React from "react";
import { useState } from "react";
import { useHabit } from "../hooks/useHabit";
import "../style/HabitNav.scss";
import { useAuth } from "../../../features/auth/hooks/useAuth";
const HabitNav = () => {
  const [title, settitle] = useState("");

  const { handleCreateHabit } = useHabit();
  const { handleLogout } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleCreateHabit(title);
  };

  return (
    <div className="nav-wrapper">
      <div className="top">
        <h1>Habit Tracker</h1>
        <div className="right">
          <div className="status">Done Today 2/3</div>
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
            onChange={(e) => {
              settitle(e.target.value);
            }}
          />
          <button>Add Habit</button>
        </form>
      </div>
    </div>
  );
};

export default HabitNav;
