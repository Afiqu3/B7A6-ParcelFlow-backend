import { Router } from "express";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { AiController } from "./ai.controller";
import { AiValidation } from "./ai.validation";

const router = Router();

router.post(
	"/chat",
	validateRequest(AiValidation.ChatRequestSchema),
	AiController.chat,
);

router.post(
	"/dashboard-report",
	auth(Role.MERCHANT, Role.RIDER, Role.ADMIN, Role.SUPER_ADMIN),
	AiController.dashboardReport,
);

export const AiRoutes = router;
