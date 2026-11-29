import { pool } from "../../db";
import type { Booking } from "./booking.interface";

async function bookEventSQL(payload: Booking) {
    const { event_id, attendee_id, tickets_booked, total_price, status } =
        payload;
    const sql = await pool.query(
        `
        INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
    `,
        [event_id, attendee_id, tickets_booked, total_price, status],
    );
    return sql;
}

async function getBookingsSQL(attendee_id: number) {
    const sql = await pool.query(
        `
        SELECT bookings.id, jsonb_build_object('id', event_id, 'title', title, 'date', date, 'location', location) AS event, tickets_booked, total_price, status, bookings.created_at 
        FROM bookings 
        JOIN events
        ON event_id = events.id
        WHERE attendee_id = $1
    `,
        [attendee_id],
    );
    return sql;
}

export const bookingRepository = {
    bookEventSQL,
    getBookingsSQL,
};
