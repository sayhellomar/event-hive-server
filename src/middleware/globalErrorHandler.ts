import type { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError";
import sendResponse from "../utils/sendResponse";

export default function globalErrorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction,
) {
    let statusCode = 500;
    let message = "Internal server error";

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }

    if (err instanceof SyntaxError && "body" in err) {
        statusCode = 400;
        message = "Invalid JSON format";
    }
    sendResponse(res, statusCode, false, message);
}
