import { Router } from "express";
import { upload } from "../middleware/multer.middleware";
import { uploadReport } from "../controllers/upload.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

router.post("/", protect, upload.single("file"), uploadReport);

export default router;