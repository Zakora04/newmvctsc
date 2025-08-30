import { Router } from "express";
import express from "express";
import {
  login,
  signup,
  getOne,
  getAll,
  update,
  deleteOne,
  deleteAll,
} from "../controller/userController";

export const userRouter: Router = express();

userRouter.post("/signup", signup);
userRouter.post("/login", login);
userRouter.get("/getone/:id", getOne);
userRouter.get("/get-all-users", getAll);
userRouter.get("/update/:id", update);
userRouter.get("/delete/:id", deleteOne);
userRouter.get("/deleteAllUsers", deleteAll);
