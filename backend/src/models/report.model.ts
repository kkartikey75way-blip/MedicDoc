import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        fileName: String,
        extractedText: String,
        analysis: Object, // structured AI output
        overallRiskScore: Number,
        riskCategory: String,
    },
    { timestamps: true }
);

export const Report = mongoose.model("Report", reportSchema);