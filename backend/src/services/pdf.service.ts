import PDFDocument from "pdfkit";
import { Response } from "express";

export const generateHealthPDF = (report: any, res: Response) => {
    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
        "Content-Disposition",
        `attachment; filename=health-summary-${report._id}.pdf`
    );

    doc.pipe(res);

    // Title
    doc.fontSize(20).text("MedDoc AI - Health Summary", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Report: ${report.fileName}`);
    doc.text(`Risk Score: ${report.overallRiskScore}`);
    doc.text(`Risk Category: ${report.riskCategory}`);
    doc.moveDown();

    doc.fontSize(16).text("Test Results:");
    doc.moveDown();

    report.analysis.forEach((test: any) => {
        doc.fontSize(12).text(`Test: ${test.testName}`);
        doc.text(`Value: ${test.value}`);
        doc.text(`Risk Level: ${test.riskLevel}`);
        doc.text(`Explanation: ${test.explanation}`);
        doc.moveDown();
    });

    doc.moveDown();
    doc.fontSize(10).text(
        "Disclaimer: This report is AI-generated and not a substitute for professional medical advice."
    );

    doc.end();
};