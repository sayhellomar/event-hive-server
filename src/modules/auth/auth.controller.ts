import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

async function createUser(req: Request, res: Response) {
    try {
        const result = await authService.createUserToDB(req.body);
        sendResponse(
            res,
            201,
            true,
            "User registered successfully",
            result.rows[0],
        );
    } catch (error: any) {
        if (error.code === "23505") {
            return sendResponse(res, 409, false, "Email already registered");
        }
        sendResponse(res, 400, false, error.message);
    }
}

async function loginUser(req: Request, res: Response) {
    try {
        const result = await authService.loginUserToDB(req.body);
        sendResponse(res, 200, true, "Login successful", result);
    } catch (error: any) {
        sendResponse(res, error?.cause?.code || 400, false, error.message);
    }
}

export const authController = {
    createUser,
    loginUser,
};
