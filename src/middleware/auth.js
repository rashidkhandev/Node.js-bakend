import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../constants/index.js";

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Authentication is required.", status: 401 });
    }

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.userId = payload.id;
        return next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
            return res.status(401).json({ message: "Invalid or expired token.", status: 401 });
        }
        return next(error);
    }
};

export default authenticate;
