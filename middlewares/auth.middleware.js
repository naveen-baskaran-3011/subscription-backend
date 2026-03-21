import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import User from "../models/user.model.js";

const authorize = async (req, res, next) => {
    try {
        let token;

        if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if(!token) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        // decode with same secret key used while creating it
        const decoded = jwt.verify(token, JWT_SECRET);

        // jwt token created with userId as key in an object in auth.controller.js
        const user = await User.findById(decoded.userId)
        if(!user) {
            return res.status(401).json({
                message: 'Unauthorized'
            });
        }

        req.user = user; // to access the user in the next middleware or controller
        next();
    } catch(err) {
        res.status(401).json({
            error: err.message,
            message: 'Unauthorized'
        });
    }
}

export default authorize;