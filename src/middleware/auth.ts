import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";
import { pool } from "../db";
import jwt, { type JwtPayload } from "jsonwebtoken";
import AppError from "../errors/AppError";

export default function auth(...roles: Role[]) {
    return async function (req: Request, res: Response, next: NextFunction) {
        try {
            const token = req.headers.authorization as string;
            if (!token) {
                throw new AppError("Missing token", 401);
            }

            const verifyUser = jwt.verify(
                token,
                `${process.env.JWT_SECRET_KEY}`,
            ) as JwtPayload;

            const user = await pool.query(
                `
                SELECT id, role, email FROM users
                WHERE email = $1
            `,
                [verifyUser.email],
            );

            if (user.rowCount === 0) {
                throw new AppError("Validation failure", 400);
            }

            if (user.rows[0].role !== "organizer") {
                throw new AppError("Caller is not an organizer", 403);
            }
            req.user = verifyUser;
            next();
        } catch (error: any) {
            if (error.message === "jwt malformed") {
                throw new AppError("Invalid token", 401);
            }
            throw new AppError(error.message, 500);
        }
    };
}
