import { Request, Response } from "express";
import { Report } from "../models/report.model";
import { generateHealthPDF } from "../services/pdf.service";

export const downloadPDF = async (req: any, res: Response) => {
    try {
        const report = await Report.findOne({
            _id: req.params.id,
            userId: req.user.id,
        });

        if (!report) {
            return res.status(404).json({ message: "Report not found" });
        }

        generateHealthPDF(report, res);

    } catch (error) {
        res.status(500).json({ message: "PDF generation failed" });
    }
};