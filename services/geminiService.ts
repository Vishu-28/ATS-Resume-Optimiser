
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, OptimizationResult } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found in environment.");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async enhanceContent(text: string, context: string): Promise<string> {
    const prompt = `
      You are a world-class professional resume writer. 
      Your task is to rewrite the following text for a "${context}" section to be more impactful, 
      result-oriented, and professionally polished. 
      Use active verbs and keep it concise but impressive.
      Return ONLY the improved text.

      Text to enhance:
      "${text}"
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text?.trim() || text;
  }

  async optimizeResume(resumeData: ResumeData | string, jobDescription: string = ""): Promise<OptimizationResult> {
    const isRawText = typeof resumeData === 'string';
    const resumeContent = isRawText ? resumeData : JSON.stringify(resumeData, null, 2);

    const prompt = `
      You are an expert Senior HR Manager and ATS (Applicant Tracking System) specialist. 
      Analyze the following resume and provide a detailed optimization report.
      
      Resume Content:
      ${resumeContent}

      Target Job Description (Optional):
      ${jobDescription || "N/A - General optimization requested"}

      Tasks:
      1. Calculate an ATS score (0-100) based on clarity, structure, and keyword relevance to the job description.
      2. Provide an overall feedback summary.
      3. Identify specific "edits" - point out a section/sentence, the original text, a better suggestion, and why it's better.
      4. List missing keywords or skill gaps.
    `;

    const response = await this.ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            atsScore: { type: Type.NUMBER },
            overallFeedback: { type: Type.STRING },
            edits: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  original: { type: Type.STRING },
                  suggestion: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["section", "original", "suggestion", "reason"]
              }
            },
            keywordGaps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["atsScore", "overallFeedback", "edits", "keywordGaps"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as OptimizationResult;
  }
}
