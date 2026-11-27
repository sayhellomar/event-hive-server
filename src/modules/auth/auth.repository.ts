import { pool } from "../../db";
import bcrypt from "bcryptjs";
import type { LoginPayload, RegisterPayload } from "./auth.interface";

async function createUserSQL(payload: RegisterPayload) {
    const { name, email, password, role } = payload;
    const hashPassword = await bcrypt.hash(password, 10);

    const sql = await pool.query(
        `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, COALESCE($4, 'attendee'))
        RETURNING id, name, role, created_at, updated_at
    `,
        [name, email, hashPassword, role],
    );
    return sql;
}

async function loginUserSQL(email: string) {
    const sql = pool.query(
        `
        SELECT id, name, email, password, role FROM users
        WHERE email = $1
    `,
        [email],
    );
    return sql;
}

export const authRepository = {
    createUserSQL,
    loginUserSQL,
};
