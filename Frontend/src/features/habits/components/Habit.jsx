/* eslint-disable no-unused-vars */
import React from "react";
import "../style/Habit.scss";

const Habit = ({ habit, loading }) => {
  return (
    <div className="habit">
      <h1>{habit.title}</h1>
      <p>{habit.streaks}</p>
      <button>Done Today</button>
      <div className="bottom">
        <button>Rename</button>
        <button>Delete</button>
      </div>
    </div>
  );
};

export default Habit;
