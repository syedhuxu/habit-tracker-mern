const express = require("express");
const habitRouter = express.Router();
const habitController = require("../controllers/habit.controller");
const identifyUser = require("../middleware/auth.middleware.js");

habitRouter.post(
  "/create-habit",
  identifyUser,
  habitController.createHabitController,
);

module.exports = habitRouter;
