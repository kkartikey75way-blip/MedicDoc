import { Request, Response } from "express";
import { retrieveRelevantChunks } from "../services/rag.service";
import { generateDocumentResponse } from "../services/llm.service";
import { Report } from "../models/report.model";

export const chatWithReport = async (req: Request, res: Response) => {
    try {
        const { question, language, reportId } = req.body;
        const userId = (req as any).user?.id;

        const context = await retrieveRelevantChunks(question, userId);

        if (!context) {
            return res.status(404).json({ message: "No relevant data found" });
        }

        const structuredAnswer = await generateDocumentResponse(context, question, language || 'English');

        await Report.findByIdAndUpdate(reportId, {
            analysis: structuredAnswer.sections,
        });

        res.json(structuredAnswer);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Chat failed" });
    }
};