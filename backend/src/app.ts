import express from "express";
import {config} from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { errorHandler } from "./utils/errorHandler.js";

import appRoute from './routes/index.js'
config();
const app = express();

app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.json())

// only for development, remove in production
app.use(morgan('dev'))

app.use("/api/v1", appRoute)

app.use(errorHandler);
export default app;