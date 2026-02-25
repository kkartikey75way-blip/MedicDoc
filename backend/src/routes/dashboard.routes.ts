import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import {
    getUserReports,
    getSingleReport,
} from "../controllers/dashboard.controller";

const router = Router();

router.get("/reports", protect, getUserReports);
router.get("/:id", protect, getSingleReport);

export default router;