import { Request, Response } from "express";
import { Report } from "../models/report.model";

export const getUserReports = async (req: any, res: Response) => {
    try {
        const reports = await Report.find({ userId: req.user.id })
            .select("-extractedText")
            .sort({ createdAt: -1 });

        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch reports" });
    }
};

export const getSingleReport = async (req: any, res: Response) => {
    try {
        const report = await Report.findOne({
            _id: req.params.id,
            userId: req.user.id,
        });

        if (!report) {
            return res.status(404).json({ message: "Report not found" });
        }

        res.json(report);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch report" });
    }
};