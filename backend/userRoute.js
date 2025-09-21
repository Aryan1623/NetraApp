import express from "express";
const userRouter = express.Router();

import { registerUser, liveLocation, serveUser } from "./userController.js";

userRouter.post("/register", registerUser);
userRouter.post("/liveLocation", liveLocation);
userRouter.get("/serveUser", serveUser);


export default userRouter;