import type { JwtPayload } from "jsonwebtoken";
import type { Event } from "./event.interface";
import { eventRepository } from "./event.repository";
import AppError from "../../errors/AppError";
import { bookingRepository } from "../booking/booking.repository";

async function createEventToDB(payload: Event, id: number) {
    const result = await eventRepository.createEventSQL(payload, id);
    return result;
}

async function getEventsFromDB() {
    const result = await eventRepository.getEventsSQL();
    return result;
}

async function getEventFromDB(id: number) {
    const result = await eventRepository.getEventSQL(id);
    return result;
}

async function updateEventToDB(payload: Event, id: number, user: JwtPayload) {
    const eventSql = await eventRepository.getEventSQL(id);

    if (eventSql.rowCount === 0) {
        throw new AppError("Event not found", 404);
    }
    const event = eventSql.rows[0];

    if (!Object.keys(payload).length) {
        throw new AppError("Please provide at least one field", 400);
    }

    if (event.organizer_id !== user.id) {
        throw new AppError("You are not event organizer", 403);
    }

    const bookingSql = await bookingRepository.getBookingByEventIdSQL(event.id);
    const newTotalSeats = Number(payload?.total_seats);

    if (
        Boolean(newTotalSeats) &&
        newTotalSeats < Number(bookingSql.rows[0].sum)
    ) {
        throw new AppError("Total seats below tickets sold", 401);
    }

    let newAvailableSeats: number = event.available_seats;
    if (newTotalSeats < event.total_seats) {
        const reduceSeat = event.total_seats - newTotalSeats;
        newAvailableSeats = event.available_seats - reduceSeat;
    } else {
        const increaseSeat = newTotalSeats - event.total_seats;
        newAvailableSeats = event.available_seats + increaseSeat;
    }

    const eventPayload: Event = {
        title: payload.title,
        description: payload.description,
        category: payload.category,
        date: payload.date,
        location: payload.location,
        total_seats: payload.total_seats,
        available_seats: newAvailableSeats,
        price: payload.price,
    };

    const result = await eventRepository.updateEventSQL(eventPayload, id);
    return result;
}

async function deleteEventFromDB(id: number, user: JwtPayload) {
    // Need some logic before deletion
    const eventSql = await eventRepository.getEventSQL(id);
    if (eventSql.rowCount === 0) {
        throw new AppError("Event not found", 404);
    }

    const event = eventSql.rows[0];
    console.log({ event, user });
    if (event.organizer_id !== user.id) {
        throw new AppError("You are not allowed to delete the event", 403);
    }

    const bookingSql = await bookingRepository.getBookingsByStatusSQL(event.id);
    if (bookingSql.rowCount !== 0) {
        throw new AppError("Event has confirmed bookings", 400);
    }

    const result = await eventRepository.deleteEventSQL(id);
    return result;
}

export const eventService = {
    createEventToDB,
    getEventsFromDB,
    getEventFromDB,
    updateEventToDB,
    deleteEventFromDB,
};
