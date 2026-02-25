import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import { compareTwoReports } from "../controllers/comparison.controller";

const router = Router();

router.post("/", protect, compareTwoReports);

export default router;