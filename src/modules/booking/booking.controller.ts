import type { Request, Response } from "express";
import { bookingService } from "./booking.service";
import type { JwtPayload } from "jsonwebtoken";
import sendResponse from "../../utils/sendResponse";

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
        console.log(error);
        sendResponse(res, 400, false, error.message);
    }
}

export const bookingController = {
    bookEvent,
};
