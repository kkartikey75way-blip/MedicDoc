import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: process.env.OPENAI_API_KEY?.startsWith("sk-or-")
        ? "https://openrouter.ai/api/v1"
        : undefined,
});

export const generateDocumentResponse = async (
    context: string,
    question: string,
    language: string = "English"
) => {
    const prompt = `
You are an intelligent document analysis AI assistant called DocuMind AI.

Rules:
- Answer ONLY based on the provided document context.
- If the answer is not in the context, say so clearly.
- Be concise but thorough.
- Return STRICT JSON.
- All explanations must be in ${language}.

Return format:

{
  "sections": [
    {
      "title": "",
      "content": "",
      "relevance": "High | Medium | Low"
    }
  ],
  "summary": "",
  "confidence": "High | Medium | Low",
  "disclaimer": "This analysis is based solely on the provided document context."
}

Document Context:
${context}

User Question:
${question}
`;

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
    });

    return JSON.parse(response.choices[0].message.content as string);
};