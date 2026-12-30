import { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { AppError } from "../utils/AppError.js";

export const errorHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = 500;
    let message = "Internal server error";

    if (error instanceof AppError) {
        statusCode = error.statusCode;
        message = error.message;
    }

    // MongoDB duplicate key error
    else if (
        error instanceof mongoose.mongo.MongoServerError &&
        error.code === 11000
    ) {
        statusCode = 409;
        message = "A user with this information already exists";
    }

    // Unexpected JavaScript errors
    else if (error instanceof Error) {
        console.error(error);
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};