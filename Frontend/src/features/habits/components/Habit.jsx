/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import "../style/Habit.scss";
import { useHabit } from "../hooks/useHabit";

const Habit = ({ habit, loading, onToggle, onRename, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(habit.title);

  const {
    habitFeed,
    handleGetHabits,
    handleToggleHabit,
    handleRenameHabit,
    handleDeleteHabit,
  } = useHabit();

  const handleRename = async (e) => {
    e.preventDefault();

    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) return;

    if (trimmedTitle === habit.title.trim()) {
      setIsEditing(false);
      return;
    }

    const success = await onRename(habit._id, trimmedTitle);

    if (success) {
      setIsEditing(false);
    }
  };

  return (
    <div className="habit">
      {isEditing ? (
        <form onSubmit={handleRename}>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            Save
          </button>

          <button
            type="button"
            onClick={() => {
              setNewTitle(habit.title);
              setIsEditing(false);
            }}
          >
            Cancel
          </button>
        </form>
      ) : (
        <h1>{habit.title}</h1>
      )}

      <p>{habit.streaks}</p>

      <button onClick={() => onToggle(habit._id)} disabled={loading}>
        Done Today
      </button>

      <div className="bottom">
        <button
          onClick={() => {
            setNewTitle(habit.title);
            setIsEditing(true);
          }}
        >
          Rename
        </button>

        <button onClick={() => onDelete(habit._id)} disabled={loading}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default Habit;
