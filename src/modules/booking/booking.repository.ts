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

export const bookingRepository = {
    bookEventSQL,
};
