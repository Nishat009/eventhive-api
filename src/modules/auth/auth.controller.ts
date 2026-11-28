import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import { authService } from "./auth.service";

const signup = async (req: Request, res: Response): Promise<void> => {
    const data = await authService.signup(req.body);
    sendResponse(res, {
        statusCode: 201,
        message: "User registered successfully",
        data,
    });
}
const login = async (req: Request, res: Response): Promise<void> => {
    const data = await authService.login(req.body);
    sendResponse(res, {
        statusCode: 200,
        message: "User logged in successfully",
        data,
    });
}
export const authController = {
    signup,
    login,
};