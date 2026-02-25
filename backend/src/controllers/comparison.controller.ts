import { Request, Response } from "express";
import { Report } from "../models/report.model";
import { compareReports } from "../services/comparison.service";

export const compareTwoReports = async (req: any, res: Response) => {
    try {
        const { oldReportId, newReportId } = req.body;

        const oldReport = await Report.findOne({
            _id: oldReportId,
            userId: req.user.id,
        });

        const newReport = await Report.findOne({
            _id: newReportId,
            userId: req.user.id,
        });

        if (!oldReport || !newReport) {
            return res.status(404).json({ message: "Report not found" });
        }

        const comparison = compareReports(
            oldReport.analysis,
            newReport.analysis
        );

        res.json({
            comparison,
            message: "Comparison completed",
        });

    } catch (error) {
        res.status(500).json({ message: "Comparison failed" });
    }
};