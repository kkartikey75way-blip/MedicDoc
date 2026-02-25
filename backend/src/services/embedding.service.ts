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

export const storeEmbeddings = async (
    chunks: string[],
    userId: string,
    reportId: string
) => {
    const chunkPromises = chunks.map(async (text, i) => {
        const embedding = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: text,
        });

        return new Chunk({
            userId,
            reportId,
            text,
            embedding: embedding.data[0].embedding,
        }).save();
    });

    await Promise.all(chunkPromises);
};