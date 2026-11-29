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

            if (!roles.includes(user.rows[0].role)) {
                throw new AppError("Unauthorized", 403);
            }
            req.user = verifyUser;
            next();
        } catch (error: unknown) {
            if (error instanceof AppError) {
                return next(error);
            }
            if (error instanceof jwt.TokenExpiredError) {
                return next(new AppError("Token has expired", 401));
            }

            if (error instanceof jwt.JsonWebTokenError) {
                return next(new AppError("Invalid token", 401));
            }

            if (error instanceof jwt.NotBeforeError) {
                return next(new AppError("Token is not active yet", 401));
            }
            return next(new AppError("Internal server error", 500));
        }
    };
}
