import {Router} from "express";
import { getAllUsers, userSignup, userLogin } from "../controllers/user.controller.js";
import { signupValidator, validate, loginValidator } from "../utils/validators.js";
const userRoute = Router();

userRoute.get('/', getAllUsers);
userRoute.post("/signup", signupValidator, validate, userSignup);
userRoute.post("/login", loginValidator, validate, userLogin);

export default userRoute;