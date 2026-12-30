import { Router } from "express";
import userRoute from "./user.route.js";
import chatRoute from "./chat.route.js";

const appRoute = Router();

appRoute.use("/user", userRoute);   // domain/api/v1/user
appRoute.use("/chat", chatRoute);   // domain/api/v1/chat

export default appRoute;