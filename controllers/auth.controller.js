import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { JWT_EXPIRES_IN, JWT_SECRET } from "../config/env.js";

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession(); // session of mongoose transation
    // atomic operation -> either all the operations are successful or none of them are successfully
    session.startTransaction();

    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if(existingUser) {
            const error = new Error('User already exist');
            error.statusCode = 409;
            throw error;
        }

        // hash pass for new user
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create([
            {
                name,
                email,
                password: hashedPassword
            }
        ], { session });

        const token = jwt.sign(
            { userId: newUser[0]._id },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN}
        );

        await session.commitTransaction(); // if all the operations are successful, then we will commit the transaction
        session.endSession();

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: {
                token,
                user: newUser[0]
            }
        });
    } catch(err) {
        await session.abortTransaction(); // if any of the operation fails, then we will abort the transaction
        session.endSession(); // end the session
        next(err);
    }
}

export const signIn = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if(!existingUser) {
            const error = new Error('Invalid User');
            error.statusCode = 401;
            throw error;
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if(!isPasswordValid) {
            const error = new Error('Invalid Password');
            error.statusCode = 401;
            throw error;
        }

        const token = jwt.sign(
            { userId: existingUser._id },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN}
        );

        res.status(200).json({
            success: true,
            message: 'User signed in successfully',
            data: {
                token,
                user: existingUser
            }
        });

    } catch(err) {
        next(err);
    }
}

export const signOut = async (req, res, next) => {
    
}