import { pool } from "../../db";
import type { Event } from "./event.interface";

async function createEventSQL(paylaod: Event, id: number) {
    const { title, description, category, date, location, total_seats, price } =
        paylaod;
    const available_seats = total_seats;
    const organizer_id = id; // need to get the id from req.user
    const sql = await pool.query(
        `
        INSERT INTO events 
        (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
    `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            available_seats,
            price,
            organizer_id,
        ],
    );
    return sql;
}

export const eventRepository = {
    createEventSQL,
};
