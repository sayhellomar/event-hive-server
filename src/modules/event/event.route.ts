import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";

const router = Router();

router.post("/", auth("organizer"), eventController.createEvent);
router.get("/", eventController.getEvents);
router.get("/:id", eventController.getEvent);
router.patch("/:id", auth("organizer"), eventController.updateEvent);
router.delete("/:id", auth("organizer"), eventController.deleteEvent);

export const eventRoute = router;
