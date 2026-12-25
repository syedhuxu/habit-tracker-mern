const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");

//--REGISTER-USER-API
authRouter.post("/register", authController.registerController);

//--LOGIN-USER-API
authRouter.post("/login", authController.loginController);

//--LOGIN-USER-API
authRouter.post("/logout", authController.logoutController);
authRouter.get("/get-me", identifyUser, getMeController);
module.exports = authRouter;
