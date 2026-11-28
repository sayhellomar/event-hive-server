import { Router } from "express";
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";

const router = Router();

router.post("/", auth("organizer"), eventController.createEvent);
router.get("/", eventController.getEvents);
router.get("/:id", eventController.getEvent);

export const eventRoute = router;
