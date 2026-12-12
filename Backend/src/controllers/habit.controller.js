const habitModel = require("../models/habit.model");

const createHabitController = async (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const habit = await habitModel.create({
    title,
    author: req.user.id,
  });

  res.status(201).json({
    message: "Habit Created Successfully",
    habit,
  });
};

module.exports = {
  createHabitController,
};
