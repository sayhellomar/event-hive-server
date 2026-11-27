import type { Event } from "./event.interface";
import { eventRepository } from "./event.repository";

async function createEventToDB(payload: Event, id: number) {
    const result = await eventRepository.createEventSQL(payload, id);
    return result;
}

export const eventService = {
    createEventToDB,
};
