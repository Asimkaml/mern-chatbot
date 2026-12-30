import { Request, Response, NextFunction } from "express";
import User from "../models/user.model.js";
import { hash, compare } from "bcrypt"
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/token.js";
import { signup, login } from "../services/auth.js"
import { COOKIE_CONFIG } from "../config/config.js";
export const getAllUsers = async (req:Request, res:Response, next:NextFunction) =>{
    try{
        //get all users from database
        const users = await User.find();
        return res.status(200).json({message: "OK", users});
    }
    catch(error: unknown){
        // return res.status(500).json({message: "Failed", cause: (error as Error).message}); 
        next(error);
    }
    
}

export const userSignup = async (req:Request, res:Response, next:NextFunction) => {
    try{
        const { username, email, password } = req.body;
        //check if all fields are provided
        if(!username || !email || !password){
            throw new AppError("All fields are required", 400);
        }

        // store user and generate token
        res.clearCookie(COOKIE_CONFIG.name, {
            ...COOKIE_CONFIG.options,
            signed: true,
            path: COOKIE_CONFIG.options.path,
        }); 

        const { userId, token } = await signup(username, email, password)

        res.cookie(COOKIE_CONFIG.name, token, {
            ...COOKIE_CONFIG.options,
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            signed: true,
        })
        
        return res.status(201).json({message: "User created successfully", id: userId});

    }
    catch(error){
        next(error);
    }

}

export const userLogin = async (req:Request, res:Response, next:NextFunction) => {
    try {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new AppError("Email and password are required", 400);
    }

    // jwt implementation 

    const { token } = await login(email, password)

    res.cookie(COOKIE_CONFIG.name, token, {
        ...COOKIE_CONFIG.options,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        signed: true,
    })
    return res.status(200).json({ message: "Login successful" });
    } 
    catch (error: unknown) {
        next(error);
    }
}