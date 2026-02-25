import { Request, Response } from "express";
import { extractTextFromFile } from "../services/file.service";
import { chunkText } from "../utils/chunkText";
import { storeEmbeddings } from "../services/embedding.service";
import { Report } from "../models/report.model";

export const uploadReport = async (req: Request, res: Response) => {
    try {
        const filePath = req.file?.path;
        const userId = (req as any).user?.id;

        if (!filePath) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        if (!userId) {
            return res.status(400).json({ message: "UserId is required" });
        }

        const extractedText = await extractTextFromFile(filePath);

        const chunks = chunkText(extractedText);
        const report = await Report.create({
            userId,
            fileName: req.file?.originalname,
            extractedText,
        });
        await storeEmbeddings(chunks, userId, (report._id as any).toString());

        res.json({
            message: "Report processed successfully",
            reportId: report._id,

        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Upload failed" });
    }
};