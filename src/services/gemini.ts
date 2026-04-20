import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface DecisionAnalysis {
  summary: string;
  pros: string[];
  cons: string[];
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  comparison?: {
    headers: string[];
    rows: {
      feature: string;
      values: string[];
    }[];
  };
}

export async function analyzeDecision(decision: string): Promise<DecisionAnalysis> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following decision and provide a comprehensive breakdown including a summary, pros and cons, SWOT analysis, and a comparison table if there are multiple options involved.
    
    Decision: "${decision}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "A high-level summary of the decision context." },
          pros: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of pros/advantages." },
          cons: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of cons/disadvantages." },
          swot: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["strengths", "weaknesses", "opportunities", "threats"]
          },
          comparison: {
            type: Type.OBJECT,
            properties: {
              headers: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Columns for the comparison table (e.g. Option A, Option B)." },
              rows: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    feature: { type: Type.STRING, description: "The feature or aspect being compared." },
                    values: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Values for each option corresponding to the headers." }
                  },
                  required: ["feature", "values"]
                }
              }
            },
            required: ["headers", "rows"]
          }
        },
        required: ["summary", "pros", "cons", "swot"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
}
