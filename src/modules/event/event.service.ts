import type { Event } from "./event.interface";
import { eventRepository } from "./event.repository";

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

// async function deleteEventFromDB(id: number) {
//     const result = await eventRepository.deleteEventSQL(id);
//     return result;
// }

export const eventService = {
    createEventToDB,
    getEventsFromDB,
    getEventFromDB,
};
