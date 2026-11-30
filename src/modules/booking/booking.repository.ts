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
        ORDER BY created_at DESC
    `,
        [attendee_id],
    );
    return sql;
}

async function getBookingSQL(booking_id: number) {
    const sql = await pool.query(
        `
        SELECT * FROM bookings
        WHERE id = $1
    `,
        [booking_id],
    );
    return sql;
}

async function getBookingByEventIdSQL(event_id: number) {
    const sql = await pool.query(
        `
        SELECT SUM(tickets_booked) FROM bookings
        WHERE event_id = $1
    `,
        [event_id],
    );
    return sql;
}

async function getBookingsByStatusSQL(event_id: number) {
    const sql = await pool.query(
        `
        SELECT status FROM bookings
        WHERE 
            event_id = $1
            AND status = 'confirmed'
    `,
        [event_id],
    );
    return sql;
}

async function cancelBookingSQL(booking_id: number) {
    const sql = await pool.query(
        `
        UPDATE bookings
        SET 
            status = 'cancelled',
            updated_at = now()
        WHERE 
            id = $1
        RETURNING *
    `,
        [booking_id],
    );
    return sql;
}

export const bookingRepository = {
    bookEventSQL,
    getBookingsSQL,
    getBookingSQL,
    getBookingByEventIdSQL,
    getBookingsByStatusSQL,
    cancelBookingSQL,
};
