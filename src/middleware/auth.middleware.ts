import { RequestHandler } from "express";
import { UserRole } from "../modules/auth/auth.interface";
import { AppError } from "../utils/appError";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
const iUserRole =(value: unknown): value is UserRole => 
     value === "attendee" || value === "organizer";
export const authenticate: RequestHandler = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.trim()) {
        throw new AppError(401, "Authorization header missing", );
    }
    const token = authHeader.trim().replace(/^Bearer\s+/i, "");
    if (!token) {
        throw new AppError(401, "Token missing");
    }
    let decode:unknown;
    try {
        decode = jwt.verify(token, env.JWT_SECRET);
    } catch (error) {
        throw new AppError(401, "Invalid token");
    }
    if(typeof decode !== "object" || decode === null || !("id" in decode) || !("role" in decode) || typeof decode.id !== "string" || !iUserRole(decode.role)) {
        throw new AppError(401, "Invalid token payload");
    }
    req.user = { id: decode.id, role: decode.role };
    next();
}

export const authorize = (...roles: UserRole[]): RequestHandler => {
    return (req, _res, next) => {
        if (!req.user ) {
            throw new AppError(401, "User not authenticated");
        }
        if (!roles.includes(req.user.role)) {
            throw new AppError(403, "Insufficient permissions");
        }
        next();
    };
}