const express = require("express");
const app = express();
const authRouter = require("./routes/auth.route");
const habitRouter = require("./routes/habit.route");
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/habit", habitRouter);

module.exports = app;
