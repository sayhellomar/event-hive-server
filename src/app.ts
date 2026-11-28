import express, {
    type Application,
    type Request,
    type Response,
} from "express";
import { authRoute } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/event/event.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import { bookingRoute } from "./modules/booking/booking.route";
const app: Application = express();

app.use(express.json());

// Auth Route
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/events", eventRoute);
app.use("/api/v1/bookings", bookingRoute);

app.get("/", (req: Request, res: Response) => {
    res.send("Event Hive server");
});

app.use(globalErrorHandler);

export default app;
