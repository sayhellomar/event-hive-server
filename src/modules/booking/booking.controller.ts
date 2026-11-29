import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import type { JwtPayload } from "jsonwebtoken";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../errors/AppError";

async function bookEvent(req: Request, res: Response) {
    try {
        const user = req?.user as JwtPayload;
        const result = await bookingService.bookEventToDB(req.body, user);
        sendResponse(
            res,
            200,
            true,
            "Tickets booked successfully",
            result.rows[0],
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

async function getBookings(req: Request, res: Response) {
    try {
        const user = req?.user as JwtPayload;
        const result = await bookingService.getBookingsFromDB(Number(user.id));
        if (result.rowCount === 0) {
            return sendResponse(res, 404, false, "Sorry, No booking found");
        }
        sendResponse(
            res,
            200,
            true,
            "Bookings retrieved successfully",
            result.rows,
        );
    } catch (error: any) {
        sendResponse(res, error.statusCode, false, error.message);
    }
}

async function cancelBooking(req: Request, res: Response) {
    try {
        const user = req?.user as JwtPayload;
        const { id } = req.params;
        const result = await bookingService.cancelBookingFromDB(
            Number(id),
            user.id,
        );
        if (result.rowCount === 0) {
            return sendResponse(res, 404, false, "No booking found");
        }
        sendResponse(
            res,
            200,
            true,
            "Bookings cancelled successfully",
            result.rows[0],
        );
    } catch (error: any) {
        // console.log(error);
        sendResponse(res, error.statusCode, false, error.message);
    }
}

export const bookingController = {
    bookEvent,
    getBookings,
    cancelBooking,
};
