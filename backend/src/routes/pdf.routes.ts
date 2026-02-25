import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import { downloadPDF } from "../controllers/pdf.controller";

const router = Router();

router.get("/:id/pdf", protect, downloadPDF);

export default router;