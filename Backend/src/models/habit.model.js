const mongoose = require("mongoose");
const habitSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    completedDates: {
      type: [String],
      default: [],
    },
    author: {
      ref: "users",
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "UserId is required for creating a habit"],
    },
  },
  {
    timestamps: true,
  },
);

const habitModel = mongoose.model("habits", habitSchema);
module.exports = habitModel;
