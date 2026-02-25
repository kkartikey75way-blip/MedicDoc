import OpenAI from "openai";
import { Chunk } from "../models/chunk.model";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_API_KEY?.startsWith("sk-or-")
        ? "https://openrouter.ai/api/v1"
        : undefined,
});

const cosineSimilarity = (vecA: number[], vecB: number[]) => {
    const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    return dotProduct / (magA * magB);
};

export const retrieveRelevantChunks = async (
    question: string,
    userId: string
) => {
    const questionEmbedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: question,
    });
    const queryVector = questionEmbedding.data[0].embedding;

    const chunks = await Chunk.find({ userId });

    const rankedChunks = chunks
        .map(chunk => ({
            text: chunk.text,
            score: cosineSimilarity(queryVector, chunk.embedding)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

    return rankedChunks.map(c => c.text).join("\n");
};