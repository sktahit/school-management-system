import { Router } from "express";
import * as userController from "../controllers/user.controller.js";
// Middlewares

import { authorizeCreateUser } from "../middlewares/authorize.createuser.js";
import validate from "../middlewares/validate.middleware.js";
import { authMiddleWare } from "../middlewares/auth.middleWare.js";

// Validators
import { createUserValidator } from "../validators/auth.validator.js";

const userRouter = Router();

// Create User (Admin / Principal)
userRouter.post(
  "/createUser",
  authMiddleWare,
  createUserValidator,
  validate,
  authorizeCreateUser,
  userController.createUser,
);

// Login
userRouter.post("/login", userController.login);

// Generate new access token
userRouter.get("/access-token", userController.accessTokenGenerate);

// Logout
userRouter.post("/logout", userController.logout);

// Logout all devices
userRouter.post("/logout-All", userController.logoutAll);

export default userRouter;
