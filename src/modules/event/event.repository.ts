import { pool } from "../../db";
import type { Event } from "./event.interface";

async function createEventSQL(paylaod: Event, id: number) {
    const { title, description, category, date, location, total_seats, price } =
        paylaod;
    const available_seats = total_seats;
    const organizer_id = id;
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

async function getEventsSQL() {
    const sql = await pool.query(`
        SELECT * FROM events ORDER BY created_at DESC
    `);
    return sql;
}

async function getEventSQL(id: number) {
    const sql = await pool.query(
        `
        SELECT events.id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, jsonb_build_object('id', users.id, 'name', name, 'email', email) AS organizer, events.created_at, events.updated_at
        FROM events INNER JOIN users
        ON events.organizer_id = users.id
        WHERE events.id = $1
    `,
        [id],
    );
    return sql;
}

async function updateEventSQL(payload: Event, id: number) {
    const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
    } = payload;

    const sql = await pool.query(
        `
        UPDATE events
        SET
            title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3, category),
            date = COALESCE($4, date),
            location = COALESCE($5, location),
            total_seats = COALESCE($6, total_seats),
            available_seats = COALESCE($7, available_seats),
            price = COALESCE($8, price),
            updated_at = now()
        WHERE id = $9
        RETURNING *
    `,
        [
            title ?? null,
            description ?? null,
            category ?? null,
            date ?? null,
            location ?? null,
            total_seats ?? null,
            available_seats ?? null,
            price ?? null,
            id,
        ],
    );
    return sql;
}

// Update event after booking
async function updateEventOnBookingSQL(
    tickets_booked: number,
    event_id: number,
) {
    const sql = await pool.query(
        `
        UPDATE events
        SET 
            available_seats = available_seats - $1
        WHERE 
            id = $2
            AND available_seats >= $1
        RETURNING *;
    `,
        [tickets_booked, event_id],
    );
    return sql;
}

// Update event after cancel
async function updateEventOnCancelBookingSQL(
    tickets_booked: number,
    event_id: number,
) {
    const sql = await pool.query(
        `
        UPDATE events
        SET available_seats = available_seats + $1
        WHERE id = $2
        RETURNING *;
    `,
        [tickets_booked, event_id],
    );
    return sql;
}

// async function deleteEventSQL(id: number) {
//     const sql = await pool.query(
//         `
//         DELETE FROM events
//         WHERE id = $1
//     `,
//         [id],
//     );
//     return sql;
// }

export const eventRepository = {
    createEventSQL,
    getEventsSQL,
    getEventSQL,
    updateEventSQL,
    updateEventOnBookingSQL,
    updateEventOnCancelBookingSQL,
};
