import fs from "fs";
import path from "path";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

export const extractTextFromFile = async (filePath: string) => {
    try {
        const ext = path.extname(filePath).toLowerCase();

        let rawText = "";

        if (ext === ".pdf") {
            const dataBuffer = fs.readFileSync(filePath);
            const parser = new PDFParse({ data: dataBuffer });
            const data = await parser.getText();
            rawText = data.text;
        } else if (ext === ".docx") {
            const result = await mammoth.extractRawText({ path: filePath });
            rawText = result.value;
        } else if (ext === ".txt") {
            rawText = fs.readFileSync(filePath, "utf-8");
        } else {
            throw new Error(`Unsupported file type: ${ext}`);
        }

        return cleanText(rawText);
    } catch (error) {
        console.error("File extraction failed:", error);
        throw new Error("Failed to extract file content");
    }
};

const cleanText = (text: string) => {
    return text
        .replace(/\s+/g, " ")
        .replace(/Page\s+\d+/gi, "")
        .trim();
};