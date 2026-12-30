import mongoose from "mongoose";
import { randomUUID } from "crypto";

const chatSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        default: randomUUID,
    },
    role: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    }
})

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    chats: [chatSchema]
},{
    timestamps: true
})

export default mongoose.model("User", userSchema);

