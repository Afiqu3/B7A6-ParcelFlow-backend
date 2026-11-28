import cookieParser from "cookie-parser";
import cors from "cors";
import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import httpStatus from "http-status";
import config from "./app/config";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import { notFound } from "./app/middleware/notFound";
import { AdminRoutes } from "./app/modules/admin/admin.route";
import { AiRoutes } from "./app/modules/ai/ai.route";
import { AssignmentRoutes } from "./app/modules/assignment/assignment.route";
import { AuthRoutes } from "./app/modules/auth/auth.route";
import { LocationRoutes } from "./app/modules/location/location.route";
import { MerchantRoutes } from "./app/modules/merchant/merchant.route";
import { ParcelRoutes } from "./app/modules/parcel/parcel.route";
import { PricingRuleRoutes } from "./app/modules/pricingRule/pricingRule.route";
import { RiderRoutes } from "./app/modules/rider/rider.route";
import { StatsRoutes } from "./app/modules/stats/stats.route";
import { TransactionRoutes } from "./app/modules/transaction/transaction.route";
import { UserRoutes } from "./app/modules/user/user.route";

const app: Application = express();

app.use(
	cors({
		origin: [config.frontend_url as string, "http://localhost:3000"],
		credentials: true,
	}),
);

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/ai", AiRoutes);
app.use("/api/v1/user", UserRoutes);
app.use("/api/v1/admin", AdminRoutes);
app.use("/api/v1/rider", RiderRoutes);
app.use("/api/v1/merchant", MerchantRoutes);
app.use("/api/v1/rule", PricingRuleRoutes);
app.use("/api/v1/parcel", ParcelRoutes);
app.use("/api/v1/assignment", AssignmentRoutes);
app.use("/api/v1/transaction", TransactionRoutes);
app.use("/api/v1/locations", LocationRoutes);
app.use("/api/v1/stats", StatsRoutes);

// Basic route
app.get("/", async (req: Request, res: Response) => {
	res.status(httpStatus.OK).json({
		success: true,
		message: "Welcome to ParcelFlow System Backend",
	});
});

app.use(globalErrorHandler);
app.use(notFound);

export default app;
