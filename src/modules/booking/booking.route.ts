import { Router } from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";

const router = Router();

// "/api/v1/bookings"
router.post("/", auth("attendee", "organizer"), bookingController.bookEvent);
router.get("/", auth("attendee", "organizer"), bookingController.getBookings);
router.patch(
    "/:id/cancel",
    auth("attendee", "organizer"),
    bookingController.cancelBooking,
);

export const bookingRoute = router;
