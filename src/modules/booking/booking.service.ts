import type { JwtPayload } from "jsonwebtoken";
import AppError from "../../errors/AppError";
import { eventRepository } from "../event/event.repository";
import type { Booking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";
import { pool } from "../../db";

async function bookEventToDB(payload: Booking, user: JwtPayload) {
    const { event_id, tickets_booked } = payload;
    const eventSQL = await eventRepository.getEventSQL(event_id);

    if (eventSQL.rowCount === 0) {
        throw new AppError("Event not found", 404);
    }

    const event = eventSQL.rows[0];
    const totalPrice = Number(event.price) * tickets_booked;
    const availableSeats = event.available_seats - tickets_booked;
    const organizerId = event.organizer_id;

    if (user.role === "organizer" && user.id === organizerId) {
        throw new AppError(
            "Organizers are not allowed to book their own events",
            403,
        );
    }

    if (Date.parse(event.date) < Date.now()) {
        throw new AppError("Event date has already passed", 400);
    }

    if (availableSeats < tickets_booked) {
        throw new AppError("Insufficient seats", 400);
    }

    const bookingPayload = {
        event_id,
        attendee_id: user.id,
        tickets_booked,
        total_price: totalPrice,
        status: "confirmed",
    };

    const result = await bookingRepository.bookEventSQL(bookingPayload);

    // const eventPayload = {
    //     available_seats: availableSeats,
    // };
    await pool.query(
        `
        UPDATE events
        SET available_seats = available_seats - $1
        WHERE id = $2
        AND available_seats >= $1
        RETURNING *;
    `,
        [tickets_booked, event_id],
    );
    return result;
}

export const bookingService = {
    bookEventToDB,
};
