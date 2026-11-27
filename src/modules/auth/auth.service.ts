import bcrypt from "bcryptjs";
import type { LoginPayload, RegisterPayload } from "./auth.interface";
import { authRepository } from "./auth.repository";
import jwt from "jsonwebtoken";

async function createUserToDB(payload: RegisterPayload) {
    const result = await authRepository.createUserSQL(payload);
    return result;
}

async function loginUserToDB(payload: LoginPayload) {
    const { email, password } = payload;
    const result = await authRepository.loginUserSQL(email);
    console.log(result);

    if (result.rowCount === 0) {
        throw new Error("Invalid email or password", {
            cause: { code: 401 },
        });
    }

    const verifyPassword = await bcrypt.compare(
        password,
        result.rows[0].password,
    );

    if (!verifyPassword) {
        throw new Error("Invalid email or password", {
            cause: { code: 401 },
        });
    }

    delete result.rows[0].password;

    const user = result.rows[0];
    const authPayload = {
        id: user.id,
        email: user.email,
        role: user.role,
    };

    const token = jwt.sign(authPayload, `${process.env.JWT_SECRET_KEY}`, {
        expiresIn: "1d",
    });

    return {
        token,
        user,
    };
}

export const authService = {
    createUserToDB,
    loginUserToDB,
};
