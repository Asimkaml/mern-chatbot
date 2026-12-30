import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";
import { hash, compare } from "bcrypt"
import { AppError } from "../utils/AppError.js";    
import { generateToken } from "../utils/token.js";

export const signup = async (username: string, email: string, password: string) => {

    const existingUser = await User.findOne({email});
    if (existingUser) {
        throw new AppError("User already exists", 400);
    }
    // hash the password
    const saltRounds = 10;
    const hashedPassword = await hash(password, saltRounds);
    
    const user = await User.create({
        username,
        email,
        password: hashedPassword
    })

    // Generate JWT
    
    const token = generateToken(
        user._id.toString(),
        user.email,
        "7d"
    );

    return {
        userId: user._id.toString(),
        token
    };
}

export const login = async ( email: string, password: string) => {
    const user = await User.findOne({
        email: email
    }).select("+password");

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    // Compare passwords
    const isPasswordValid = await compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new AppError("Invalid email or password", 401);
    }

    // Generate JWT
    const token = generateToken(
        user._id.toString(),
        user.email,
        "7d"
    );

    return { token };
}