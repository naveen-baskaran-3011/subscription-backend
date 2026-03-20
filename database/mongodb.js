import mongoose from 'mongoose';
import { DB_URI, NODE_ENV } from '../config/env.js';

if(!DB_URI) {
    throw new Error(`DB_URI is not defined inside .env.${NODE_ENV}.local file`);
}

export const connectDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log('Connected to MongoDB successfully in ' + NODE_ENV + ' mode');
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};