const express = require("express");
const habitRouter = express.Router();
const habitController = require("../controllers/habit.controller");
const identifyUser = require("../middleware/auth.middleware.js");

// --CREATE-HABIT-API--
habitRouter.post(
  "/create-habit",
  identifyUser,
  habitController.createHabitController,
);

// --TOGGLE-DONE-API
habitRouter.patch(
  "/toggle/:id",
  identifyUser,
  habitController.toggleHabitController,
);

//--GET-HABITS-API--
habitRouter.get("/get", identifyUser, habitController.getHabitController);

//--DELETE-HABIT-API--
habitRouter.delete(
  "/delete/:id",
  identifyUser,
  habitController.deleteHabitController,
);

//--RENAME-HABIT-API--
habitRouter.patch(
  "/rename/:id",
  identifyUser,
  habitController.renameHabitController,
);
module.exports = habitRouter;
