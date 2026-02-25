import { z } from "zod";

export const questionSchema = z.object({
    question: z.string().min(3, "Question is required"),
    language: z.string(),
});

export type QuestionSchema = z.infer<typeof questionSchema>;