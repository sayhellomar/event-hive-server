import express, {
    type Application,
    type Request,
    type Response,
} from "express";
import { authRoute } from "./modules/auth/auth.route";
const app: Application = express();

app.use(express.json());

// Auth Route
app.use("/api/v1/auth", authRoute);

app.get("/", (req: Request, res: Response) => {
    res.send("Event Hive server");
});

export default app;
