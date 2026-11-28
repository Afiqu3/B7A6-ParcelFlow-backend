import type { Request, Response } from "express";
import httpStatus from "http-status";
import { Role } from "../../../generated/prisma/enums";
import { AppError } from "../../utils/AppError";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { StatsService } from "../stats/stats.service";
import { AiService } from "./ai.service";

const MAX_CHAT_BODY_BYTES = 20_000;

const chat = catchAsync(async (req: Request, res: Response) => {
	if (
		Buffer.byteLength(JSON.stringify(req.body ?? {}), "utf8") >
		MAX_CHAT_BODY_BYTES
	) {
		throw new AppError(
			httpStatus.NOT_ACCEPTABLE,
			"Your message is too large. Please shorten it and try again.",
		);
	}

	const reply = await AiService.generateChatReply(req.body.messages);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Chat reply generated successfully",
		data: { reply },
	});
});

const dashboardReport = catchAsync(async (req: Request, res: Response) => {
	const user = req.user;
	if (!user) {
		throw new AppError(httpStatus.UNAUTHORIZED, "Please log in to continue.");
	}

	const stats =
		user.role === Role.MERCHANT
			? await StatsService.getMerchantStats(user.userId)
			: user.role === Role.RIDER
				? await StatsService.getRiderStats(user.userId)
				: user.role === Role.ADMIN || user.role === Role.SUPER_ADMIN
					? await StatsService.getAdminStats()
					: null;

	if (!stats) {
		throw new AppError(
			httpStatus.FORBIDDEN,
			"Your account cannot generate dashboard reports.",
		);
	}

	const report = await AiService.generateDashboardReport(user.role, stats);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Dashboard report generated successfully",
		data: { report },
	});
});

export const AiController = {
	chat,
	dashboardReport,
};
