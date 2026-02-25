import { Router } from "express";
import { chatWithReport } from "../controllers/chat.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/", protect, chatWithReport);

export default router;