import type { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { eventService } from "./event.service";
import type { JwtPayload } from "jsonwebtoken";

async function createEvent(req: Request, res: Response) {
    try {
        const result = await eventService.createEventToDB(
            req.body,
            Number(req?.user?.id),
        );
        sendResponse(
            res,
            201,
            true,
            "Event created successfully",
            result.rows[0],
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

async function getEvents(req: Request, res: Response) {
    try {
        const result = await eventService.getEventsFromDB();
        sendResponse(
            res,
            200,
            true,
            "Events retrieved successfully",
            result.rows,
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

async function getEvent(req: Request, res: Response) {
    const { id } = req.params;
    try {
        const result = await eventService.getEventFromDB(Number(id));
        if (result.rowCount === 0) {
            return sendResponse(res, 404, false, "Event not found");
        }
        sendResponse(
            res,
            200,
            true,
            "Event retrieved successfully",
            result.rows[0],
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

async function updateEvent(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const user = req?.user as JwtPayload;
        const result = await eventService.updateEventToDB(
            req.body,
            Number(id),
            user,
        );
        if (result.rowCount === 0) {
            return sendResponse(res, 404, false, "Event not found");
        }
        sendResponse(
            res,
            200,
            true,
            "Event updated successfully",
            result.rows[0],
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

// async function deleteEvent(req: Request, res: Response) {
//     const { id } = req.params;
//     try {
//         const result = await eventService.deleteEventFromDB(Number(id));
//         if (result.rowCount === 0) {
//             return sendResponse(res, 404, false, "Event not found");
//         }
//         sendResponse(res, 200, true, "Event deleted successfully", null);
//     } catch (error) {
//         console.log(error);
//     }
// }

export const eventController = {
    createEvent,
    getEvents,
    getEvent,
    updateEvent,
};
