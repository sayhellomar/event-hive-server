import type { Response } from "express";

export default function sendResponse(
    res: Response,
    statusCode: number,
    success: boolean,
    message: string,
    data?: any,
) {
    const response = {
        success,
        message,
        data,
    };
    res.status(statusCode).json({
        success,
        message,
        data,
    });
}
