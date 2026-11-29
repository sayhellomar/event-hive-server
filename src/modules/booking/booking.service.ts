import type { JwtPayload } from "jsonwebtoken";
import AppError from "../../errors/AppError";
import { eventRepository } from "../event/event.repository";
import type { Booking } from "./booking.interface";
import { bookingRepository } from "./booking.repository";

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
    await eventRepository.updateEventOnBookingSQL(tickets_booked, event_id);

    return result;
}

async function getBookingsFromDB(attendee_id: number) {
    const result = await bookingRepository.getBookingsSQL(attendee_id);
    return result;
}

async function cancelBookingFromDB(booking_id: number, attendee_id: number) {
    const bookingSQL = await bookingRepository.getBookingSQL(booking_id);
    if (bookingSQL.rowCount === 0) {
        throw new AppError("Not found", 404);
    }

    const booking = bookingSQL.rows[0];
    const eventSql = await eventRepository.getEventSQL(booking.event_id);
    const event = eventSql.rows[0];

    if (booking.attendee_id !== attendee_id) {
        throw new AppError("Forbidden", 403);
    }

    if (booking.status === "cancelled") {
        throw new AppError("Booking is already cancelled", 409);
    }

    if (Date.parse(event.date) < Date.now()) {
        throw new AppError("Bad Request", 400);
    }

    const result = await bookingRepository.cancelBookingSQL(booking_id);
    await eventRepository.updateEventOnCancelBookingSQL(
        booking.tickets_booked,
        event.id,
    );

    return result;
}

export const bookingService = {
    bookEventToDB,
    getBookingsFromDB,
    cancelBookingFromDB,
};
