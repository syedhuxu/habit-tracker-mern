const habitModel = require("../models/habit.model");
const { formatHabit, getDateKey } = require("../../utils/formatHabit");

const createHabitController = async (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const habit = await habitModel.create({
    title: title.trim(),
    author: req.user.id,
  });

  res.status(201).json({
    message: "Habit Created Successfully",
    habit: formatHabit(habit),
  });
};

const getHabitController = async (req, res) => {
  const habits = await habitModel.find({
    author: req.user.id,
  });

  return res.status(200).json({
    message: "Habits Fetched Successfully",
    habits: habits.map(formatHabit),
  });
};

const toggleHabitController = async (req, res) => {
  const habit = await habitModel.findOne({
    _id: req.params.id,
    author: req.user.id,
  });

  if (!habit) {
    return res.status(404).json({
      message: "Unauthorized access of forbidden request",
    });
  }

  const todayDate = getDateKey(new Date());

  if (habit.completedDates.includes(todayDate)) {
    habit.completedDates = habit.completedDates.filter((d) => d !== todayDate);
  } else {
    habit.completedDates.push(todayDate);
  }

  await habit.save();

  res.status(200).json({
    message: "Habit Toggled",
    habit: formatHabit(habit),
  });
};

const deleteHabitController = async (req, res) => {
  const habit = await habitModel.findOne({
    _id: req.params.id,
    author: req.user.id,
  });

  if (!habit) {
    return res.status(404).json({
      message: "Habit Not Found Or Invalid User",
    });
  }

  await habitModel.findByIdAndDelete(habit._id);

  res.status(200).json({
    message: "Habit deleted",
  });
};

const renameHabitController = async (req, res) => {
  try {
    const { newTitle } = req.body;

    if (!newTitle || !newTitle.trim()) {
      return res.status(400).json({
        message: "New habit name is required",
      });
    }

    const updatedHabit = await habitModel.findOneAndUpdate(
      { _id: req.params.id, author: req.user.id },
      { title: newTitle.trim() },
      { returnDocument: "after" },
    );

    if (!updatedHabit) {
      return res.status(404).json({
        message: "Habit Not Found Or Invalid User",
      });
    }

    return res.status(200).json({
      message: "Habit renamed successfully",
      habit: formatHabit(updatedHabit),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error while renaming habit",
      error: error.message,
    });
  }
};

module.exports = {
  createHabitController,
  toggleHabitController,
  getHabitController,
  deleteHabitController,
  renameHabitController,
};
